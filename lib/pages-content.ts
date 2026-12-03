/**
 * Inner-page content. SAMPLE / DUMMY text throughout so every page is
 * populated: contact details use reserved example values (example.com,
 * 555-01xx), and the policies are generic layout text, not legal advice.
 * Replace everything here with Aura-approved copy before launch.
 */

import type { ImageKey } from "./images";
import { brand, difference, products, routes } from "./site-content";

export const sampleNotice = "Sample content. Replace with Aura's approved copy before launch.";

export type DocSection = { id: string; title: string; paragraphs: string[]; list?: string[] };

/* ---------------------------------------------------------------- Shop */
export const shopPage = {
  eyebrow: "Shop",
  title: ["The Aura", "collection."] as const,
  intro: "Three considered essentials, one for each step of your daily ritual. Cleanse, treat, hydrate.",
  ritualNote: {
    title: "Build your ritual",
    copy: "Start with the step you need most, or bring all three together for a complete morning and evening routine.",
    cta: { label: "See the daily ritual", href: "/#ritual" },
  },
};

export const productPage = {
  addToCart: "Add to cart",
  checkoutNote: "Sample store: checkout opens once Aura's commerce platform is connected.",
  ingredientsNote: "The full ingredient list (INCI) for this product will be published here.",
  related: "Complete the ritual",
};

/* ---------------------------------------------------------------- About */
export const aboutPage = {
  eyebrow: "About Aura",
  title: ["Skincare,", "elevated."] as const,
  intro: brand.statement,
  image: "storiesWindowProfile" as ImageKey,
  story: {
    eyebrow: "Our story",
    lead: "Aura began with a simple question: what if skincare felt less like a task and more like a ritual?",
    body: [
      "We set out to make fewer, more considered things. Products chosen with intention, a routine you can keep, and a few quiet minutes in the day that belong to you.",
      "Everything we make is designed to sit easily in an everyday routine. No complicated regimes and no noise, just thoughtful essentials and the space to enjoy them.",
    ],
  },
  values: {
    eyebrow: "What guides us",
    items: [
      { title: difference.points[0], copy: "Simple steps that fit the way you actually live, morning and evening." },
      { title: difference.points[1], copy: "A small collection, chosen with care, where every product has a clear place." },
      { title: difference.points[2], copy: "Care that feels considered and unhurried, rather than complicated." },
    ],
  },
  closing: {
    image: "campaignNeckHand" as ImageKey,
    statement: "Care, with intention.",
    copy: "Discover the collection and find the essentials that belong in your routine.",
    cta: { label: "Shop the collection", href: routes.shop },
  },
};

/* ---------------------------------------------------------------- Contact */
export const contactPage = {
  eyebrow: "Contact",
  title: ["We'd love to", "hear from you."] as const,
  intro: "Questions about an order, your routine or our products? Reach out and our team will get back to you within two working days.",
  channels: [
    { label: "Customer care", value: "hello@example.com", href: "mailto:hello@example.com" },
    { label: "Phone", value: "+1 (555) 010-0123", href: "tel:+15550100123" },
    { label: "Press", value: "press@example.com", href: "mailto:press@example.com" },
    { label: "Wholesale", value: "wholesale@example.com", href: "mailto:wholesale@example.com" },
  ],
  hours: [
    { days: "Monday – Friday", time: "9:00 – 17:00" },
    { days: "Saturday", time: "10:00 – 14:00" },
    { days: "Sunday", time: "Closed" },
  ],
  studio: { label: "Studio", lines: ["Aura Studio", "12 Example Lane", "Your City, 00000"] },
  faqPrompt: { copy: "Looking for a quick answer?", cta: { label: "Read the FAQs", href: routes.faqs } },
  image: "campaignColourLight" as ImageKey,
};

