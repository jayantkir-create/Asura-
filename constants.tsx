
import React from 'react';
import { Competitor, GameFeature, DifficultyLevel, Narrative, AudioFeature, CustomizationFeature, CombatFeature } from './types';

export const COMPETITOR_DATA: Competitor[] = [
  {
    name: "Raji: An Ancient Epic",
    description: "Deeply inspired by Indian myth, with very good art and story. An action-adventure with enemies, mythic powers, and ancient settings.",
    analysis: "Less focus on free roaming stealth / open world; it's more linear in structure, differing from the AC formula."
  },
  {
    name: "Garuda Saga",
    description: "A mythology-based game where you play as the legendary Garuda, featuring bow & arrow combat, multiple chapters, and Indian cultural motifs.",
    analysis: "It's a rogue-like, level-based game rather than a full open world with stealth and parkour. Lacks the verticality and stealth of AC."
  },
  {
    name: "Indus Battle Royale",
    description: "Set in a futuristic India, with maps inspired by Indian culture and history.",
    analysis: "The battle royale format emphasizes large multiplayer combat over narrative, stealth, and infiltration missions."
  },
  {
    name: "The Age of Bhaarat",
    description: "An in-development mythic action/adventure in Ancient India with open-world elements, demon invasions, exploration, and co-op.",
    analysis: "Likely PC/console first, so mobile availability is unknown. Core AC-style climbing/parkour and stealth would need to be a primary focus."
  }
];

const featureIcons = {
  setting: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  stealth: (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  ),
  missions: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  gear: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    </svg>
  ),
  culture: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
    </svg>
  ),
  mobile: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  )
};

export const FEATURE_DATA: GameFeature[] = [
  {
    icon: featureIcons.setting,
    title: "Historical + Mythic India",
    description: "Explore Medieval Rajput kingdoms, the Mughal period, or ancient empires like Maurya. A mythic overlay adds demons, gods, and folklore, allowing for special powers and monsters."
  },
  {
    icon: featureIcons.stealth,
    title: "Stealth + Parkour",
    description: "Master movement by climbing forts, palaces, and temple roofs. Sneak through shadowy courtyards, blend into crowds during festivals, and leap across rooftops in ancient cities."
  },
  {
    icon: featureIcons.missions,
    title: "Assassin / Warrior Missions",
    description: "Engage in varied missions: assassinations of corrupt nobles, rescue operations, espionage, and sabotage. Missions are segmented for mobile play, offering deep but accessible sessions."
  },
  {
    icon: featureIcons.gear,
    title: "Culturally Inspired Gear",
    description: "Wield an arsenal inspired by Indian history, including hooked weapons, the talwar sword, bows, and the throwing chakram. Utilize period-appropriate clothing for stealth and camouflage."
  },
  {
    icon: featureIcons.culture,
    title: "Immersive Cultural Elements",
    description: "Experience the richness of India through its festivals, architecture (stepwells, palaces), traditional music, and folklore. Side-quests are based on local myths and stories."
  },
  {
    icon: featureIcons.mobile,
    title: "Mobile-First Design",
    description: "Enjoy intuitive, mobile-friendly controls with simplified stealth and auto-parkour systems. The world is built as semi-open hubs, perfect for engaging, short play sessions."
  }
];

const difficultyIcons = {
  easy: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ),
  medium: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  hard: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )
};

export const DIFFICULTY_DATA: DifficultyLevel[] = [
  {
    level: "Easy",
    title: "Apprentice Assassin",
    description: "A narrative-focused experience for those who want to enjoy the story and world without significant challenge.",
    icon: difficultyIcons.easy,
    mechanics: {
      ai: "Enemies are less perceptive, have slower reaction times, and deal less damage. Combat is more forgiving.",
      resources: "Crafting materials, healing items, and ammunition are plentiful throughout the world.",
      missions: "Objectives are clearly marked with waypoints, and optional objectives are simpler to achieve."
    }
  },
  {
    level: "Medium",
    title: "Asura's Shadow",
    description: "The intended, balanced experience. A mix of challenge and empowerment, rewarding thoughtful play.",
    icon: difficultyIcons.medium,
    mechanics: {
      ai: "Enemies have standard perception and will investigate disturbances. Combat requires strategy and skill.",
      resources: "Resources are available but must be managed. Exploration is rewarded with valuable materials.",
      missions: "Primary objectives are marked, but players may need to find clues for secondary goals."
    }
  },
  {
    level: "Hard",
    title: "Mythic Legend",
    description: "A demanding challenge for veteran players who want to test their skills in stealth and combat.",
    icon: difficultyIcons.hard,
    mechanics: {
      ai: "Enemies are highly alert, use group tactics, and can quickly overwhelm the player. Stealth is critical.",
      resources: "Resources are scarce. Every item counts, and crafting is essential for survival.",
      missions: "Objectives are vague, requiring players to gather intelligence. Failure conditions are stricter."
    }
  }
];

