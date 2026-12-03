
/**
 * Image registry. Intrinsic dimensions are stored so next/image reserves
 * space and nothing shifts. Sources and licensing: see ASSETS.md.
 * Product images are neutral, unbranded placeholders — not Aura products.
 */

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

// GitHub Pages repository base path
const basePath =
  process.env.NODE_ENV === "production"
    ? "/aura-skincare-website"
    : "";

const imagePath = (path: string) => `${basePath}${path}`;

export const images = {
  heroWindowLight: {
    src: imagePath("/images/hero-window-light.jpg"),
    width: 2400,
    height: 1600,
    alt: "Portrait in profile, face and shoulders crossed by warm bands of window light against a dark room.",
  },
  textureAmberDroplets: {
    src: imagePath("/images/texture-amber-droplets.jpg"),
    width: 1600,
    height: 2399,
    alt: "",
  },
  philosophyGoldenHour: {
    src: imagePath("/images/philosophy-golden-hour.jpg"),
    width: 2200,
    height: 1237,
    alt: "A woman with eyes closed, head tilted back into soft golden evening light.",
  },
  productAmberDropper: {
    src: imagePath("/images/product-placeholder-amber-dropper.jpg"),
    width: 1000,
    height: 1527,
    alt: "Placeholder product image: an unlabelled amber dropper bottle on a wooden pedestal with palm shadows.",
  },
  productPumpBottle: {
    src: imagePath("/images/product-placeholder-pump-bottle.jpg"),
    width: 1000,
    height: 1500,
    alt: "Placeholder product image: an unlabelled frosted pump bottle on a dark mirrored tray in dappled light.",
  },
  productAmberBottle: {
    src: imagePath("/images/product-placeholder-amber-bottle.jpg"),
    width: 1200,
    height: 800,
    alt: "Placeholder product image: an unlabelled amber glass bottle casting a long shadow across a white surface.",
  },
  ritualDappledLight: {
    src: imagePath("/images/ritual-dappled-light.jpg"),
    width: 900,
    height: 1350,
    alt: "A woman with eyes closed, touching her face, lit by dappled sunlight through lace.",
  },
  campaignNeckHand: {
    src: imagePath("/images/campaign-neck-hand.jpg"),
    width: 900,
    height: 1350,
    alt: "Close crop of a hand resting on the neck and collarbone in soft daylight.",
  },
  campaignColourLight: {
    src: imagePath("/images/campaign-colour-light.jpg"),
    width: 900,
    height: 1350,
    alt: "Portrait with eyes lowered, skin lit by warm and green-tinted light.",
  },
  campaignFreckles: {
    src: imagePath("/images/campaign-freckles.jpg"),
    width: 900,
    height: 1350,
    alt: "Close-up of a freckled face with fingertips resting on the lower lip.",
  },
  campaignShoulderTexture: {
    src: imagePath("/images/campaign-shoulder-texture.jpg"),
    width: 900,
    height: 1350,
    alt: "Macro view of natural skin texture and freckles across a bare shoulder.",
  },
  campaignArmLight: {
    src: imagePath("/images/campaign-arm-light.jpg"),
    width: 1000,
    height: 667,
    alt: "Soft-focus arm crossed by stripes of warm light in shadow.",
  },
  storiesWindowProfile: {
    src: imagePath("/images/stories-window-profile.jpg"),
    width: 1400,
    height: 1493,
    alt: "Profile portrait by a window, eyes lowered, wearing a pearl hoop earring.",
  },
  finalCtaGlow: {
    src: imagePath("/images/final-cta-glow.jpg"),
    width: 1000,
    height: 1500,
    alt: "Close portrait with warm-toned eye make-up and naturally glowing skin.",
  },
  footerEyeShadow: {
    src: imagePath("/images/footer-eye-shadow.jpg"),
    width: 2400,
    height: 1600,
    alt: "",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
