export const DONENESS = [
  "Rare",
  "Medium rare",
  "Medium",
  "Medium well",
  "Well done",
  "I don't eat steak",
];

export const PARTY = ["Democrat", "Republican", "Independent", "Other"];

export const PRICE_TIERS = ["$", "$$", "$$$", "$$$$"];

// Pricing for paid directory placement — adjust to your market.
export const LISTING_PLANS = [
  { tier: "standard", label: "Standard", price: 0, perks: ["Listed in directory", "Basic info shown"] },
  { tier: "featured", label: "Featured", price: 29, perks: ["Pinned above standard", "Highlighted card", "Booking link"] },
  { tier: "sponsored", label: "Sponsored", price: 79, perks: ["Top of directory", "Priority placement", "Booking link", "Promoted in results page"] },
];
