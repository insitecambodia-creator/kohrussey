// Builds the pre-arrival guide PDF: prepares the pictures, fills in template.html, and prints it to a
// phone-sized PDF (every page is 400 x 800 px, 1:2, so one page fills a phone screen).
//
//   cd guides/pre-arrival
//   NODE_PATH=$(npm root -g):$(pwd)/../../node_modules node build.cjs
//
// Output: ../../public/downloads/koh-russey-pre-arrival-guide.pdf
// The text lives in template.html. Facts come from src/lib/getting-here.ts, src/lib/faq.ts and the
// Phnom Penh airport blog post; when those change, update template.html and run this again.

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const { chromium } = require("playwright");

const here = __dirname;
const root = path.resolve(here, "../..");
const assets = path.join(root, "src/assets");
const imgDir = path.join(here, "img");
const outPdf = path.join(root, "public/downloads/koh-russey-pre-arrival-guide.pdf");
fs.mkdirSync(imgDir, { recursive: true });

// Picture name, source file, size at 2x (so the picture is sharp on a phone), and where to crop.
const pictures = [
  ["cover", "images/resort/koh-russey-island.webp", 800, 1600, "centre"],
  ["airport", "blog/techo-international-airport.webp", 800, 600, "centre"],
  ["lounge-pier", "images/ream-lounge/from-the-pier.webp", 800, 340, "centre"],
  ["lounge-drinks", "images/ream-lounge/welcome-drinks.webp", 396, 252, "centre"],
  ["lounge-inside", "images/ream-lounge/interior.webp", 396, 252, "centre"],
  ["boat", "images/ream-lounge/pier-path.webp", 800, 500, { top: 230 }],
  ["island", "images/resort/front-entrance.webp", 800, 300, "centre"],
];

// Lucide icons (https://lucide.dev, ISC licence): the inner shapes of a 24 x 24 picture.
const extra = {
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  "shopping-bag": '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
};

function siteIcons() {
  // src/lib/icons.ts is a list of  "name": "<shapes>"  lines; read them without compiling the file.
  const text = fs.readFileSync(path.join(root, "src/lib/icons.ts"), "utf8");
  const found = {};
  for (const m of text.matchAll(/^\s*"([a-z0-9-]+)":\s*("(?:[^"\\]|\\.)*")/gm)) found[m[1]] = JSON.parse(m[2]);
  return found;
}

(async () => {
  for (const [name, src, w, h, position] of pictures) {
    let img = sharp(path.join(assets, src));
    if (typeof position === "object") {
      // { top: n }: make the picture w wide, then cut h rows starting n rows down.
      const resized = await img.resize({ width: w }).toBuffer();
      img = sharp(resized).extract({ left: 0, top: position.top, width: w, height: h });
    } else {
      img = img.resize(w, h, { fit: "cover", position });
    }
    if (name === "cover") {
      // Navy shading under the title and behind the logo, drawn into the picture itself. (A see-through gradient
      // laid over the photo makes the PDF use soft masks, and some phone PDF viewers tint those pink.)
      const shade = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
        <defs>
          <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132136" stop-opacity="0"/><stop offset="0.48" stop-color="#132136" stop-opacity="0.72"/><stop offset="1" stop-color="#132136" stop-opacity="0.94"/></linearGradient>
          <linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132136" stop-opacity="0.7"/><stop offset="1" stop-color="#132136" stop-opacity="0"/></linearGradient>
        </defs>
        <rect x="0" y="${h - 1120}" width="${w}" height="1120" fill="url(#b)"/>
        <rect x="0" y="0" width="${w}" height="380" fill="url(#t)"/>
      </svg>`;
      img = sharp(await img.toBuffer()).composite([{ input: Buffer.from(shade) }]);
    }
    await img.jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(imgDir, name + ".jpg"));
  }

  // White words, gold bars: the logo for the dark cover.
  const logo = fs.readFileSync(path.join(assets, "images/logo-KRR-clean.svg"), "utf8").replace(/\.st0\{fill:#[0-9A-Fa-f]{6};\}/, ".st0{fill:#FFFFFF;}");
  fs.writeFileSync(path.join(imgDir, "logo-light.svg"), logo);

  const icons = { ...siteIcons(), ...extra };
  const whatsapp =
    "https://wa.me/85581222921?text=" +
    encodeURIComponent("Hello! I have booked a stay at Koh Russey Resort. My flight number and arrival time are: ");

  let html = fs.readFileSync(path.join(here, "template.html"), "utf8");
  html = html
    .replace("{{logo_light}}", '<img class="logo" src="img/logo-light.svg" alt="Koh Russey Resort">')
    .replace("{{whatsapp}}", whatsapp)
    .replace(/\{\{icon:([a-z0-9-]+)\}\}/g, (_, name) => {
      if (!icons[name]) throw new Error("Missing icon: " + name);
      return `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
    });
  if (/\{\{/.test(html)) throw new Error("Unfilled placeholder in template.html");
  const built = path.join(here, "guide.html");
  fs.writeFileSync(built, html);

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 400, height: 800 }, deviceScaleFactor: 2 });
  await page.goto("file://" + built);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState("networkidle");
  fs.mkdirSync(path.dirname(outPdf), { recursive: true });
  await page.pdf({ path: outPdf, width: "400px", height: "800px", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  if (process.env.SHOTS) {
    // A screenshot of every page, for checking the layout: SHOTS=/absolute/folder
    fs.mkdirSync(process.env.SHOTS, { recursive: true });
    const n = await page.locator(".page").count();
    for (let i = 0; i < n; i++) await page.locator(".page").nth(i).screenshot({ path: path.join(process.env.SHOTS, `p${i + 1}.png`) });
  }
  await browser.close();
  console.log("Wrote", path.relative(root, outPdf), (fs.statSync(outPdf).size / 1024).toFixed(0) + " KB");
})();
