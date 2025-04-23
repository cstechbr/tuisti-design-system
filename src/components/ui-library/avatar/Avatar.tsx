
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils';

export interface AvatarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  fallback?: string | React.ReactNode;
  status?: 'online' | 'offline' | 'busy' | 'away';
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ 
    className, 
    src, 
    alt = 'Avatar', 
    size = 'md', 
    shape = 'circle',
    fallback,
    status,
    ...props 
  }, ref) => {
    const [hasError, setHasError] = React.useState(false);

    const sizes = {
      xs: 'h-6 w-6 text-xs',
      sm: 'h-8 w-8 text-sm',
      md: 'h-10 w-10 text-base',
      lg: 'h-12 w-12 text-lg',
      xl: 'h-16 w-16 text-xl',
    };

    const shapes = {
      circle: 'rounded-full',
      square: 'rounded-md',
    };

    const statusColors = {
      online: 'bg-green-500',
      offline: 'bg-gray-400',
      busy: 'bg-red-500',
      away: 'bg-yellow-500',
    };

    const statusSizes = {
      xs: 'w-1.5 h-1.5',
      sm: 'w-2 h-2',
      md: 'w-2.5 h-2.5',
      lg: 'w-3 h-3',
      xl: 'w-3.5 h-3.5',
    };

    const getInitials = (name: string) => {
      if (!name) return '';
      const parts = name.split(' ');
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    };

    const renderFallback = () => {
      if (fallback && typeof fallback === 'string') {
        return getInitials(fallback);
      }
      if (fallback) {
        return fallback;
      }
      return alt ? getInitials(alt) : '?';
    };

    const motionProps = {
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { duration: 0.2 }
    };

    return (
      <motion.div
        ref={ref}
        className={cn('relative inline-flex shrink-0 overflow-hidden', className)}
        {...motionProps}
        {...props}
      >
        <div
          className={cn(
            'inline-flex items-center justify-center bg-secondary',
            sizes[size],
            shapes[shape]
          )}
        >
          {src && !hasError ? (
            <img
              src={src}
              alt={alt}
              className={cn('h-full w-full object-cover', shapes[shape])}
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-medium text-muted-foreground">
              {renderFallback()}
            </div>
          )}
        </div>

        {status && (
          <span 
            className={cn(
              'absolute bottom-0 right-0 block rounded-full border-2 border-background',
              statusColors[status],
              statusSizes[size]
            )}
          />
        )}
      </motion.div>
    );
  }
);

Avatar.displayName = 'Avatar';

export { Avatar };
