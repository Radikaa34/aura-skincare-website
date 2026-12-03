/**
 * Aura site content — brand copy comes from content.md.
 *
 * SAMPLE CONTENT: product names, prices, sizes, the review, footer categories
 * and social links below are dummy values so every page is populated.
 * Products are flagged `sample: true` (shown as a small "Sample" mark).
 * Replace all of it with Aura-approved information before launch.
 * Components read only from this file and lib/pages-content.ts.
 */

import type { ImageKey } from "./images";

export type Link = { label: string; href: string };

export const routes = {
  home: "/",
  shop: "/shop",
  philosophy: "/#philosophy",
  about: "/about",
  cart: "/cart",
  collection: "/#collection",
  contact: "/contact",
  faqs: "/faqs",
  shippingReturns: "/shipping-returns",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const brand = {
  name: "Aura",
  line: "Skincare, elevated.",
  statement:
    "A considered approach to everyday skincare. Discover a routine shaped around the way you want to care for your skin.",
  short: "A considered approach to everyday skincare.",
};

export const navigation = {
  primary: [
    { label: "Shop", href: routes.shop },
    { label: "Our Philosophy", href: routes.philosophy },
    { label: "About Aura", href: routes.about },
  ] satisfies Link[],
  cart: { label: "Cart", href: routes.cart, count: 2 },
  menuCta: { label: "Explore the collection", href: routes.collection },
};

export const hero = {
  eyebrow: "The Aura Approach",
  headline: "Skincare, elevated.",
  copy: "Thoughtful essentials. A more considered way to care for your skin.",
  primaryCta: { label: "Explore the collection", href: routes.collection },
  secondaryCta: { label: "Discover Aura", href: routes.philosophy },
  image: "heroWindowLight" as ImageKey,
  /** SAMPLE: featured-product card in the hero's bottom-right corner (product looked up by slug). */
  featured: {
    eyebrow: "New in the ritual",
    slug: "daily-serum",
    step: "Step 02 · Treat",
    cta: "Shop now",
  },
};

export const philosophy = {
  id: "philosophy",
  eyebrow: "Our Philosophy",
  headline: ["Make space for", "a better skin ritual."],
  lead: "Skincare should feel considered, not complicated.",
  body: "Aura brings a thoughtful perspective to everyday care, making room for simple rituals and products chosen with intention.",
  cta: { label: "Discover our philosophy", href: routes.about },
  image: "philosophyGoldenHour" as ImageKey,
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  /** Plural category label for navigation, e.g. "Serums". */
  categoryPlural: string;
  /** One-line card description. */
  description: string;
  /** Longer copy for the product page. */
  details: string;
  size: string;
  price: string;
  howToUse: string;
  image: ImageKey;
  href: string;
  /** true while this is dummy catalogue data */
  sample: boolean;
};

const product = (p: Omit<Product, "href" | "sample">): Product => ({ ...p, href: `/shop/${p.slug}`, sample: true });

/**
 * SAMPLE catalogue — one product per ritual step. Names, prices and sizes
 * are dummy values. Ingredients and results are deliberately not stated:
 * those must come from Aura's approved product information.
 */
export const products: Product[] = [
  product({
    id: "product-1",
    slug: "gel-cleanser",
    name: "Aura Gel Cleanser",
    category: "Cleanser",
    categoryPlural: "Cleansers",
    description: "A soft gel cleanser to open your morning and evening ritual.",
    details:
      "A light, unhurried first step. Work a small amount between your palms, take a moment, and begin your routine with a clean slate.",
    size: "150 ml",
    price: "$28",
    howToUse: "Massage onto damp skin morning and evening, then rinse with lukewarm water and pat dry.",
    image: "productPumpBottle",
  }),
  product({
    id: "product-2",
    slug: "daily-serum",
    name: "Aura Daily Serum",
    category: "Serum",
    categoryPlural: "Serums",
    description: "A fluid serum for the treatment step of your daily ritual.",
    details:
      "The considered middle step. A few drops, pressed gently into the skin, make room for a slower, more intentional routine.",
    size: "30 ml",
    price: "$46",
    howToUse: "After cleansing, press two to three drops onto face and neck. Follow with your moisturiser.",
    image: "productAmberDropper",
  }),
  product({
    id: "product-3",
    slug: "soft-cream",
    name: "Aura Soft Cream",
    category: "Moisturiser",
    categoryPlural: "Moisturisers",
    description: "An everyday cream to finish your routine with comfort.",
    details:
      "The closing step of the ritual. A soft, comfortable texture to round off your morning and evening care.",
    size: "50 ml",
    price: "$38",
    howToUse: "Smooth a small amount over face and neck as the final step of your routine, morning and evening.",
    image: "productAmberBottle",
  }),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const collection = {
  id: "collection",
  eyebrow: "The Aura Collection",
  headline: ["Your everyday", "essentials."],
  copy: "Explore the Aura collection and find the essentials that belong in your routine.",
  productCta: "View product",
  cta: { label: "Shop all", href: routes.shop },
};

export const difference = {
  id: "difference",
  eyebrow: "The Aura Difference",
  headline: ["A little more intention", "in every step."],
  copyLead: "From the products you choose to the moments you make for yourself,",
  copyRest: "Aura is built around a more thoughtful approach to everyday skincare.",
  /** Brand-level messaging themes — not scientific or clinical claims. */
  points: ["Considered routines", "Thoughtful product selection", "Everyday care"],
  cardTitle: "About Aura",
  cardCopy: brand.short,
  cta: { label: "About Aura", href: routes.about },
};

export const ritual = {
  id: "ritual",
  eyebrow: "The Daily Ritual",
  headline: ["A routine that", "feels like yours."],
  intro: "Build a simple ritual around the essentials that work for your routine.",
  /** Each step points at a (sample) product from the catalogue above. */
  steps: [
    { number: "01", title: "Cleanse", copy: "A fresh start to your skincare routine.", product: products[0] },
    { number: "02", title: "Treat", copy: "Make space for the product that fits your routine.", product: products[1] },
    { number: "03", title: "Hydrate", copy: "Finish with the hydration step that suits your routine.", product: products[2] },
  ],
  cta: { label: "Explore the collection", href: routes.collection },
  image: "ritualDappledLight" as ImageKey,
};

export const campaign = {
  id: "campaign",
  eyebrow: "Campaign",
  headline: ["Care, with", "intention."],
  copy: "Discover a more considered expression of everyday skincare.",
  cta: { label: "Discover Aura", href: routes.about },
  images: [
    "campaignNeckHand",
    "campaignColourLight",
    "campaignFreckles",
    "campaignShoulderTexture",
    "campaignArmLight",
  ] as ImageKey[],
};

export const stories = {
  id: "stories",
  eyebrow: "Notes from our community",
  headline: { plain: "Experiences,", accent: "in their own words" },
  note: "Stories from people making space for a slower, more considered skincare ritual.",
  cta: { label: "Discover Aura", href: routes.about },
  /** SAMPLE review — dummy text and name. Replace with a genuine, approved review before launch. */
  story: {
    quote: "My routine finally feels simple. Three steps, a few quiet minutes, and it has become the part of the day I look forward to.",
    attribution: "Maya R.",
    initials: "MR",
    product: "Aura Daily Serum",
    sampleNotice: "Sample review",
  },
  image: "storiesWindowProfile" as ImageKey,
};

export const finalCta = {
  id: "find-your-aura",
  headline: ["Find your", "Aura."],
  copy: "Explore the collection and find the essentials for your everyday ritual.",
  cta: { label: "Shop the collection", href: routes.collection },
  marquee: [
    "Skincare, elevated",
    "Considered routines",
    "Thoughtful product selection",
    "Everyday care",
    "Care, with intention",
    "Find your Aura",
  ],
  image: "finalCtaGlow" as ImageKey,
};

export type LinkGroup = { title: string; links: Link[] };

const footerGroups: LinkGroup[] = [
    {
      title: "Shop",
      links: [{ label: "Shop all", href: routes.shop }, ...products.map((p) => ({ label: p.categoryPlural, href: p.href }))],
    },
    {
      title: "Explore",
      links: [
        { label: "Our Philosophy", href: routes.philosophy },
        { label: "About Aura", href: routes.about },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Contact", href: routes.contact },
        { label: "FAQs", href: routes.faqs },
        { label: "Shipping and Returns", href: routes.shippingReturns },
      ],
    },
];

export const footer = {
  description: brand.short,
  groups: footerGroups,
  legal: [
    { label: "Privacy Policy", href: routes.privacy },
    { label: "Terms and Conditions", href: routes.terms },
  ] satisfies Link[],
  /** SAMPLE: platform home pages only — swap in Aura's real account URLs. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
  ] satisfies Link[],
  image: "footerEyeShadow" as ImageKey,
};