/* ---------------------------------------------------------------- FAQs */
export const faqPage = {
  eyebrow: "FAQs",
  title: ["Questions,", "answered."] as const,
  intro: "Everything you need to know about ordering, delivery and building your Aura routine.",
  groups: [
    {
      title: "Orders and delivery",
      items: [
        {
          q: "How long does delivery take?",
          a: "Orders are usually dispatched within two working days. Standard delivery then takes three to five working days, and express delivery one to two.",
        },
        {
          q: "Can I change or cancel my order?",
          a: "If your order has not yet been dispatched, contact customer care as soon as possible and we will do our best to update or cancel it.",
        },
        {
          q: "How do I track my order?",
          a: "Once your order ships you will receive an email with a tracking link so you can follow it all the way to your door.",
        },
      ],
    },
    {
      title: "Returns",
      items: [
        {
          q: "What is your returns policy?",
          a: "Unopened products can be returned within 30 days of delivery. See our Shipping and Returns page for the full details.",
        },
        {
          q: "How long do refunds take?",
          a: "Once we receive your return, refunds are processed within five working days to your original payment method.",
        },
      ],
    },
    {
      title: "Products and routine",
      items: [
        {
          q: "Which product should I start with?",
          a: "The collection follows three steps: cleanse, treat and hydrate. Many people begin with the step their routine is missing, then build from there.",
        },
        {
          q: "Where can I find the ingredient list?",
          a: "Each product page includes a section for the full ingredient list. If you have a specific question, our customer care team is happy to help.",
        },
        {
          q: "Should I patch test a new product?",
          a: "It is always a good idea to patch test any new skincare product before using it more widely. If you have concerns about your skin, speak to a healthcare professional.",
        },
      ],
    },
    {
      title: "Payment",
      items: [
        {
          q: "Which payment methods do you accept?",
          a: "We accept major credit and debit cards. Further payment options will be listed at checkout.",
        },
      ],
    },
  ],
  contact: { copy: "Still have a question?", cta: { label: "Contact us", href: routes.contact } },
};

/* ---------------------------------------------------------------- Policies */
export type PolicyPage = {
  eyebrow: string;
  title: readonly [string, string];
  intro: string;
  updated: string;
  sections: DocSection[];
};

export const shippingPage: PolicyPage = {
  eyebrow: "Shipping and Returns",
  title: ["Shipping", "and returns."] as const,
  intro: "How we deliver your order, and what to do if something isn't quite right.",
  updated: "1 December 2026",
  sections: [
    {
      id: "processing",
      title: "Order processing",
      paragraphs: [
        "Orders placed before 14:00 on a working day are usually prepared and dispatched within two working days. You will receive a confirmation email when your order is on its way.",
      ],
    },
    {
      id: "delivery",
      title: "Delivery options",
      paragraphs: ["Delivery times are estimates and begin from the date of dispatch."],
      list: [
        "Standard delivery: 3–5 working days, $5. Free on orders over $60.",
        "Express delivery: 1–2 working days, $12.",
      ],
    },
    {
      id: "international",
      title: "International orders",
      paragraphs: [
        "We currently ship to selected countries. Any import duties or taxes charged by the destination country are the responsibility of the recipient.",
      ],
    },
    {
      id: "returns",
      title: "Returns",
      paragraphs: [
        "Unopened, unused products can be returned within 30 days of delivery. For hygiene reasons we are unable to accept returns of opened products unless they arrived damaged or faulty.",
        "To start a return, contact customer care with your order number and we will send you return instructions.",
      ],
    },
    {
      id: "refunds",
      title: "Refunds",
      paragraphs: [
        "Once your return has been received and checked, we will process your refund within five working days. Refunds are issued to the original payment method.",
      ],
    },
    {
      id: "damaged",
      title: "Damaged or incorrect items",
      paragraphs: [
        "If your order arrives damaged or incorrect, contact us within seven days of delivery with a photo and your order number, and we will put it right.",
      ],
    },
  ],
};

