/**
 * Marketing copy and pre-launch product facts.
 * Packages move to the database in Phase 8; template families become real
 * Template rows in Phase 3. Until then this file is the single source.
 */

export const site = {
  name: "Hitsim Studio",
  promise: "Every love story deserves a beautiful invitation.",
  description:
    "Beautiful, mobile-first wedding invitations and wedding websites for every function, with RSVPs by event. Made for Indian weddings, easy to share on WhatsApp.",
} as const;

export const marketingNav = [
  { href: "/explore", label: "Explore" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
] as const;

export const footerNav = {
  Product: [
    { href: "/explore", label: "Explore designs" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/faq", label: "FAQ" },
  ],
  Company: [{ href: "/about", label: "About" }],
  Legal: [
    { href: "/terms", label: "Terms" },
    { href: "/privacy", label: "Privacy" },
    { href: "/refund-policy", label: "Refund policy" },
  ],
} as const;

export type TemplateFamily = {
  key: string;
  name: string;
  mood: string;
  description: string;
  sections: string[];
  /** Swatches used by the CSS preview art, darkest last. */
  palette: [string, string, string, string];
  tier: "Standard" | "Premium";
};

/** The five launch designs (ROADMAP.md "Template production plan"). */
export const templateFamilies: TemplateFamily[] = [
  {
    key: "royal-gulabi",
    name: "Royal Gulabi",
    mood: "Palace doors, rose and gold",
    description:
      "A haveli welcome with doors that open onto five days of functions. Made for big, multi-event celebrations.",
    sections: ["Opening doors", "Couple", "Function cards", "Venue", "Gallery", "RSVP"],
    palette: ["#fbe9ec", "#f1b8c6", "#c98a5b", "#7a2e45"],
    tier: "Premium",
  },
  {
    key: "floral-blush",
    name: "Floral Blush",
    mood: "Soft botanicals, blush and taupe",
    description: "Watercolour florals on an ivory card that slides out of a pocket-fold envelope.",
    sections: ["Envelope opening", "Our story", "Events", "Gallery", "RSVP"],
    palette: ["#faf3f0", "#ead4d0", "#cdbfae", "#9e6664"],
    tier: "Premium",
  },
  {
    key: "minimal-ivory",
    name: "Minimal Ivory",
    mood: "Whitespace and quiet serif type",
    description:
      "Nothing but beautiful typography and generous space. Lets the names and the date speak.",
    sections: ["Simple cover", "Event cards", "Venue", "RSVP"],
    palette: ["#fdfcf9", "#f1e9df", "#d9cfc3", "#34312f"],
    tier: "Standard",
  },
  {
    key: "traditional-indian",
    name: "Traditional Indian",
    mood: "Motifs, marigold and ceremony",
    description:
      "Family introductions, blessings and a long ceremonial schedule from Ganesh puja to vidaai.",
    sections: ["Blessing", "Families", "Multi-day schedule", "Venue", "RSVP"],
    palette: ["#fff6e5", "#f6c560", "#d9682b", "#7d1f1f"],
    tier: "Standard",
  },
  {
    key: "modern-pastel",
    name: "Modern Pastel",
    mood: "Geometric blocks in sorbet tones",
    description:
      "Playful shapes, a compact timeline and a bold countdown for couples who like it fresh.",
    sections: ["Modern hero", "Countdown", "Timeline", "Gallery", "RSVP"],
    palette: ["#f4f1fb", "#cfe3dc", "#f2c6c2", "#3d3a5c"],
    tier: "Standard",
  },
];

export type PackagePlan = {
  code: "ESSENTIAL" | "CLASSIC" | "SIGNATURE" | "LUXURY";
  name: string;
  pricePaise: number;
  tagline: string;
  highlighted?: boolean;
  features: string[];
};

/** PRD.md §6. Prices include GST and are pre-launch (decision B-07). */
export const packages: PackagePlan[] = [
  {
    code: "ESSENTIAL",
    name: "Essential",
    pricePaise: 49_900,
    tagline: "A beautiful page for an intimate wedding",
    features: [
      "Standard designs",
      "Up to 2 functions",
      "6 gallery photos",
      "Shareable link and QR code",
      "View count",
    ],
  },
  {
    code: "CLASSIC",
    name: "Classic",
    pricePaise: 99_900,
    tagline: "Every function, with RSVPs",
    highlighted: true,
    features: [
      "Standard and premium designs",
      "Up to 10 functions",
      "30 gallery photos",
      "RSVP on your page, per function",
      "Background music (tap to play)",
    ],
  },
  {
    code: "SIGNATURE",
    name: "Signature",
    pricePaise: 1_99_900,
    tagline: "Run the whole guest list",
    features: [
      "Everything in Classic",
      "60 gallery photos",
      "Guest list up to 1,000 with CSV import",
      "Personal RSVP links for each guest",
      "RSVP export and analytics",
    ],
  },
  {
    code: "LUXURY",
    name: "Luxury",
    pricePaise: 3_49_900,
    tagline: "For the grandest celebrations",
    features: [
      "Everything in Signature",
      "100 gallery photos",
      "Guest list up to 3,000",
      "Advanced styling options",
      "Priority support",
    ],
  },
];

export const steps = [
  {
    title: "Choose a design",
    body: "Pick from a small collection of designs made for Indian weddings, and preview each one on a phone before you decide.",
  },
  {
    title: "Personalise",
    body: "Fill in a guided editor: names, families, every function with its venue and dress code, your story and photos. It saves as you type.",
  },
  {
    title: "Share with guests",
    body: "Publish one link and send it on WhatsApp. Guests open it on their phones and RSVP for each function, no app or account needed.",
  },
] as const;

export const benefits = [
  {
    title: "Made for phones",
    body: "Most guests open invitations on WhatsApp. Every design is built for a small screen first.",
  },
  {
    title: "Every function, one link",
    body: "Mehendi, Sangeet, Haldi, Pheras, Reception: each with its own time, venue, dress code and directions.",
  },
  {
    title: "RSVP by function",
    body: "Guests can say yes to the Sangeet and no to the Haldi. You see the head count for each.",
  },
  {
    title: "Family first",
    body: "Introduce both families properly, with names and blessings the way your elders expect.",
  },
  {
    title: "Private by design",
    body: "Your guest list is never shown publicly. Drafts stay private until you publish.",
  },
  {
    title: "Change anything, anytime",
    body: "Venue moved? Time changed? Update once and every guest sees the latest details.",
  },
] as const;

export const faqs = [
  {
    q: "Do my guests need to download an app or create an account?",
    a: "No. Guests open your link in their phone's browser, see every function, and RSVP with just their name and phone number.",
  },
  {
    q: "Can I try it before paying?",
    a: "Yes. Creating an account, choosing a design, filling in every detail and previewing it are free. You only pay when you're ready to publish.",
  },
  {
    q: "Can guests RSVP for some functions and not others?",
    a: "Yes. RSVPs are per function, so a guest can accept the Sangeet and the wedding but skip the Haldi. You'll see the count for each.",
  },
  {
    q: "Can I change details after publishing?",
    a: "Yes. Edit anything in your draft and publish again. Guests always see the latest published version; half-finished edits stay private.",
  },
  {
    q: "How long does my invitation stay online?",
    a: "The hosting period for each package will be shown clearly on the pricing page and at checkout before you pay.",
  },
  {
    q: "Is my guest list private?",
    a: "Yes. Names, phone numbers and responses are visible only to you. They're never shown on your public page or shared with anyone.",
  },
  {
    q: "Can I use my own photos and music?",
    a: "Yes, photos on every package and music from Classic upwards. Music only plays when a guest taps play, never automatically.",
  },
  {
    q: "When can I start?",
    a: "We're finishing the first collection of designs. Accounts open with the launch; the designs you see on Explore are what's coming.",
  },
] as const;
