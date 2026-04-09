import { motion } from 'motion/react';
import { Brain, Sparkles } from 'lucide-react';

export function LoadingAnimation() {
  const messages = [
    { text: "Analyzing your vibe...", emoji: "🔍" },
    { text: "Consulting the AI gods...", emoji: "🤖" },
    { text: "Crafting the perfect response...", emoji: "✍️" },
    { text: "Brewing some digital tea...", emoji: "🍵" },
    { text: "Channeling creativity...", emoji: "🎨" },
    { text: "Loading savage mode...", emoji: "💥" },
    { text: "Calculating roast levels...", emoji: "🌡️" },
  ];

  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <Brain className="w-16 h-16 text-purple-500" />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="absolute -top-2 -right-2"
        >
          <Sparkles className="w-6 h-6 text-yellow-400" />
        </motion.div>
      </motion.div>

      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-gray-600 dark:text-gray-400 text-lg flex items-center gap-2"
      >
        <span className="text-2xl">{randomMessage.emoji}</span>
        {randomMessage.text}
      </motion.p>

      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
          />
        ))}
      </div>
    </div>
  );
}