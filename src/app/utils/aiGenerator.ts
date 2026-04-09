// Mock AI Generator - In production, this would call OpenAI API or similar
// This demonstrates the logic without requiring actual API keys

interface GenerateOptions {
  input: string;
  mode: 'roast' | 'compliment' | 'savage';
  intensity: number; // 1-10
}

const roastTemplates = [
  (input: string) => `${input}? More like a work in progress that forgot to progress! 🎨😅`,
  (input: string) => `I've seen more personality in a loading screen than in "${input}" 💀🖥️`,
  (input: string) => `"${input}" – when you order ambition from Wish.com 🛒💸`,
  (input: string) => `${input}? That's not a vibe, that's a cry for help 😅📢`,
  (input: string) => `Calling yourself "${input}" is like naming your Wi-Fi "Fast Internet" – pure fiction 📡🤥`,
  (input: string) => `${input}? I've met NPCs with more character development 🎮👾`,
  (input: string) => `"${input}" sounds like a rejected startup name from 2012 📉💼`,
  (input: string) => `You're not ${input}, you're ${input}'s trial version that expired 🔒⏰`,
  (input: string) => `${input}? More like a rough draft that should've stayed in the drafts 📝🗑️`,
  (input: string) => `If ${input} was a movie, it would go straight to DVD... in 2001 📀🎬`,
  (input: string) => `${input}? Even your autocorrect is embarrassed by that 😬⌨️`,
  (input: string) => `"${input}" has the same energy as "New Folder (2)" 📁😴`,
];

const complimentTemplates = [
  (input: string) => `${input}? Now that's what I call main character energy! ✨🌟`,
  (input: string) => `"${input}" – absolute legend status! The world needs more of this energy 🌟👑`,
  (input: string) => `${input} is the kind of vibe that makes Monday feel like Friday! 🎉💫`,
  (input: string) => `Wow, ${input}! You're out here writing your own success story 📖✨🏆`,
  (input: string) => `${input} – proof that excellence isn't luck, it's a lifestyle 💎🎯`,
  (input: string) => `"${input}" is giving winner, champion, and icon all at once! 🏆👑✨`,
  (input: string) => `${input}? You're not just raising the bar, you ARE the bar! 🚀⭐`,
  (input: string) => `If ${input} was a flavor, it would be absolutely chef's kiss! 👨‍🍳💋😋`,
  (input: string) => `${input} – the blueprint for how to do it right! 💯📐`,
  (input: string) => `They say perfection doesn't exist, but then ${input} walked in 😍💖`,
  (input: string) => `${input} is the upgrade everyone wishes they could download! 📲⬆️✨`,
  (input: string) => `"${input}" radiates pure excellence and good vibes only! 🌈☀️`,
];

const savageTemplates = [
  (input: string) => `${input}? Bless your heart, you tried... and failed spectacularly 💀🔥😭`,
  (input: string) => `"${input}" – the only thing getting roasted harder than this is your ego 🔥💀☠️`,
  (input: string) => `${input}? Even your autocorrect is embarrassed 😬🔥⌨️`,
  (input: string) => `Congratulations on being ${input}, I guess someone has to be last place 🏴🥉😂`,
  (input: string) => `${input}? That's the energy of someone who peaked in the tutorial level 🎮💀📉`,
  (input: string) => `"${input}" – when mediocrity and delusion have a baby 👶🔥💭`,
  (input: string) => `${input} is what happens when confidence meets incompetence at a party 🎊💀🤦`,
  (input: string) => `You call it ${input}, I call it a cautionary tale 📚🔥⚠️`,
  (input: string) => `${input}? More like a case study in what NOT to do 📉😬📊`,
  (input: string) => `If ${input} was a subject in school, everyone would skip class 🏫💀🚪`,
  (input: string) => `${input}? That's not confidence, that's a comedy show 🎪😂🎭`,
  (input: string) => `"${input}" has the same vibe as expired milk – nobody wants it 🥛💀🤢`,
];

// Content filter - removes potentially harmful patterns
function contentFilter(text: string): string {
  // Remove potentially offensive words while keeping the humor
  const filtered = text
    .replace(/\b(idiot|stupid|dumb|moron)\b/gi, 'interesting')
    .replace(/\bhate\b/gi, 'dislike');
  
  return filtered;
}

// Adjust intensity of response
function adjustIntensity(templates: Array<(input: string) => string>, intensity: number): Array<(input: string) => string> {
  // For lower intensity, use first half of templates (milder)
  // For higher intensity, use all templates
  const threshold = Math.ceil(templates.length * (intensity / 10));
  return templates.slice(0, Math.max(threshold, 3)); // At least 3 options
}

export async function generateResponse(options: GenerateOptions): Promise<string> {
  const { input, mode, intensity } = options;

  // Validate input
  if (!input.trim()) {
    return "I need something to work with here! Try again with some text 😊";
  }

  // Simulate API delay for realism
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

  let templates: Array<(input: string) => string>;

  switch (mode) {
    case 'roast':
      templates = adjustIntensity(roastTemplates, intensity);
      break;
    case 'compliment':
      templates = complimentTemplates;
      break;
    case 'savage':
      templates = adjustIntensity(savageTemplates, Math.min(intensity + 2, 10));
      break;
    default:
      templates = roastTemplates;
  }

  // Select random template
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  let response = randomTemplate(input);

  // Apply content filter
  response = contentFilter(response);

  return response;
}

// Additional feature: Analyze input for personality-based responses
export function analyzePersonality(input: string): string {
  const lowerInput = input.toLowerCase();
  
  if (lowerInput.includes('lazy') || lowerInput.includes('procrastinat')) {
    return 'procrastinator';
  }
  if (lowerInput.includes('gam') || lowerInput.includes('play')) {
    return 'gamer';
  }
  if (lowerInput.includes('code') || lowerInput.includes('program')) {
    return 'developer';
  }
  if (lowerInput.includes('social') || lowerInput.includes('instagram') || lowerInput.includes('tiktok')) {
    return 'social-butterfly';
  }
  if (lowerInput.includes('gym') || lowerInput.includes('fitness') || lowerInput.includes('workout')) {
    return 'fitness-enthusiast';
  }
  
  return 'general';
}