import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export default function AtmosphericOverlay() {
  const { season, reducedMotion } = useTheme();

  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 20,
      size: 4 + Math.random() * 12,
      rotation: Math.random() * 360,
    }));
  }, []);

  if (reducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        {season === 'autumn' ? (
          <motion.div
            key="autumn-particles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ 
                  y: -50, 
                  x: `${p.x}vw`, 
                  rotate: p.rotation,
                  opacity: 0 
                }}
                animate={{ 
                  y: '110vh',
                  x: [`${p.x}vw`, `${p.x + (Math.random() * 20 - 10)}vw`, `${p.x}vw`],
                  rotate: p.rotation + 720,
                  opacity: [0, 0.4, 0.4, 0]
                }}
                transition={{ 
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute text-amber/20"
                style={{ fontSize: p.size }}
              >
                🍂
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="winter-particles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ 
                  y: -50, 
                  x: `${p.x}vw`, 
                  opacity: 0 
                }}
                animate={{ 
                  y: '110vh',
                  x: [`${p.x}vw`, `${p.x + (Math.random() * 5 - 2.5)}vw`],
                  opacity: [0, 0.6, 0.6, 0]
                }}
                transition={{ 
                  duration: p.duration * 0.8,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute text-parchment/30"
                style={{ fontSize: p.size * 0.8 }}
              >
                ❄
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Background vignette/atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/20 to-bg pointer-events-none"></div>
    </div>
  );
}
