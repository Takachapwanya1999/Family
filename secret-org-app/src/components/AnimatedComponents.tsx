import React from 'react';
import { motion } from 'framer-motion';
import { Box, Typography, Card, CardContent, useTheme } from '@mui/material';

interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  hover?: boolean;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({ 
  children, 
  delay = 0, 
  direction = 'up',
  hover = true 
}) => {
  const theme = useTheme();
  
  const directionVariants = {
    up: { y: 50, opacity: 0 },
    down: { y: -50, opacity: 0 },
    left: { x: 50, opacity: 0 },
    right: { x: -50, opacity: 0 },
  };

  return (
    <motion.div
      initial={directionVariants[direction]}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={hover ? { 
        scale: 1.02, 
        boxShadow: `0 20px 40px rgba(0, 229, 255, 0.2)`,
        transition: { duration: 0.2 }
      } : undefined}
      style={{
        borderRadius: 16,
        background: 'rgba(26, 26, 46, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(0, 229, 255, 0.1)',
        overflow: 'hidden',
      }}
    >
      {children}
    </motion.div>
  );
};

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
}

export const GlowButton: React.FC<GlowButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'medium' 
}) => {
  const theme = useTheme();
  
  const variants = {
    primary: {
      background: 'linear-gradient(45deg, #00e5ff 30%, #0091ea 90%)',
      color: '#000',
      boxShadow: '0 4px 20px rgba(0, 229, 255, 0.4)',
    },
    secondary: {
      background: 'linear-gradient(45deg, #ff3d71 30%, #c60055 90%)',
      color: '#fff',
      boxShadow: '0 4px 20px rgba(255, 61, 113, 0.4)',
    }
  };

  const sizes = {
    small: { padding: '8px 16px', fontSize: '14px' },
    medium: { padding: '12px 24px', fontSize: '16px' },
    large: { padding: '16px 32px', fontSize: '18px' },
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ 
        scale: 1.05,
        boxShadow: variant === 'primary' 
          ? '0 6px 30px rgba(0, 229, 255, 0.6)'
          : '0 6px 30px rgba(255, 61, 113, 0.6)'
      }}
      whileTap={{ scale: 0.95 }}
      style={{
        ...variants[variant],
        ...sizes[size],
        border: 'none',
        borderRadius: 12,
        fontWeight: 600,
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {children}
    </motion.button>
  );
};

export const FloatingParticles: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: 'absolute',
            width: Math.random() * 4 + 2,
            height: Math.random() * 4 + 2,
            borderRadius: '50%',
            background: `rgba(0, 229, 255, ${Math.random() * 0.5 + 0.2})`,
            filter: 'blur(1px)',
          }}
        />
      ))}
    </Box>
  );
};
