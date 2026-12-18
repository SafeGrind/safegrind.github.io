// ─────────────────────────────────────────────────────────────
//  All the content of the site lives in this file.
//  Edit text here; the pages rebuild from it automatically.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Semen Kovalenko',
  handle: 'safegrind',
  title: 'Computer Science Student & Aspiring Game Developer',
  school: 'John Abbott College',
  program: 'Computer Science Technology',
  year: 3, // shown as the player's level
  tagline: 'I build back-end systems, command-line tools and games, and I want to make the kind of co-op games I love playing.',
  about: [
    "I'm a third-year Computer Science student at John Abbott College. I like learning by building: I understand a system best once I've made it work, broken it, and put it back together.",
    'Across my program I have shipped back-end web APIs in ASP.NET Core, deployed containerized apps to Azure, written command-line tools in Python and Rust, and made games in JavaScript with my classmates.',
    "Games are what got me into programming, and they're still where I want to end up.",
  ],
  mainQuest: 'Make a really good video game.',
  email: 'sem.ukrop@gmail.com',
  github: 'https://github.com/safegrind',
  linkedin: 'https://www.linkedin.com/in/semen-kovalenko',
};

// Skills. `level`: 1 Beginner, 2 Familiar, 3 Comfortable, 4 Proficient, 5 Advanced.
export type Skill = { name: string; kind: 'language' | 'framework' | 'tool'; level: number };
export const skills: Skill[] = [
  { name: 'C#', kind: 'language', level: 4 },
  { name: 'JavaScript', kind: 'language', level: 4 },
  { name: 'Python', kind: 'language', level: 4 },
  { name: 'SQL', kind: 'language', level: 3 },
  { name: 'Kotlin', kind: 'language', level: 3 },
  { name: 'Rust', kind: 'language', level: 2 },
  { name: 'ASP.NET Core', kind: 'framework', level: 4 },
  { name: 'EF Core', kind: 'framework', level: 4 },
  { name: 'Compose Multiplatform', kind: 'framework', level: 3 },
  { name: '.NET Aspire', kind: 'framework', level: 3 },
  { name: 'Git & GitHub', kind: 'tool', level: 4 },
  { name: 'Docker', kind: 'tool', level: 3 },
  { name: 'Azure', kind: 'tool', level: 3 },
  { name: 'Cisco Packet Tracer', kind: 'tool', level: 3 },
];

// Quest log: each entry is a project.
// `slug` becomes the page URL: /projects/<slug>/
export type Project = {
  slug: string;
  name: string;
  summary: string; // one line for the card
  description: string[]; // paragraphs for the project page
  why: string; // context: why / where it was made
  forWho: string; // who gets value from it
  tech: string[];
  highlights: string[];
  party: string; // e.g. "Solo" or "Team of 3"
  difficulty: 1 | 2 | 3 | 4 | 5;
  repo: string;
  demo?: string; // optional live link
  video?: string; // optional YouTube embed URL, e.g. https://www.youtube.com/embed/VIDEO_ID
  image?: string; // optional screenshot in /public/images
  imageCaption?: string;
};

