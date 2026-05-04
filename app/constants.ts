export const RAIDS = [
  {
    id: 1,
    name: "Thieves’ Hills",
    exp: 100,
    gold: 100,
    successChance: 90,
    description:
      "A hilly region plagued by bandits and rogue thieves. Stealth and cunning are key to survive and claim the loot.",
    image: "/raids/thieves_hills.jpg",
  },
  {
    id: 2,
    name: "Dark Marshes",
    exp: 200,
    gold: 150,
    successChance: 80,
    description:
      "Murky swamps filled with hidden dangers and lurking creatures. Only the brave dare to venture here.",
    image: "/raids/dark_marshes.jpg",
  },
  {
    id: 3,
    name: "Fiery Canyon",
    exp: 350,
    gold: 200,
    successChance: 70,
    description:
      "A blazing canyon where rivers of lava carve through the rocks. Heat and fire await those who enter.",
    image: "/raids/fiery_canyon.jpg",
  },
  {
    id: 4,
    name: "Lost Fortress",
    exp: 500,
    gold: 300,
    successChance: 60,
    description:
      "An ancient stronghold abandoned for centuries. Traps and remnants of old defenders still guard its treasures.",
    image: "/raids/lost_fortress.jpg",
  },
  {
    id: 5,
    name: "Shadow Realm",
    exp: 650,
    gold: 400,
    successChance: 50,
    description:
      "A mysterious kingdom shrouded in darkness. Shadows move on their own, and the unknown threatens every step.",
    image: "/raids/shadow_realm.jpg",
  },
  {
    id: 6,
    name: "Dragon’s Lair",
    exp: 800,
    gold: 500,
    successChance: 35,
    description:
      "The fabled lair of a fearsome dragon. Only the strongest warriors have a chance to claim its hoard.",
    image: "/raids/dragons_lair.jpg",
  },
];

export const NAV_ITEMS = [
  { label: "Raid", href: "/raid", public: false },
  { label: "History", href: "/history", public: false },
  { label: "Highscores", href: "/highscores", public: true },
  { label: "Upcoming", href: "/upcoming", public: true },
];

export const SKILLS = {
  chance: {
    icon: "Target",
    color: "emerald",
    dbField: "skillChance",
    label: "Strategic Genius",
    description:
      "Increases the chance of successfully completing a raid. (+X% flat chance to succeed on raids)",
    levels: [
      { level: 0, bonus: 0, cost: 0 },
      { level: 1, bonus: 1, cost: 500 },
      { level: 2, bonus: 2, cost: 900 },
      { level: 3, bonus: 3, cost: 1400 },
      { level: 4, bonus: 4, cost: 2000 },
      { level: 5, bonus: 5, cost: 2700 },
      { level: 6, bonus: 6, cost: 3500 },
      { level: 7, bonus: 7, cost: 4500 },
      { level: 8, bonus: 8, cost: 6000 },
      { level: 9, bonus: 9, cost: 8000 },
      { level: 10, bonus: 10, cost: 10000 },
    ],
  },
  gold: {
    icon: "Coins",
    color: "yellow",
    dbField: "skillGold",
    label: "Golden Instinct",
    description:
      "Increases the amount of gold earned from raids. (+X% of raid gold rewards)",
    levels: [
      { level: 0, bonus: 0, cost: 0 },
      { level: 1, bonus: 2, cost: 600 },
      { level: 2, bonus: 4, cost: 1000 },
      { level: 3, bonus: 6, cost: 1700 },
      { level: 4, bonus: 8, cost: 2500 },
      { level: 5, bonus: 10, cost: 3500 },
      { level: 6, bonus: 12, cost: 5000 },
      { level: 7, bonus: 14, cost: 6800 },
      { level: 8, bonus: 16, cost: 8800 },
      { level: 9, bonus: 18, cost: 10800 },
      { level: 10, bonus: 20, cost: 12500 },
    ],
  },
  exp: {
    icon: "Zap",
    color: "blue",
    dbField: "skillExp",
    label: "Ancient Wisdom",
    description:
      "Grants additional experience gained from raids. (+X% of raid experience rewards)",
    levels: [
      { level: 0, bonus: 0, cost: 0 },
      { level: 1, bonus: 2, cost: 700 },
      { level: 2, bonus: 4, cost: 1200 },
      { level: 3, bonus: 6, cost: 2000 },
      { level: 4, bonus: 8, cost: 3000 },
      { level: 5, bonus: 10, cost: 4000 },
      { level: 6, bonus: 12, cost: 6200 },
      { level: 7, bonus: 14, cost: 8200 },
      { level: 8, bonus: 16, cost: 10500 },
      { level: 9, bonus: 18, cost: 13000 },
      { level: 10, bonus: 20, cost: 15000 },
    ],
  },
} as const;

export type SkillType = keyof typeof SKILLS;

// export const RAID_COOLDOWN = 60 * 60 * 1000;
export const RAID_COOLDOWN = 30 * 1000;
