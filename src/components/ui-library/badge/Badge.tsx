
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils';

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive';
  size?: 'default' | 'sm' | 'lg';
  removable?: boolean;
  onRemove?: () => void;
  leftIcon?: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ 
    className, 
    variant = 'default', 
    size = 'default', 
    removable = false,
    onRemove,
    leftIcon,
    children,
    ...props 
  }, ref) => {
    const variants = {
      default: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
      outline: 'border border-input bg-background text-foreground',
      destructive: 'bg-destructive text-destructive-foreground',
    };

    const sizes = {
      default: 'h-7 px-3 py-1 text-xs',
      sm: 'h-5 px-2 py-0.5 text-xs',
      lg: 'h-8 px-4 py-1 text-sm',
    };

    const motionProps = {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.9 },
      transition: { duration: 0.2 }
    };

    return (
      <motion.div
        className={cn(
          'inline-flex items-center rounded-full font-medium',
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...motionProps}
        {...props}
      >
        {leftIcon && <span className="mr-1 -ml-0.5">{leftIcon}</span>}
        {children}
        {removable && (
          <span 
            className="ml-1.5 -mr-1 cursor-pointer hover:text-white/70"
            onClick={onRemove}
          >
            ✕
          </span>
        )}
      </motion.div>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
