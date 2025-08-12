import React, { useRef, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

interface CobwebProps {
  size?: number;
  opacity?: number;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  interactive?: boolean;
}

export const Cobweb: React.FC<CobwebProps> = ({ 
  size = 200, 
  opacity = 0.3, 
  position = 'top-right',
  interactive = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set cobweb style with dynamic opacity based on hover
    const currentOpacity = isHovered ? opacity * 2 : opacity;
    ctx.strokeStyle = `rgba(0, 229, 255, ${currentOpacity})`;
    ctx.lineWidth = isHovered ? 2.5 : 1.5;
    ctx.lineCap = 'round';

    const centerX = position.includes('right') ? size - 10 : 10;
    const centerY = position.includes('bottom') ? size - 10 : 10;

    // Draw cobweb radial lines
    const numRadialLines = 8;
    const maxRadius = size * 0.8;

    for (let i = 0; i < numRadialLines; i++) {
      const angle = (i * Math.PI * 2) / numRadialLines;
      const endX = centerX + Math.cos(angle) * maxRadius;
      const endY = centerY + Math.sin(angle) * maxRadius;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }

    // Draw concentric web circles
    const numCircles = 6;
    for (let i = 1; i <= numCircles; i++) {
      const radius = (maxRadius / numCircles) * i;
      
      ctx.beginPath();
      
      // Create irregular web pattern
      for (let j = 0; j <= numRadialLines; j++) {
        const angle = (j * Math.PI * 2) / numRadialLines;
        const variance = 0.8 + Math.random() * 0.4; // Add irregularity
        const x = centerX + Math.cos(angle) * radius * variance;
        const y = centerY + Math.sin(angle) * radius * variance;
        
        if (j === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      
      ctx.stroke();
    }

    // Add some dewdrops/highlights
    ctx.fillStyle = `rgba(0, 229, 255, ${currentOpacity * 2})`;
    const numDrops = isHovered ? 8 : 5;
    for (let i = 0; i < numDrops; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * maxRadius * 0.7;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      ctx.beginPath();
      ctx.arc(x, y, isHovered ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [size, opacity, position, isHovered]);

  const getPositionStyles = () => {
    switch (position) {
      case 'top-left':
        return { top: 0, left: 0 };
      case 'top-right':
        return { top: 0, right: 0 };
      case 'bottom-left':
        return { bottom: 0, left: 0 };
      case 'bottom-right':
        return { bottom: 0, right: 0 };
      default:
        return { top: 0, right: 0 };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: 1, 
        scale: isHovered ? 1.1 : 1,
        rotate: isHovered ? [0, 1, -1, 0] : 0
      }}
      transition={{ duration: 2, ease: "easeOut" }}
      onMouseEnter={() => interactive && setIsHovered(true)}
      onMouseLeave={() => interactive && setIsHovered(false)}
      style={{
        position: 'fixed',
        ...getPositionStyles(),
        pointerEvents: interactive ? 'auto' : 'none',
        zIndex: 1,
        cursor: interactive ? 'pointer' : 'default',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          filter: isHovered 
            ? 'drop-shadow(0 0 20px rgba(0, 229, 255, 0.6)) drop-shadow(0 0 40px rgba(255, 61, 113, 0.3))'
            : 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.3))',
          transition: 'filter 0.3s ease',
        }}
      />
    </motion.div>
  );
};

export const AnimatedSpider: React.FC<{ cobwebSize?: number; position?: string }> = ({ 
  cobwebSize = 200, 
  position = 'top-right' 
}) => {
  const [isVisible, setIsVisible] = useState(true);

  // Spider appears and disappears randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(prev => !prev);
    }, Math.random() * 15000 + 10000); // Random between 10-25 seconds

    return () => clearInterval(interval);
  }, []);

  const getSpiderPosition = () => {
    switch (position) {
      case 'top-left':
        return { top: 30, left: 30 };
      case 'top-right':
        return { top: 30, right: 30 };
      case 'bottom-left':
        return { bottom: 30, left: 30 };
      case 'bottom-right':
        return { bottom: 30, right: 30 };
      default:
        return { top: 30, right: 30 };
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, rotate: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 1.2, 1], 
            rotate: [0, 10, -10, 5, 0],
            y: [0, -8, 0, -5, 0, -3, 0],
            x: [0, 2, -2, 1, 0],
            opacity: 1
          }}
          exit={{ 
            scale: 0, 
            opacity: 0,
            rotate: 360,
            transition: { duration: 1 }
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            repeatDelay: 6,
            ease: "easeInOut"
          }}
          style={{
            position: 'fixed',
            ...getSpiderPosition(),
            pointerEvents: 'none',
            zIndex: 3,
          }}
        >
          <Box
            sx={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #ff3d71, #c60055)',
              boxShadow: '0 0 12px rgba(255, 61, 113, 0.8)',
              position: 'relative',
              cursor: 'none',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -3,
                left: -3,
                right: -3,
                bottom: -3,
                borderRadius: '50%',
                background: 'rgba(255, 61, 113, 0.4)',
                animation: 'pulse 1.5s ease-in-out infinite',
              },
              // Enhanced spider legs
              '&::after': {
                content: '""',
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 28,
                height: 28,
                background: `
                  radial-gradient(2px 6px ellipse at 6px 14px, rgba(0, 229, 255, 0.9) 0%, transparent 50%),
                  radial-gradient(2px 6px ellipse at 22px 14px, rgba(0, 229, 255, 0.9) 0%, transparent 50%),
                  radial-gradient(2px 6px ellipse at 6px 10px, rgba(0, 229, 255, 0.9) 0%, transparent 50%),
                  radial-gradient(2px 6px ellipse at 22px 10px, rgba(0, 229, 255, 0.9) 0%, transparent 50%),
                  radial-gradient(2px 6px ellipse at 6px 18px, rgba(0, 229, 255, 0.9) 0%, transparent 50%),
                  radial-gradient(2px 6px ellipse at 22px 18px, rgba(0, 229, 255, 0.9) 0%, transparent 50%),
                  radial-gradient(2px 6px ellipse at 10px 6px, rgba(0, 229, 255, 0.9) 0%, transparent 50%),
                  radial-gradient(2px 6px ellipse at 18px 6px, rgba(0, 229, 255, 0.9) 0%, transparent 50%)
                `,
              }
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const CobwebCorners: React.FC = () => {
  return (
    <>
      <Cobweb position="top-left" size={180} opacity={0.25} interactive={true} />
      <Cobweb position="top-right" size={220} opacity={0.3} interactive={true} />
      <Cobweb position="bottom-left" size={160} opacity={0.2} interactive={true} />
      <Cobweb position="bottom-right" size={190} opacity={0.28} interactive={true} />
      <AnimatedSpider position="top-right" />
      <AnimatedSpider position="bottom-left" />
      <AnimatedSpider position="top-left" />
    </>
  );
};
