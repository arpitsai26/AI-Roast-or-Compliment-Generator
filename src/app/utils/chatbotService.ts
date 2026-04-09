// AI Chatbot service - generates suggestions and ideas

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

// Analyze user input and provide relevant suggestions
function analyzeUserIntent(message: string): string {
  const lowerMsg = message.toLowerCase();
  
  // Caption suggestions
  if (lowerMsg.includes('caption') || lowerMsg.includes('post') || lowerMsg.includes('instagram') || lowerMsg.includes('social')) {
    return 'caption';
  }
  
  // Roast/compliment ideas
  if (lowerMsg.includes('roast') || lowerMsg.includes('compliment') || lowerMsg.includes('savage')) {
    return 'roast-ideas';
  }
  
  // Creative content ideas
  if (lowerMsg.includes('idea') || lowerMsg.includes('suggest') || lowerMsg.includes('help') || lowerMsg.includes('what')) {
    return 'ideas';
  }
  
  // General help
  return 'general';
}

// Caption suggestions based on context
const captionTemplates = {
  motivation: [
    "💪 Rise and grind! Today's the day you make it happen ✨",
    "🌟 You're not just dreaming it, you're becoming it 🚀",
    "🔥 Main character energy activated! Time to shine ⭐",
    "✨ Plot twist: You're the inspiration 💫",
  ],
  funny: [
    "😂 When life gives you lemons, screenshot this moment 📸",
    "🤪 Professional over-thinker at your service 🧠",
    "😎 Not lazy, just in energy-saving mode 🔋",
    "🎭 My vibe? Chaotic but make it aesthetic ✨",
  ],
  selfie: [
    "📸 Felt cute, might roast myself later 😅",
    "✨ Serving looks and good vibes only 💫",
    "😎 Just me being me – take it or screenshot it 📱",
    "💕 Self-love isn't selfish, it's essential ⭐",
  ],
  food: [
    "🍕 Good food = Good mood 😋",
    "🍰 Life is short, eat the dessert first 🎂",
    "☕ But first, coffee... and this masterpiece 📸",
    "🍔 Food tastes better when you share the pic first 📱",
  ],
  travel: [
    "✈️ Wander often, wonder always 🌍",
    "🗺️ Collecting moments, not things 📸",
    "🌅 Adventure awaits, and I'm ready! 🎒",
    "🏖️ Paradise found! Living my best life 🌴",
  ],
};

// Creative ideas and suggestions
const ideaSuggestions = [
  {
    title: "🎯 Roast Ideas",
    ideas: [
      "Try roasting your morning routine – 'I'm not a morning person, I'm not an afternoon person... I'm barely a person'",
      "Roast your procrastination habits for hilarious results",
      "Submit your 'professional title' and see the AI's take on it",
      "Describe your personality in 3 words and get roasted",
    ]
  },
  {
    title: "💝 Compliment Ideas",
    ideas: [
      "Get compliments on your hobbies or passions",
      "Share your achievements and receive positive reinforcement",
      "Describe your friend and generate a sweet compliment for them",
      "Enter your profession and get career-boosting affirmations",
    ]
  },
  {
    title: "📱 Social Media Captions",
    ideas: [
      "Generate witty captions for your latest selfie",
      "Get funny food post captions that'll get likes",
      "Create motivational workout captions",
      "Travel photo caption ideas with emojis",
    ]
  },
  {
    title: "🎨 Creative Uses",
    ideas: [
      "Generate icebreaker lines for dating apps",
      "Create funny bio descriptions",
      "Get roasted as your favorite fictional character",
      "Generate compliments for your team members",
    ]
  },
];