export const NARRATIVE_DATA: Narrative = {
  synopsis: {
    title: "Synopsis",
    content: "A disgraced warrior from a hidden brotherhood is exiled after a catastrophic betrayal. To restore their honor, they must hunt down the conspirators, only to uncover a far greater threat: a power-hungry tyrant is using a lost artifact to control a demonic Asura, threatening to plunge the kingdom into an age of mythic terror."
  },
  protagonist: {
    title: "The Protagonist's Journey",
    content: "Players control Adira, a gifted but impulsive assassin. Initially driven by revenge, Adira's quest forces her to confront the rigid doctrines of her order. She discovers she has a unique connection to the mythic world, and must learn to wield forbidden powers to combat the supernatural forces unleashed by the antagonist."
  },
  conflict: {
    title: "The Central Conflict",
    content: "The core conflict is twofold. Externally, Adira must race against time to stop the tyrant from fully awakening the Asura. Internally, she battles with her own identity—torn between the path of the disciplined assassin she was trained to be, and the mythic hero she must become to save her homeland."
  }
};

const audioIcons = {
  ambiance: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.636 5.636a9 9 0 0112.728 0M18.364 18.364A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
    </svg>
  ),
  sfx: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  music: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
    </svg>
  )
};

export const AUDIO_DATA: AudioFeature[] = [
  {
    icon: audioIcons.music,
    title: "Dynamic Musical Score",
    description: "The soundtrack shifts based on gameplay. Ethereal sitar melodies during exploration swell into powerful tabla rhythms during combat, while tense drones heighten stealth."
  },
  {
    icon: audioIcons.ambiance,
    title: "Living Ambiance",
    description: "The world breathes with authentic soundscapes: the bustle of ancient marketplaces, chants from distant temples, and the calls of exotic wildlife in dense jungles."
  },
  {
    icon: audioIcons.sfx,
    title: "Impactful Sound FX",
    description: "Every action has weight, from the scrape of climbing on sandstone and the satisfying thud of a takedown to the sharp clash of a talwar against a shield."
  }
];

const customizationIcons = {
  appearance: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  ),
  skills: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11 12l2.293 2.293a1 1 0 010 1.414L11 18l-2.293-2.293a1 1 0 010-1.414L11 12l-2.293-2.293a1 1 0 010-1.414L11 6z" />
    </svg>
  ),
  gear: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    </svg>
  )
};

export const CUSTOMIZATION_DATA: CustomizationFeature[] = [
  {
    icon: customizationIcons.appearance,
    title: "Visual Identity",
    description: "Customize Adira's appearance with different outfits, color dyes, and face markings inspired by Indian art. Choices can provide camouflage or affect NPC reactions."
  },
  {
    icon: customizationIcons.skills,
    title: "Path of the Asura",
    description: "Invest in a branching skill tree: become a Ghost, a Warrior, or a Sage, mastering stealth, open combat, or mythic powers. Hybrid builds are encouraged."
  },
  {
    icon: customizationIcons.gear,
    title: "Artisan's Arsenal",
    description: "Upgrade and cosmetically alter weapons like the talwar and chakram. Craft gear with unique perks that support your chosen playstyle and tactical approach."
  }
];

const combatIcons = {
  strikes: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 4l10 16" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 4L7 20" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20" />
    </svg>
  ),
  defense: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  abilities: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm-7 4c0-3.86 3.14-7 7-7s7 3.14 7 7-3.14 7-7 7-7-3.14-7-7z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2m0 16v2m-8-9H2m20 0h-2m-2.93-5.07l-1.41-1.41m-9.19 9.19l-1.41-1.41M20.49 4.51l-1.41 1.41M4.93 19.07l-1.41 1.41" />
    </svg>
  ),
  mythic: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
       <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m-3.75 3.75H6m12 0h-2.25m-3.75 3.75V15m6-3.75v-2.25" />
    </svg>
  )
};

export const COMBAT_DATA: CombatFeature[] = [
  {
    icon: combatIcons.strikes,
    title: "Fluid Strikes & Finishers",
    description: "A rhythmic system of light and heavy attacks. Chain combos to break enemy guards and perform cinematic finishers. Stealth takedowns remain key to initiate or avoid open conflict."
  },
  {
    icon: combatIcons.defense,
    title: "Strategic Defense",
    description: "Master the art of defense with precise parries that open enemies to counter-attacks, and agile dodges to evade unblockable strikes. A well-timed defense is as deadly as an attack."
  },
  {
    icon: combatIcons.abilities,
    title: "Path of the Asura",
    description: "Unleash devastating abilities based on your skill path. The Ghost uses smoke bombs and phantom strikes, the Warrior executes powerful area-of-effect attacks, and the Sage summons mythic illusions."
  },
  {
    icon: combatIcons.mythic,
    title: "Mythic Confrontations",
    description: "Combat evolves against supernatural foes. Demons may require specific mythic abilities to damage, possess unique attack patterns, and alter the battlefield with dark energy."
  }
];
