import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { StoryScene } from '../types';

interface VisualSceneStageProps {
  scenes: StoryScene[];
  chapterTitle: string;
}

export const SceneIllustration: React.FC<{ theme: StoryScene['visualTheme']; sceneIndex: number }> = ({
  theme,
  sceneIndex
}) => {
  // Custom animated SVG vector artwork tailored per literary scene, strictly in violet/lavender/purple/cyan/white
  return (
    <svg
      viewBox="0 0 640 280"
      className="w-full h-56 sm:h-64 rounded-xl bg-gradient-to-br from-[#F3EEFF] via-[#FAF8FF] to-[#E6FBFF] dark:from-[#1B1330] dark:via-[#140E24] dark:to-[#0F2430] border border-violet-200/70 dark:border-violet-800/40"
      role="img"
      aria-label={`Animated literary scene ${sceneIndex + 1}`}
    >
      <defs>
        <linearGradient id="evVioletGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="evSoftGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Ambient geometric horizon */}
      <circle cx="520" cy="64" r="46" fill="url(#evSoftGlow)" />
      <circle cx="110" cy="210" r="70" fill="url(#evSoftGlow)" />

      {/* Theme-specific animated SVG story stage */}
      {(theme === 'storm-letter' || theme === 'snow-hemlock') && (
        <g>
          <path d="M0 230 Q180 185 350 220 T640 210 L640 280 L0 280 Z" fill="#DDD6FE" opacity="0.55" />
          <motion.g
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {[120, 195, 270, 340, 420, 490].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={70 + (i % 3) * 28}
                r={theme === 'storm-letter' ? 5 : 3.5}
                fill="#06B6D4"
                opacity="0.7"
              />
            ))}
          </motion.g>
          <rect x="250" y="135" width="140" height="86" rx="10" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
          <path d="M250 138 L320 184 L390 138" fill="none" stroke="#06B6D4" strokeWidth="2.5" />
          <text x="320" y="206" textAnchor="middle" fill="#6D28D9" fontSize="13" fontWeight="600">
            {theme === 'storm-letter' ? 'TO GOD' : 'DUST OF SNOW'}
          </text>
        </g>
      )}

      {(theme === 'ocean-flight' || theme === 'night-plane') && (
        <g>
          <path d="M0 220 Q160 198 320 222 T640 216 L640 280 L0 280 Z" fill="#A5F3FC" opacity="0.45" />
          <motion.g
            animate={{ x: [0, 26, 0], y: [0, -10, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {theme === 'ocean-flight' ? (
              <path
                d="M255 130 Q295 100 320 124 Q345 100 385 130 Q345 122 320 136 Q295 122 255 130 Z"
                fill="#7C3AED"
              />
            ) : (
              <g>
                <polygon points="270,132 375,112 342,140 365,152 320,145" fill="#6D28D9" />
                <polygon points="230,152 320,136 290,158" fill="#06B6D4" opacity="0.85" />
              </g>
            )}
          </motion.g>
          <path d="M40 78 Q120 48 190 78 Q245 55 290 80" fill="none" stroke="#8B5CF6" strokeWidth="2" opacity="0.5" />
        </g>
      )}

      {(theme === 'freedom-sunrise' || theme === 'lotus-sermon' || theme === 'moving-trees') && (
        <g>
          <motion.circle
            cx="320"
            cy="155"
            r="52"
            fill="url(#evVioletGrad)"
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M0 218 Q180 185 320 215 T640 205 L640 280 L0 280 Z" fill="#C4B5FD" opacity="0.55" />
          <path d="M210 220 C225 170 250 160 270 215" fill="none" stroke="#0891B2" strokeWidth="3" />
          <path d="M370 215 C390 160 415 170 430 220" fill="none" stroke="#7C3AED" strokeWidth="3" />
        </g>
      )}

      {(theme === 'diary-attic' || theme === 'mars-library' || theme === 'science-lab') && (
        <g>
          <rect x="200" y="75" width="240" height="145" rx="12" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
          <line x1="320" y1="75" x2="320" y2="220" stroke="#DDD6FE" strokeWidth="2" />
          <motion.g
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <line x1="222" y1="108" x2="298" y2="108" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
            <line x1="222" y1="128" x2="292" y2="128" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
            <line x1="342" y1="108" x2="416" y2="108" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
            <line x1="342" y1="128" x2="404" y2="128" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
          <circle cx="380" cy="176" r="18" fill="#E0F2FE" stroke="#06B6D4" strokeWidth="2" />
        </g>
      )}

      {(theme === 'bakery-coast' || theme === 'mist-forest' || theme === 'tea-valley' || theme === 'village-bus') && (
        <g>
          <path d="M0 190 Q140 120 310 185 T640 165 L640 280 L0 280 Z" fill="#C4B5FD" opacity="0.45" />
          <path d="M0 222 Q200 188 420 218 T640 210 L640 280 L0 280 Z" fill="#67E8F9" opacity="0.45" />
          <motion.rect
            x="240"
            y="148"
            width="160"
            height="62"
            rx="14"
            fill="#7C3AED"
            animate={{ x: [230, 260, 230] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="275" cy="212" r="11" fill="#06B6D4" />
          <circle cx="365" cy="212" r="11" fill="#06B6D4" />
        </g>
      )}

      {(theme === 'otter-water' || theme === 'harbour-ball' || theme === 'city-fog') && (
        <g>
          <motion.path
            d="M0 198 Q160 175 320 198 T640 198 L640 280 L0 280 Z"
            fill="#67E8F9"
            opacity="0.45"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.circle
            cx="320"
            cy="145"
            r="24"
            fill="url(#evVioletGrad)"
            animate={{ y: [0, 18, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M120 120 Q220 96 340 116 T540 104" fill="none" stroke="#A78BFA" strokeWidth="6" opacity="0.4" strokeLinecap="round" />
        </g>
      )}

      {(theme === 'parlor-proposal' ||
        theme === 'fire-ice' ||
        theme === 'zoo-tiger' ||
        theme === 'jungle-beasts' ||
        theme === 'window-daydream' ||
        theme === 'dragon-pirate' ||
        theme === 'golden-hair' ||
        theme === 'clinic-dog' ||
        theme === 'train-station' ||
        theme === 'hotel-balcony' ||
        theme === 'safe-manor' ||
        theme === 'invisible-steps' ||
        theme === 'ballroom-necklace' ||
        theme === 'school-bholi') && (
        <g>
          <motion.rect
            x="175"
            y="68"
            width="290"
            height="152"
            rx="16"
            fill="#FFFFFF"
            stroke="#7C3AED"
            strokeWidth="2.5"
            animate={{ y: [68, 63, 68] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="245" cy="144" r="32" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="395" cy="144" r="32" fill="#CFFAFE" stroke="#06B6D4" strokeWidth="2" />
          <motion.path
            d="M277 144 L363 144"
            stroke="url(#evVioletGrad)"
            strokeWidth="4"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />
          <text x="320" y="198" textAnchor="middle" fill="#6D28D9" fontSize="12" fontWeight="600">
            SCENE {sceneIndex + 1}
          </text>
        </g>
      )}
    </svg>
  );
};

export const VisualSceneStage: React.FC<VisualSceneStageProps> = ({ scenes, chapterTitle }) => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [chapterTitle]);

  useEffect(() => {
    if (!playing || scenes.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % scenes.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [playing, scenes.length]);

  const current = scenes[index] || scenes[0];
  if (!current) return null;

  return (
    <div className="rounded-2xl p-5 sm:p-6 bg-white dark:bg-[#151022] border border-violet-200/70 dark:border-violet-800/40">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <p className="text-xs font-medium text-violet-600 dark:text-cyan-400">
            Cinematic Story Mode · Scene {index + 1} of {scenes.length} · Mood: {current.mood}
          </p>
          <h4 className="font-display text-lg font-semibold text-violet-950 dark:text-violet-50 mt-0.5">
            {current.title}
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + scenes.length) % scenes.length)}
            className="p-2 rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 hover:bg-violet-50 dark:hover:bg-violet-900/40"
            aria-label="Previous scene"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-violet-700 text-white hover:bg-violet-600 transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Auto Play'}
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % scenes.length)}
            className="p-2 rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 hover:bg-violet-50 dark:hover:bg-violet-900/40"
            aria-label="Next scene"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setPlaying(false);
            }}
            className="p-2 rounded-lg border border-violet-200 dark:border-violet-800 text-violet-800 dark:text-violet-200 hover:bg-violet-50 dark:hover:bg-violet-900/40"
            aria-label="Restart scene"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <SceneIllustration theme={current.visualTheme} sceneIndex={index} />
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-violet-950/85 dark:text-violet-100/90">
            {current.caption}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Progress dots */}
      <div className="flex items-center gap-2 mt-4">
        {scenes.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setIndex(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === index
                ? 'w-8 bg-gradient-to-r from-violet-600 to-cyan-500'
                : 'w-3 bg-violet-200 dark:bg-violet-800'
            }`}
            aria-label={`Jump to scene ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