// Generate chatbot responses
export async function generateChatResponse(
  message: string,
  history: ChatMessage[]
): Promise<string> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
  
  const intent = analyzeUserIntent(message);
  const lowerMsg = message.toLowerCase();
  
  // Greetings
  if (lowerMsg.match(/^(hi|hello|hey|sup|yo)/)) {
    return "👋 Hey there! I'm your AI assistant! 🤖✨\n\nI can help you with:\n\n📝 Caption suggestions for social media\n💡 Creative ideas for roasts & compliments\n🎯 Tips on how to use this app\n🎨 Inspiration for your content\n\nWhat would you like help with today? 😊";
  }
  
  // Help/How to use
  if (lowerMsg.includes('how') || lowerMsg.includes('use') || lowerMsg.includes('work')) {
    return "🎮 Here's how to use the AI Roast Generator:\n\n1️⃣ Type or paste text in the input box\n2️⃣ Choose your mode (Roast 🔥, Compliment ❤️, or Savage ⚡)\n3️⃣ Adjust the intensity slider if you want\n4️⃣ Click 'Generate Response' and watch the magic! ✨\n\n💡 Pro tip: Try Ctrl+Enter for quick generation!\n\nNeed caption ideas or creative suggestions? Just ask me! 😊";
  }
  
  // Caption suggestions
  if (intent === 'caption') {
    let category = 'funny';
    
    if (lowerMsg.includes('motiv') || lowerMsg.includes('inspir') || lowerMsg.includes('workout') || lowerMsg.includes('gym')) {
      category = 'motivation';
    } else if (lowerMsg.includes('selfie') || lowerMsg.includes('photo') || lowerMsg.includes('pic')) {
      category = 'selfie';
    } else if (lowerMsg.includes('food') || lowerMsg.includes('eat') || lowerMsg.includes('meal')) {
      category = 'food';
    } else if (lowerMsg.includes('travel') || lowerMsg.includes('trip') || lowerMsg.includes('vacation')) {
      category = 'travel';
    }
    
    const templates = captionTemplates[category as keyof typeof captionTemplates] || captionTemplates.funny;
    const suggestions = templates.slice(0, 3);
    
    return `📸 Here are some ${category} caption ideas for you:\n\n${suggestions.map((cap, i) => `${i + 1}. ${cap}`).join('\n\n')}\n\n✨ Want more? Just ask! Try: "Give me funny captions" or "Motivational caption ideas" 🚀`;
  }
  
  // Roast/Compliment ideas
  if (intent === 'roast-ideas') {
    return "🔥 Here are some creative ways to use the generator:\n\n" +
      "💡 Roast Ideas:\n" +
      "• Your Netflix binge habits\n" +
      "• Your 'I'll start Monday' energy\n" +
      "• Your online shopping addiction\n" +
      "• Your overthinking superpowers\n\n" +
      "💝 Compliment Ideas:\n" +
      "• Your hustle and ambition\n" +
      "• Your creativity and passion\n" +
      "• Your friendship qualities\n" +
      "• Your unique talents\n\n" +
      "Try entering something like: 'I'm a developer who codes at 3am' 😄";
  }
  
  // General ideas
  if (intent === 'ideas') {
    const randomIdea = ideaSuggestions[Math.floor(Math.random() * ideaSuggestions.length)];
    
    return `${randomIdea.title}\n\n${randomIdea.ideas.map((idea, i) => `${i + 1}. ${idea}`).join('\n\n')}\n\n🎯 Pick one and give it a try! Or ask me for more specific ideas! 💡`;
  }
  
  // Thank you
  if (lowerMsg.match(/thank|thanks|thx/)) {
    return "😊 You're welcome! Happy to help! ✨\n\nNeed anything else? I'm here to make your roasting experience awesome! 🔥";
  }
  
  // Specific caption requests
  if (lowerMsg.includes('funny')) {
    const suggestions = captionTemplates.funny.slice(0, 3);
    return `😂 Here are some funny captions:\n\n${suggestions.map((cap, i) => `${i + 1}. ${cap}`).join('\n\n')}\n\nFeel free to mix and match! 🎭`;
  }
  
  if (lowerMsg.includes('motiv')) {
    const suggestions = captionTemplates.motivation.slice(0, 3);
    return `💪 Here are some motivational captions:\n\n${suggestions.map((cap, i) => `${i + 1}. ${cap}`).join('\n\n')}\n\nYou got this! 🚀`;
  }
  
  // Default helpful response
  return "🤖 I'm here to help! I can assist you with:\n\n" +
    "📝 Social media caption ideas\n" +
    "💡 Creative suggestions for roasts & compliments\n" +
    "🎯 Tips on using the app effectively\n" +
    "✨ Inspiration for your content\n\n" +
    "Try asking:\n" +
    "• 'Give me caption ideas'\n" +
    "• 'How do I use this?'\n" +
    "• 'Give me roast ideas'\n" +
    "• 'Suggest something creative'\n\n" +
    "What would you like to explore? 😊";
}

// Get quick suggestion prompts
export function getQuickPrompts(): string[] {
  return [
    "💡 Give me caption ideas",
    "🔥 How do I get better roasts?",
    "✨ Suggest creative ideas",
    "❓ How does this work?",
    "📸 Funny selfie captions",
    "💪 Motivational quotes",
  ];
}
