export interface AvatarItem {
  id: string;
  name: string;
  description: string;
  emoji: string;
  prop: string;
  colors: [string, string];
  price: number;
}

export const AVATARS: AvatarItem[] = [
  { id: "popcorn", price: 20, name: "Popcorn Fan", description: "Never starts a film empty-handed.", emoji: "🍿", prop: "🥤", colors: ["#7f1d1d", "#f59e0b"] },
  { id: "director", price: 40, name: "The Director", description: "Calls action from the front row.", emoji: "🎬", prop: "📣", colors: ["#111827", "#6366f1"] },
  { id: "astronaut", price: 60, name: "Space Traveller", description: "For nights of long, strange voyages.", emoji: "🧑‍🚀", prop: "🪐", colors: ["#0f172a", "#0ea5e9"] },
  { id: "wizard", price: 60, name: "Fantasy Mage", description: "Reads every prophecy before the finale.", emoji: "🧙", prop: "🔮", colors: ["#3b0764", "#a855f7"] },
  { id: "ninja", price: 40, name: "Night Ninja", description: "Watches silently, spoils nothing.", emoji: "🥷", prop: "🏮", colors: ["#052e16", "#22c55e"] },
  { id: "robot", price: 30, name: "Friendly Robot", description: "Computes your next binge.", emoji: "🤖", prop: "🔋", colors: ["#1e293b", "#14b8a6"] },
];
