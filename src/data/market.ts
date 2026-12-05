export interface AvatarItem {
  id: string;
  name: string;
  description: string;
  emoji: string;
  prop: string;
  colors: [string, string];
}

export const AVATARS: AvatarItem[] = [
  { id: "popcorn", name: "Popcorn Fan", description: "Never starts a film empty-handed.", emoji: "🍿", prop: "🥤", colors: ["#7f1d1d", "#f59e0b"] },
  { id: "director", name: "The Director", description: "Calls action from the front row.", emoji: "🎬", prop: "📣", colors: ["#111827", "#6366f1"] },
  { id: "astronaut", name: "Space Traveller", description: "For nights of long, strange voyages.", emoji: "🧑‍🚀", prop: "🪐", colors: ["#0f172a", "#0ea5e9"] },
  { id: "wizard", name: "Fantasy Mage", description: "Reads every prophecy before the finale.", emoji: "🧙", prop: "🔮", colors: ["#3b0764", "#a855f7"] },
  { id: "ninja", name: "Night Ninja", description: "Watches silently, spoils nothing.", emoji: "🥷", prop: "🏮", colors: ["#052e16", "#22c55e"] },
  { id: "robot", name: "Friendly Robot", description: "Computes your next binge.", emoji: "🤖", prop: "🔋", colors: ["#1e293b", "#14b8a6"] },
];
