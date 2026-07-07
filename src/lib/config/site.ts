export const siteConfig = {
  name: "TopUp House",
  // Rendered as two spans in the Logo (primary + gradient accent).
  nameParts: { primary: "TopUp", accent: "House" },
  tagline: "Top-Up Lagbe? TopUp House e Ache!",
  description:
    "Bangladesh's most trusted game top-up store. Free Fire, PUBG Mobile, eFootball & Mobile Legends top-up — instant delivery, best price in Bangladesh.",
  url: "https://topuphouse.com",
  ogImage: "/og.png",

  whatsapp: {
    // Used for direct 1:1 chat links (contact page, footer, floating button)
    number: "01706027955",
    // Used for order buttons — customers land in the order group and send a payment screenshot there
    groupLink: "https://chat.whatsapp.com/XXXXXXXXXXXXXXXXXXXXXX",
  },

  email: "support@topuphouse.com",
  location: "Dhaka, Bangladesh",

  stats: [
    { label: "Orders delivered", value: "50K+" },
    { label: "Customer rating", value: "4.9★" },
    { label: "Avg delivery", value: "5 min" },
  ],

  paymentMethods: [
    { name: "bKash", color: "#E2136E" },
    { name: "Nagad", color: "#F6921E" },
    { name: "Rocket", color: "#8C3494" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "Games", href: "/games" },
    { label: "How to Order", href: "/how-to-order" },
    { label: "Contact", href: "/contact" },
  ],

  footerLinks: {
    company: [
      { label: "How to Order", href: "/how-to-order" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/how-to-order#faq" },
    ],
  },

  social: {
    facebook: "https://facebook.com/topuphouse",
    messenger: "https://m.me/topuphouse",
  },
} as const;

export type SiteConfig = typeof siteConfig;
