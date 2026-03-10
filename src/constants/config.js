export const TOAST_CONFIG = {
  success: {
    duration: 3000,
    style: {
      background: '#10b981',
      color: 'white',
    },
  },
  error: {
    duration: 4000,
    style: {
      background: '#ef4444',
      color: 'white',
    },
  },
};

export const ANIMATION_VARIANTS = {
  fadeIn: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
};

export const TRANSITION_CONFIG = {
  duration: 0.3,
  ease: 'easeOut',
};