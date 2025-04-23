
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils';

export interface NavbarProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  variant?: 'default' | 'bordered' | 'floating';
  isFixed?: boolean;
  isCentered?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export interface NavbarBrandProps extends React.HTMLAttributes<HTMLDivElement> {}

export interface NavbarContentProps extends React.HTMLAttributes<HTMLDivElement> {
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
}

export interface NavbarItemProps extends React.HTMLAttributes<HTMLLIElement> {
  isActive?: boolean;
}

export interface NavbarMenuToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isOpen: boolean;
}

export interface NavbarMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  isOpen: boolean;
}

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ 
    className, 
    variant = 'default', 
    isFixed = false,
    isCentered = true,
    maxWidth = 'xl',
    children,
    ...props 
  }, ref) => {
    const variants = {
      default: 'bg-background',
      bordered: 'bg-background border-b border-border',
      floating: 'bg-background/80 backdrop-blur-md shadow-sm',
    };

    const maxWidths = {
      sm: 'max-w-screen-sm',
      md: 'max-w-screen-md',
      lg: 'max-w-screen-lg',
      xl: 'max-w-screen-xl',
      '2xl': 'max-w-screen-2xl',
      full: 'max-w-full',
    };

    const motionProps = {
      initial: { y: -10, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration: 0.3 }
    };

    return (
      <motion.nav
        ref={ref}
        className={cn(
          'w-full py-2 z-40',
          variants[variant],
          isFixed && 'fixed top-0 left-0 right-0',
          className
        )}
        {...motionProps}
        {...props}
      >
        <div className={cn(
          'w-full px-4',
          isCentered && 'mx-auto',
          maxWidth !== 'full' && maxWidths[maxWidth]
        )}>
          <div className="flex items-center justify-between h-14">
            {children}
          </div>
        </div>
      </motion.nav>
    );
  }
);

Navbar.displayName = 'Navbar';

export const NavbarBrand = React.forwardRef<HTMLDivElement, NavbarBrandProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center mr-4", className)}
      {...props}
    >
      {children}
    </div>
  )
);

NavbarBrand.displayName = 'NavbarBrand';

export const NavbarContent = React.forwardRef<HTMLDivElement, NavbarContentProps>(
  ({ className, justify = 'between', children, ...props }, ref) => {
    const justifyOptions = {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
      evenly: 'justify-evenly',
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-1 items-center",
          justifyOptions[justify],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

NavbarContent.displayName = 'NavbarContent';

export const NavbarItem = React.forwardRef<HTMLLIElement, NavbarItemProps>(
  ({ className, isActive, children, ...props }, ref) => (
    <li
      ref={ref}
      className={cn(
        "list-none flex",
        className
      )}
      {...props}
    >
      <div className={cn(
        "px-3 py-2 text-sm font-medium transition-colors",
        isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
      )}>
        {children}
      </div>
    </li>
  )
);

NavbarItem.displayName = 'NavbarItem';

export const NavbarMenuToggle = React.forwardRef<HTMLButtonElement, NavbarMenuToggleProps>(
  ({ className, isOpen, onClick, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary md:hidden",
        className
      )}
      onClick={onClick}
      {...props}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("h-6 w-6 transition-transform", isOpen && "transform rotate-90")}
      >
        {isOpen ? (
          <>
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </>
        ) : (
          <>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="6" x2="20" y2="6"></line>
            <line x1="4" y1="18" x2="20" y2="18"></line>
          </>
        )}
      </svg>
    </button>
  )
);

NavbarMenuToggle.displayName = 'NavbarMenuToggle';

export const NavbarMenu = React.forwardRef<HTMLDivElement, NavbarMenuProps>(
  ({ className, isOpen, children, ...props }, ref) => {
    const motionProps = {
      initial: { opacity: 0, height: 0 },
      animate: isOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 },
      transition: { duration: 0.2 }
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "md:hidden absolute left-0 right-0 top-[3.5rem] bg-background border-b border-border pb-4 px-4",
          !isOpen && "hidden",
          className
        )}
        {...motionProps}
        {...props}
      >
        <div className="flex flex-col space-y-1">
          {children}
        </div>
      </motion.div>
    );
  }
);

NavbarMenu.displayName = 'NavbarMenu';
