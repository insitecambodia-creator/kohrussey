// The privacy policy page. Plain English, written from what the website really does (forms, the booking page, analytics).
// Links are written as [label](address) and bold words as **words** (see lib/text.ts).
// A draft: it has not been reviewed by a lawyer (see docs/content-fixes.md).

import { site } from "./site";

const email = site.contact.email;

export const privacyPage = {
  metaTitle: "Privacy policy",
  description:
    "How Koh Russey Resort handles the personal details you give us on this website: enquiries, the activities catalog, bookings and visit statistics.",
  title: "Privacy policy",
  intro:
    "What we collect on kohrusseyresort.com, why we collect it, who helps us handle it, and how to ask us to change or delete it. Last updated 30 December 2026.",
};

export type PrivacySection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
};

export const privacySections: PrivacySection[] = [
  {
    title: "Who we are",
    paragraphs: [
      `Koh Russey Resort runs this website. We are on ${site.contact.resortAddress}.`,
      `For anything about your details, write to [${email}](mailto:${email}).`,
      "This policy covers this website and the messages you send us through it.",
    ],
  },
  {
    title: "What we collect, and why",
    list: [
      "**When you send an enquiry** (contact, weddings, corporate retreat): your name, phone or Telegram, email and whatever you write to us. We use it to reply and to plan your stay or event.",
      "**When you download our activities catalog:** your first and last name, your email, the date you expect to visit, and whether you ticked “Send me news and offers by email”. Our reservations team uses it to follow up about your visit. If you ticked the box, we may also send you news and offers. The catalog itself opens on the page straight away.",
      "**When you book:** the booking page is run by Exely. What you type there goes to Exely and to us, so we can confirm your stay. Exely explains how it handles your details in its own privacy policy.",
      "**When you message or call us** by WhatsApp, Telegram, phone or email: we see your number or username and what you send, and we keep the conversation so we can look after your stay.",
      "**When you browse the site:** we use Google Tag Manager and Google Analytics to count visits and see which pages help. They record things like the pages you open, your device and browser, your approximate location, how you found us, and whether you tap a phone, email, WhatsApp or booking link. They do not receive what you type into our forms. Our Google tags also tell Google Ads whether a visit that began with one of our adverts led to an enquiry or a booking.",
    ],
  },
  {
    title: "Who else handles your details",
    paragraphs: ["We use a few services to run the site and to answer you. Each gets only what it needs for its job."],
    list: [
      "**Google:** Google Sheets holds our lists of enquiries and catalog downloads, and Google Analytics and Tag Manager count visits. The video at the top of the home page comes from YouTube, which is Google too, loaded in its privacy-enhanced mode.",
      "**Brevo:** sends the email that tells our team about a new message.",
      "**n8n:** the tool that carries your form from the website to our list and our email.",
      "**Telegram:** our team gets a message there when a new enquiry arrives. Catalog downloads do not.",
      "**Exely:** the booking service behind the booking page.",
      "**Cloudflare:** hosts this website and protects it. It sees the internet address of each visitor as it delivers the pages.",
    ],
    after: [
      "We do not sell your personal details. We may share them if the law requires it, or to protect our guests and staff.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "Google Tag Manager, Google Analytics and Google Ads use cookies and similar technology to recognise a browser from one visit to the next. They start once you scroll, tap or press a key on a page, or after a few seconds. The booking page may set cookies of its own.",
      "The site works without them. You can block or delete cookies in your browser settings, or install Google’s [opt-out add-on](https://tools.google.com/dlpage/gaoptout).",
    ],
  },
  {
    title: "How long we keep your details",
    paragraphs: [
      "We keep enquiries and catalog downloads for up to two years after our last contact with you, then we delete them. If you ask us to delete yours sooner, we will, unless we must keep a record, for example of a booking.",
      "Visit statistics stay in Google Analytics for no longer than 14 months.",
    ],
  },
  {
    title: "Where your details go",
    paragraphs: [
      "Some of these services run on servers outside Cambodia, including in Europe and the United States, so your details may be handled there. We choose established providers and send them only what is needed.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: ["Whatever the law of your country says, you can ask us to:"],
    list: [
      "tell you what we hold about you and send you a copy",
      "correct anything that is wrong",
      "delete your details",
      "stop sending you news and offers (you can also reply to any of our emails with “unsubscribe”)",
    ],
    after: [
      `Write to [${email}](mailto:${email}). We aim to answer within 30 days. If you live in the European Union or the United Kingdom, you can also complain to the data protection authority in your country.`,
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "This website is for adults planning a stay. We do not knowingly collect details from anyone under 16. If a child has sent us theirs, write to us and we will delete them.",
    ],
  },
  {
    title: "Security",
    paragraphs: [
      "The site uses HTTPS, so what you send is encrypted on its way to us. We keep our enquiry lists and mailboxes to the team members who need them. No system is perfectly safe, so please do not send card numbers or passport details through the forms or by email.",
    ],
  },
  {
    title: "Changes to this page",
    paragraphs: ["If we change how we handle your details, we will update this page and the date at the top."],
  },
];
