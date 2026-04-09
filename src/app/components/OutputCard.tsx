import { motion } from 'motion/react';
import { Copy, Share2, RefreshCw, Download } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

interface OutputCardProps {
  output: string;
  mode: 'roast' | 'compliment' | 'savage';
  onRegenerate: () => void;
}

export function OutputCard({ output, mode, onRegenerate }: OutputCardProps) {
  const gradients = {
    roast: 'from-orange-500/20 to-red-500/20 border-orange-500/50',
    compliment: 'from-pink-500/20 to-purple-500/20 border-pink-500/50',
    savage: 'from-red-600/20 to-purple-600/20 border-red-600/50',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    toast.success('Copied to clipboard!');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          text: output,
          title: `AI ${mode.charAt(0).toUpperCase() + mode.slice(1)}`,
        });
      } catch (err) {
        // User cancelled share
      }
    } else {
      handleCopy();
    }
  };

  const handleDownload = () => {
    // Create a canvas to generate image
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, 800, 600);
      if (mode === 'roast') {
        gradient.addColorStop(0, '#f97316');
        gradient.addColorStop(1, '#ef4444');
      } else if (mode === 'compliment') {
        gradient.addColorStop(0, '#ec4899');
        gradient.addColorStop(1, '#a855f7');
      } else {
        gradient.addColorStop(0, '#dc2626');
        gradient.addColorStop(1, '#9333ea');
      }
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 800, 600);
      
      // Text
      ctx.fillStyle = 'white';
      ctx.font = 'bold 36px Arial';
      ctx.textAlign = 'center';
      
      // Word wrap
      const words = output.split(' ');
      let line = '';
      let y = 250;
      const maxWidth = 700;
      
      for (const word of words) {
        const testLine = line + word + ' ';
        const metrics = ctx.measureText(testLine);
        
        if (metrics.width > maxWidth && line !== '') {
          ctx.fillText(line, 400, y);
          line = word + ' ';
          y += 50;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, 400, y);
      
      // Download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `ai-${mode}.png`;
          a.click();
          URL.revokeObjectURL(url);
          toast.success('Image downloaded!');
        }
      });
    }
  };

  const celebrate = () => {
    if (mode === 'compliment') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, type: 'spring' }}
      onAnimationComplete={celebrate}
      className={`
        relative bg-gradient-to-br ${gradients[mode]}
        backdrop-blur-lg rounded-2xl p-8 border-2
        shadow-2xl overflow-hidden
      `}
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white mb-6 leading-relaxed"
        >
          {output}
        </motion.p>

        <div className="flex gap-3 flex-wrap justify-center mt-6">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 
                     rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-all
                     text-gray-700 dark:text-gray-200 hover:scale-105"
          >
            <Copy className="w-4 h-4" />
            Copy
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 
                     rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-all
                     text-gray-700 dark:text-gray-200 hover:scale-105"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 
                     rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-all
                     text-gray-700 dark:text-gray-200 hover:scale-105"
          >
            <Download className="w-4 h-4" />
            Download
          </button>

          <button
            onClick={onRegenerate}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 
                     rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-all
                     text-gray-700 dark:text-gray-200 hover:scale-105"
          >
            <RefreshCw className="w-4 h-4" />
            Regenerate
          </button>
        </div>
      </div>
    </motion.div>
  );
}
