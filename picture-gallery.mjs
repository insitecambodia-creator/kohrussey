// Pictures in a row become a gallery. In a blog post, put each picture on its own line (or in its own paragraph);
// two or more in a row are laid out side by side, and each picture's title is its caption:
//
//   ![Illustration of a coral grouper](../../assets/blog/coral-grouper.webp "Coral grouper")
//   ![Illustration of a wrasse](../../assets/blog/wrasse.webp "Wrasse")
//
// One picture on its own stays a normal picture. This is a plugin for Astro's Markdown processor (Sätteri);
// the styles are in global.css (`.post-body .gallery`).

const isSpace = (node) => node.type === "text" && !node.value.trim();
const isBreak = (node) => node.type === "element" && node.tagName === "br";
const element = (tagName, properties, children) => ({ type: "element", tagName, properties, children });

/** The pictures of a paragraph that holds nothing but pictures, otherwise null. */
function picturesOf(node) {
  if (node.type !== "element" || node.tagName !== "p") return null;
  const kids = node.children.filter((child) => !isSpace(child) && !isBreak(child));
  return kids.length && kids.every((kid) => kid.type === "element" && kid.tagName === "img") ? kids : null;
}

function figure(img) {
  const { title, ...properties } = img.properties ?? {}; // the caption is shown, so no hover tooltip as well
  return element("figure", {}, [
    element("img", properties, []),
    ...(title ? [element("figcaption", {}, [{ type: "text", value: String(title) }])] : []),
  ]);
}

export default {
  name: "picture-gallery",
  after(root, ctx) {
    let run = []; // consecutive picture paragraphs, with the blank text between them
    const flush = () => {
      const paragraphs = run.filter((node) => picturesOf(node));
      const pictures = paragraphs.flatMap((node) => picturesOf(node));
      if (pictures.length >= 2) {
        ctx.replaceNode(paragraphs[0], element("div", { className: ["gallery"] }, pictures.map(figure)));
        for (const node of run) if (node !== paragraphs[0]) ctx.removeNode(node);
      }
      run = [];
    };
    for (const node of root.children) {
      if (picturesOf(node)) run.push(node);
      else if (isSpace(node) && run.length) run.push(node);
      else flush();
    }
    flush();
  },
};
