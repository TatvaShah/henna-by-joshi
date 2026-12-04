import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Henna by Joshi",
  tagline: "Bridal, reception and party henna in Brampton, made with organic henna.",
  category: "Henna artist",
  schemaType: "BeautySalon",
  area: "Brampton, ON",
  siteUrl: "https://henna-by-joshi-ca.vercel.app",

  theme: {
    preset: "salon-chic",
    colors: { accent: "#c45c72" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Henna in Brampton",
    headline: "Bridal and party henna",
    subhead: "Henna by Joshi is a Brampton henna artist offering bridal, reception and party henna made with organic henna. The studio is near Gore Rd and Cottrelle Blvd. Message on Instagram to book, and please allow 48 to 72 hours for a reply.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/hennabyjoshi" },
    images: [
      { src: "/images/post-3.jpg", alt: "Heavy bridal henna on both hands by Henna by Joshi", width: 1080, height: 1440 },
      { src: "/images/post-8.jpg", alt: "Bridal henna on a bride in a pink and gold lehenga by Henna by Joshi", width: 1320, height: 1760 },
      { src: "/images/post-9.jpg", alt: "Detailed henna on both hands by Henna by Joshi", width: 1080, height: 1440 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Bridal, reception and party henna",
    "Organic henna",
    "Based near Gore Rd and Cottrelle Blvd in Brampton",
    "Please allow 48 to 72 hours for a reply",
  ],

  about: {
    title: "Welcome to Henna by Joshi",
    body: [
      "Henna by Joshi creates bridal, reception and party henna in Brampton, using organic henna. Recent work includes heavy bridal designs, lotus details and filled fingers, and reception henna.",
      "The artist is based near Gore Rd and Cottrelle Blvd. Send an Instagram message or call 647-401-2154 to enquire. Please allow 48 to 72 hours for a reply. Detailed pricing is shared on Instagram; this page is not a price list.",
    ],
    image: { src: "/images/post-3.jpg", alt: "Heavy bridal henna on both hands by Henna by Joshi", width: 1080, height: 1440 },
  },

  menu: {
    label: "Services",
    title: "Henna services",
    variant: "list",
    showPrices: false,
    priceNote: "Detailed pricing is shared on Instagram. Message or call for current rates and availability.",
    groups: [
      {
        title: "Henna",
        items: [
          { name: "Bridal henna", description: "Full bridal designs, including heavy henna and detailed stain work." },
          { name: "Reception henna", description: "Reception appointments, including designs planned around an existing wedding stain." },
          { name: "Party henna", description: "Henna for celebrations and gatherings." },
          { name: "Organic henna", description: "The bio describes the henna as 100% organic." },
        ],
      },
    ],
    footnote: "Message on Instagram or call 647-401-2154. Please allow 48 to 72 hours for a reply.",
  },

  gallery: {
    title: "Recent henna",
    items: [
      { src: "/images/post-3.jpg", width: 1080, height: 1440, alt: "Heavy bridal henna on both hands by Henna by Joshi", caption: "Heavy bridal henna", href: "https://www.instagram.com/p/DgQmGBumbKt/" },
      { src: "/images/post-8.jpg", width: 1320, height: 1760, alt: "Bridal henna on a bride in a pink and gold lehenga by Henna by Joshi", caption: "Bridal henna, second day stain", href: "https://www.instagram.com/p/DfXtSykGQAc/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1440, alt: "Detailed henna on both hands by Henna by Joshi", caption: "Detailed henna on both hands", href: "https://www.instagram.com/p/DfN-jS9kUrN/" },
      { src: "/images/post-2.jpg", width: 480, height: 849, alt: "Henna covering the arms and hands by Henna by Joshi", caption: "Arm and hand henna", href: "https://www.instagram.com/reel/DgS2tSFu3sP/" },
      { src: "/images/post-6.jpg", width: 480, height: 853, alt: "Reception henna on both hands and wrists by Henna by Joshi", caption: "Reception henna", href: "https://www.instagram.com/reel/Dfio_EVOcM0/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1440, alt: "Simple floral henna on both hands by Henna by Joshi", caption: "Floral henna", href: "https://www.instagram.com/p/DgA26W2GX14/" },
      { src: "/images/post-11.jpg", width: 480, height: 852, alt: "Palm henna on both hands by Henna by Joshi", caption: "Palm henna", href: "https://www.instagram.com/reel/De8x2cnO-oW/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "hennabyjoshi",
    embeds: ["https://www.instagram.com/p/DgQmGBumbKt/", "https://www.instagram.com/p/DfXtSykGQAc/", "https://www.instagram.com/p/DfN-jS9kUrN/"],
  },

  order: {
    label: "How to book",
    title: "Book henna",
    intro: "Send an Instagram message or call 647-401-2154. Please allow 48 to 72 hours for a reply.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Henna by Joshi! I would like to book henna.\nEvent date:\nType of henna (bridal, reception or party):\nPreferred time:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/hennabyjoshi" },
      { label: "Call 647-401-2154", href: "tel:+16474012154" },
    ],
    note: "Gore Rd and Cottrelle Blvd, Brampton, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Send an Instagram message or call 647-401-2154. Please allow 48 to 72 hours for a reply." },
    { q: "What henna do you offer?", a: "Bridal, reception and party henna, made with organic henna." },
    { q: "Where are you based?", a: "Brampton, near Gore Rd and Cottrelle Blvd." },
    { q: "How can I see pricing?", a: "Detailed pricing is shared on Instagram. Message or call for current rates." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    address: "Gore Rd and Cottrelle Blvd, Brampton, ON",
    phone: "647-401-2154",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/hennabyjoshi/" },
    ],
  },

  seo: {
    title: "Henna by Joshi | Henna artist in Brampton",
    description: "Bridal, reception and party henna in Brampton, made with organic henna, near Gore Rd and Cottrelle Blvd. Book by Instagram message or phone.",
    keywords: ["Henna by Joshi", "Brampton henna", "bridal henna Brampton", "organic henna Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
