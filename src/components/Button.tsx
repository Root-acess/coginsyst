import React from 'react';
import { motion, type MotionProps } from 'framer-motion';
import type { ButtonVariant } from '../lib/types';

interface ButtonProps extends MotionProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-signal-blue text-white hover:bg-deep-navy active:bg-deep-navy/90 shadow-sm',
  outline: 'border-2 border-signal-blue text-signal-blue hover:bg-ice-tint active:bg-ice-tint/70',
  ghost: 'text-signal-blue hover:bg-ice-tint active:bg-ice-tint/70',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

// For dark mode, use: dark:bg-signal-blue dark:text-white dark:hover:bg-pulse

export default function Button({
  children,
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileTap={{ scale: 0.97 }}
      className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200
        ${variants[variant]} 
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}