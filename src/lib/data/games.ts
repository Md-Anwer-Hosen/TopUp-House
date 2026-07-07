export type Package = {
  id: string;
  label: string;
  amount: string;
  price: number;
  popular?: boolean;
};

export type Game = {
  slug: string;
  name: string;
  currencyLabel: string;
  tagline: string;
  hot?: boolean;
  gradient: string;
  emoji: string;
  /** Card artwork in /public. Falls back to the gradient + emoji when omitted. */
  image?: string;
  packages: Package[];
};

export const games: Game[] = [
  {
    slug: "free-fire",
    name: "Free Fire",
    currencyLabel: "Diamonds",
    tagline: "Top up Free Fire diamonds instantly",
    hot: true,
    gradient: "from-orange-500 to-red-500",
    emoji: "🔥",
    image: "/freefire.jpg",
    packages: [
      { id: "ff-25", label: "25 Diamonds", amount: "25", price: 25 },
      { id: "ff-50", label: "50 Diamonds", amount: "50", price: 48 },
      { id: "ff-115", label: "115 Diamonds", amount: "115", price: 105 },
      { id: "ff-240", label: "240 Diamonds", amount: "240", price: 210, popular: true },
      { id: "ff-355", label: "355 Diamonds", amount: "355", price: 310 },
      { id: "ff-610", label: "610 Diamonds", amount: "610", price: 520 },
      { id: "ff-1240", label: "1240 Diamonds", amount: "1240", price: 1040 },
      { id: "ff-2530", label: "2530 Diamonds", amount: "2530", price: 2080 },
    ],
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    currencyLabel: "UC (Unknown Cash)",
    tagline: "Get your UC delivered in minutes",
    gradient: "from-yellow-500 to-amber-600",
    emoji: "🎯",
    image: "/pubg.avif",
    packages: [
      { id: "pubg-60", label: "60 UC", amount: "60", price: 90 },
      { id: "pubg-120", label: "120 UC", amount: "120", price: 175 },
      { id: "pubg-180", label: "180 UC", amount: "180", price: 260, popular: true },
      { id: "pubg-325", label: "325 UC", amount: "325", price: 450 },
      { id: "pubg-385", label: "385 UC", amount: "385", price: 520 },
      { id: "pubg-660", label: "660 UC", amount: "660", price: 870 },
      { id: "pubg-1800", label: "1800 UC", amount: "1800", price: 2280 },
      { id: "pubg-3850", label: "3850 UC", amount: "3850", price: 4750 },
    ],
  },
  {
    slug: "efootball",
    name: "eFootball",
    currencyLabel: "Coins",
    tagline: "eFootball coins, fast & reliable",
    gradient: "from-emerald-500 to-teal-600",
    emoji: "⚽",
    packages: [
      { id: "efb-100", label: "100 Coins", amount: "100", price: 120 },
      { id: "efb-250", label: "250 Coins", amount: "250", price: 290, popular: true },
      { id: "efb-500", label: "500 Coins", amount: "500", price: 560 },
      { id: "efb-1250", label: "1250 Coins", amount: "1250", price: 1350 },
      { id: "efb-2500", label: "2500 Coins", amount: "2500", price: 2650 },
      { id: "efb-6800", label: "6800 Coins", amount: "6800", price: 6900 },
    ],
  },
  {
    slug: "mobile-legends",
    name: "Mobile Legends",
    currencyLabel: "Diamonds",
    tagline: "ML diamonds, instant top-up",
    gradient: "from-blue-500 to-indigo-600",
    emoji: "💎",
    image: "/mobile_legend.webp",
    packages: [
      { id: "ml-55", label: "55 Diamonds", amount: "55", price: 75 },
      { id: "ml-165", label: "165 Diamonds", amount: "165", price: 215, popular: true },
      { id: "ml-275", label: "275 Diamonds", amount: "275", price: 350 },
      { id: "ml-565", label: "565 Diamonds", amount: "565", price: 690 },
      { id: "ml-1155", label: "1155 Diamonds", amount: "1155", price: 1380 },
      { id: "ml-2195", label: "2195 Diamonds", amount: "2195", price: 2600 },
    ],
  },
];

export function getGameBySlug(slug: string) {
  return games.find((g) => g.slug === slug);
}

export function startingPrice(game: Game) {
  return Math.min(...game.packages.map((p) => p.price));
}