export const projects: Project[] = [
  {
    slug: 'hellbound',
    name: 'Hellbound',
    summary: 'A top-down action roguelike in JavaScript: fight through procedurally generated floors of hell, collect souls for upgrades, and beat a multi-phase boss.',
    description: [
      'Hellbound is a browser roguelike inspired by The Binding of Isaac. Every run generates new floors of connected rooms. Rooms lock until every enemy is dead, enemies drop souls that level you up, and each level-up lets you pick one of three upgrade cards. The final floor ends in a boss fight.',
      'I built the soul upgrade system and the boss. The upgrade curve (1, 1, 2, 2, 3, 3…) keeps the player strong without snowballing, and each card slot has a 24% chance to be a rare ability card: orbiting saws, fireballs, or a Demonic Arm that makes the sword 33% bigger. The boss is invulnerable except when it slams its hands down, and below half health it enters a second phase with laser attacks.',
    ],
    why: 'This was the final project for Game Programming, built by a team of three on the course\'s canvas engine with no game framework. I wanted to own the systems that decide how a run feels: progression, and the fight it all builds up to.',
    forWho: 'Anyone who enjoys short, replayable action runs. It plays in the browser in a few minutes and is different every time.',
    tech: ['JavaScript', 'HTML Canvas', 'State Machines', 'Procedural Gen', 'A* Pathfinding', 'GitHub Actions'],
    highlights: [
      'Upgrade cards with weighted rarity and hover descriptions',
      'Orbiting saw upgrade built with tweens that re-space as you stack them',
      'Two-phase boss that can only be hurt during its hand slam',
      'Procedurally generated floors with locking rooms (team)',
      'A* pathfinding enemies that route around pillars and hazards (team)',
    ],
    party: 'Team of 3',
    difficulty: 5,
    repo: 'https://github.com/SafeGrind/hellbound',
    demo: 'https://safegrind.github.io/hellbound/',
    image: '/images/hellbound-upgrades.jpg',
    imageCaption: 'The level-up screen I built: pick one of three upgrade cards.',
  },
  {
    slug: 'arena-battler',
    name: 'Arena Battler',
    summary: 'A turn-based 1v1 arena game in C# and WPF: pick a fighter, manage stamina, and outplay an AI opponent.',
    description: [
      'Arena Battler is a Windows game where you choose one of five fighters, or design your own, and duel an AI opponent in turn-based combat. Each turn you attack, block, or spend stamina on a special ability. First to 0 HP loses.',
      'Every fighter has a unique ability: the Warrior trades all defense for double attack, the Mage attacks twice, the Archer ignores armor, the Saint heals, and the Tank turns defense into damage. Attacks can crit for double damage, blocking halves the next hit, and both build the stamina that abilities spend. A character creator lets you build fighters within a 50-point stat budget so they stay balanced, and your roster and win/loss record are saved between sessions.',
    ],
    why: 'The Programming III project asked for an object-oriented app built around classes, inheritance and interfaces. Combat systems fit OOP naturally: every fighter shares the same stats and actions but has a different ability. Each ability is its own class implementing one IAbility interface, so adding a new one never touches the battle code. It was also my first real practice at balancing a game.',
    forWho: 'Players who like quick, tactical turn-based fights, the kind of combat found in RPGs, condensed into a few minutes. For other students, it is a compact example of using interfaces and inheritance to keep game logic extensible.',
    tech: ['C#', '.NET 8', 'WPF', 'XAML', 'OOP'],
    highlights: [
      'Five fighters with unique stamina-based abilities',
      'Crits, blocking and a stamina economy that make each turn a decision',
      'AI opponent that never wastes a turn on an ability it cannot afford',
      'Character creator with a 50-point stat budget and input validation',
      'Abilities built on one interface, so new ones plug in without changing the battle code',
    ],
    party: 'Team of 2',
    difficulty: 3,
    repo: 'https://github.com/SafeGrind/arena-battler',
    image: '/images/arena-battler-screens.jpg',
    imageCaption: 'Screen design: how the screens connect.',
  },
  {
    slug: 'mazescaper',
    name: 'MAZESCAPER',
    summary: 'A browser game hub: create a character, pick a door, and escape a freshly generated maze, battle a friend, or shop.',
    description: [
      'MAZESCAPER is a small game hub built with plain HTML, CSS and JavaScript. You start on a title screen, create a character (name, stats and your own uploaded avatar) or pick a preset, then walk into a hub with three doors.',
      'Behind the middle door is the main game: a new 15×15 maze from a maze API every round, controlled with the arrow keys or an on-screen D-pad, with a timer, step counter and an NPC who tells a new joke every 10 seconds. The other doors lead to a two-player cookie clicker battle (Bake, Smack, Consume) where character stats change the damage and healing, and a shop with lazy-loaded items.',
    ],
    why: 'The Web Programming project asked for a multi-page app that uses external APIs. I wanted it to feel like a game rather than a website, so every page became a screen in one game: title screen, character select, hub world and mini-games. I designed the screens in Figma first, then built them.',
    forWho: 'Anyone who wants a few minutes of casual play in the browser, alone or with a friend on the same keyboard. For other students, it is a readable example of a multi-page vanilla JS app organized into features, services and shared constants.',
    tech: ['JavaScript', 'HTML', 'CSS', 'jQuery', 'REST APIs', 'Figma'],
    highlights: [
      'Procedurally generated mazes fetched from an API each round',
      'Keyboard and on-screen controls, timer, step counter and replay screen',
      'Character creator with validation, custom stats and image upload',
      'Two-player cookie clicker where stats affect damage and healing',
      'Lazy-loaded shop built with jQuery and IntersectionObserver',
    ],
    party: 'Solo',
    difficulty: 3,
    repo: 'https://github.com/SafeGrind/MAZESCAPER',
  },
];

// How many quest slots to show in total (empty ones show as LOCKED).
export const questSlots = 3;

// Games shown in the "Off the Clock" section.
export const games = [
  { name: 'Terraria', genre: 'Sandbox · modded' },
  { name: 'Valheim', genre: 'Co-op survival' },
  { name: 'Risk of Rain 2', genre: 'Co-op roguelike' },
  { name: 'Minecraft', genre: 'Sandbox' },
  { name: 'Lethal Company', genre: 'Co-op horror' },
  { name: 'Elden Ring', genre: 'Action RPG' },
];

export const hobbiesText = [
  'Most of the games I play are co-op survival and crafting games, where players gather resources, build, and take on harder challenges together. I also play a lot of modded Terraria, which shows how far a game can be extended by its community.',
  'Outside of gaming, I watch anime, mostly for its storytelling and art direction.',
];
