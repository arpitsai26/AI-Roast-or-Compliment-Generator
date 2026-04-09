import { motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';

interface ChatButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

export function ChatButton({ onClick, isOpen }: ChatButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-purple-600 to-pink-600
               hover:from-purple-700 hover:to-pink-700 text-white rounded-full
               shadow-2xl z-40 flex items-center gap-2"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', delay: 0.5 }}
    >
      {isOpen ? (
        <X className="w-6 h-6" />
      ) : (
        <>
          <MessageCircle className="w-6 h-6" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
            }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full 
                     flex items-center justify-center text-xs font-bold"
          >
            💡
          </motion.div>
        </>
      )}
    </motion.button>
  );
}