export const privacyPage: PolicyPage = {
  eyebrow: "Privacy Policy",
  title: ["Privacy", "policy."] as const,
  intro: "How Aura collects, uses and protects your personal information.",
  updated: "1 December 2026",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      paragraphs: [
        `${brand.name} ("we", "us") operates this website. This policy explains how we handle personal information when you visit the site or place an order.`,
      ],
    },
    {
      id: "information",
      title: "Information we collect",
      paragraphs: ["We collect information you give us directly and some information automatically when you use the site."],
      list: [
        "Contact details, such as your name, email address, phone number and delivery address.",
        "Order details, such as the products you buy and your order history.",
        "Technical information, such as your device, browser and how you use the site.",
      ],
    },
    {
      id: "use",
      title: "How we use your information",
      paragraphs: ["We use your information to:"],
      list: [
        "process and deliver your orders",
        "respond to your questions and requests",
        "improve our website and services",
        "send you updates, where you have agreed to receive them",
      ],
    },
    {
      id: "sharing",
      title: "Sharing your information",
      paragraphs: [
        "We share information only with service providers who help us run our business, such as payment processors and delivery partners, and only as needed for them to provide their services. We do not sell your personal information.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      paragraphs: [
        "We use cookies and similar technologies to keep the site working, remember your preferences and understand how the site is used. You can manage cookies in your browser settings.",
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      paragraphs: [
        "Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to how we use it. To make a request, contact us using the details below.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: ["For any privacy question, email privacy@example.com."],
    },
  ],
};

export const termsPage: PolicyPage = {
  eyebrow: "Terms and Conditions",
  title: ["Terms and", "conditions."] as const,
  intro: "The terms that apply when you use this website and buy from Aura.",
  updated: "1 December 2026",
  sections: [
    {
      id: "about",
      title: "About these terms",
      paragraphs: [
        "These terms apply to your use of this website and to any order you place with us. By using the site or placing an order, you agree to them.",
      ],
    },
    {
      id: "orders",
      title: "Orders",
      paragraphs: [
        "Your order is an offer to buy. A contract is formed when we email you to confirm dispatch. We may decline an order, for example if a product is unavailable or a price was shown in error.",
      ],
    },
    {
      id: "prices",
      title: "Prices and payment",
      paragraphs: [
        "Prices are shown in US dollars and include applicable taxes unless stated otherwise. Delivery charges are shown at checkout. Payment is taken when you place your order.",
      ],
    },
    {
      id: "returns",
      title: "Returns",
      paragraphs: ["Our Shipping and Returns policy explains how to return a product and how refunds work."],
    },
    {
      id: "use",
      title: "Using our products",
      paragraphs: [
        "Please read the directions on each product before use and patch test new products. Stop using a product if irritation occurs.",
      ],
    },
    {
      id: "content",
      title: "Website content",
      paragraphs: [
        "All content on this site, including text, images and design, belongs to Aura or its licensors and may not be reused without permission.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      paragraphs: ["We may update these terms from time to time. The version on this page at the time of your order applies."],
    },
  ],
};

/* ---------------------------------------------------------------- Cart */
export const cartPage = {
  eyebrow: "Cart",
  title: ["Your", "cart."] as const,
  /** SAMPLE cart — mirrors navigation.cart.count. */
  items: [
    { product: products[0], quantity: 1 },
    { product: products[1], quantity: 1 },
  ],
  shipping: "Calculated at checkout",
  checkout: "Checkout",
  checkoutNote: "Sample cart: checkout opens once Aura's commerce platform is connected.",
  continue: { label: "Continue shopping", href: routes.shop },
};

/* ---------------------------------------------------------------- 404 */
export const notFoundPage = {
  eyebrow: "404",
  title: ["Page not", "found."] as const,
  copy: "The page you are looking for has moved or no longer exists.",
  cta: { label: "Back to home", href: routes.home },
  secondary: { label: "Shop the collection", href: routes.shop },
};
