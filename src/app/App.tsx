import { useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun, Sparkles, Zap } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { ModeSelector } from './components/ModeSelector';
import { LoadingAnimation } from './components/LoadingAnimation';
import { OutputCard } from './components/OutputCard';
import { ChatBot } from './components/ChatBot';
import { ChatButton } from './components/ChatButton';
import { generateResponse } from './utils/aiGenerator';
import { Slider } from './components/ui/slider';
import { Textarea } from './components/ui/textarea';

export default function App() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'roast' | 'compliment' | 'savage'>('roast');
  const [intensity, setIntensity] = useState(5);
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [history, setHistory] = useState<Array<{ input: string; output: string; mode: string }>>([]);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) {
      toast.error('Please enter some text first!');
      return;
    }

    setIsLoading(true);
    setOutput('');

    try {
      const response = await generateResponse({ input, mode, intensity });
      setOutput(response);
      
      // Add to history
      setHistory(prev => [
        { input, output: response, mode },
        ...prev.slice(0, 4) // Keep last 5
      ]);

      // Success toast with mode-specific message
      if (mode === 'roast') {
        toast.success('🔥 Roasted to perfection!');
      } else if (mode === 'compliment') {
        toast.success('❤️ Spreading positivity!');
      } else {
        toast.success('⚡ Savage mode activated!');
      }
    } catch (error) {
      toast.error('Oops! Something went wrong. Try again!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleGenerate();
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const intensityLabels = ['Mild', 'Spicy', 'Savage'];
  const getIntensityLabel = () => {
    if (intensity <= 3) return intensityLabels[0];
    if (intensity <= 6) return intensityLabels[1];
    return intensityLabels[2];
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 
                      dark:from-gray-900 dark:via-purple-900 dark:to-gray-900 
                      transition-colors duration-500">
        <Toaster position="top-center" richColors />

        {/* Header */}
        <header className="p-6 flex justify-between items-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <Sparkles className="w-8 h-8 text-purple-500" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-1 -right-1"
              >
                <Zap className="w-4 h-4 text-yellow-400" />
              </motion.div>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 
                           dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                AI Roast Generator ✨🔥
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get roasted or complimented by AI 🤖💬
              </p>
            </div>
          </motion.div>

          <button
            onClick={toggleDarkMode}
            className="p-3 rounded-full bg-white/50 dark:bg-gray-800/50 
                     hover:bg-white dark:hover:bg-gray-700 transition-all
                     backdrop-blur-lg shadow-lg hover:scale-110"
          >
            {darkMode ? (
              <Sun className="w-6 h-6 text-yellow-400" />
            ) : (
              <Moon className="w-6 h-6 text-purple-600" />
            )}
          </button>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Input Section */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl 
                          rounded-3xl p-8 shadow-2xl border border-white/20">
              <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2">
                <span className="text-2xl">📝</span>
                Enter Your Text
              </label>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type anything... your bio, a funny description, or just your name!"
                className="w-full min-h-32 text-lg resize-none bg-white dark:bg-gray-700 
                         border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4
                         text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400
                         focus:border-purple-500 dark:focus:border-purple-400 transition-colors"
                maxLength={500}
              />
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                {input.length}/500 characters • Press Ctrl+Enter to generate 🚀
              </p>
            </div>

            {/* Mode Selection */}
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl 
                          rounded-3xl p-8 shadow-2xl border border-white/20">
              <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 text-center flex items-center justify-center gap-2">
                <span className="text-2xl">🎭</span>
                Choose Your Mode
              </label>
              <ModeSelector selectedMode={mode} onModeChange={setMode} />
            </div>

            {/* Intensity Slider */}
            {(mode === 'roast' || mode === 'savage') && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl 
                         rounded-3xl p-8 shadow-2xl border border-white/20"
              >
                <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🌡️</span>
                  Roast Intensity: <span className="text-purple-600 dark:text-purple-400">
                    {getIntensityLabel()}
                  </span>
                </label>
                <Slider
                  value={[intensity]}
                  onValueChange={(values) => setIntensity(values[0])}
                  min={1}
                  max={10}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                  <span>😊 Mild</span>
                  <span>🔥 Spicy</span>
                  <span>💀 Savage</span>
                </div>
              </motion.div>
            )}

            {/* Generate Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full py-6 bg-gradient-to-r from-purple-600 to-pink-600 
                       hover:from-purple-700 hover:to-pink-700
                       text-white text-xl font-bold rounded-2xl shadow-2xl
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-300"
            >
              {isLoading ? '⏳ Generating...' : '✨ Generate Response 🚀'}
            </motion.button>

            {/* Loading Animation */}
            {isLoading && <LoadingAnimation />}

            {/* Output */}
            {output && !isLoading && (
              <OutputCard
                output={output}
                mode={mode}
                onRegenerate={handleGenerate}
              />
            )}

            {/* History */}
            {history.length > 0 && !isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl 
                         rounded-3xl p-8 shadow-2xl border border-white/20"
              >
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📜</span>
                  Recent History
                </h3>
                <div className="space-y-3">
                  {history.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl"
                    >
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-2">
                        <span>💬</span>
                        Input: <span className="text-gray-700 dark:text-gray-300">{item.input}</span>
                      </p>
                      <p className="text-gray-800 dark:text-gray-200 font-medium flex items-start gap-2">
                        <span className="text-lg mt-1">
                          {item.mode === 'roast' ? '🔥' : item.mode === 'compliment' ? '❤️' : '⚡'}
                        </span>
                        <span>{item.output}</span>
                      </p>
                      <span className="text-xs text-purple-600 dark:text-purple-400 mt-1 inline-block">
                        {item.mode.toUpperCase()}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="text-center py-8 text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            🚀 Built for fun & learning 💡 • Keep it light, keep it safe 🛡️✨
          </p>
          <p className="text-xs mt-2">
            ⚠️ Note: Responses are AI-generated and meant for entertainment purposes only 🎭🤖
          </p>
        </footer>

        {/* AI Chatbot */}
        <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        <ChatButton onClick={() => setIsChatOpen(!isChatOpen)} isOpen={isChatOpen} />
      </div>
    </div>
  );
}