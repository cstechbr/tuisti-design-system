
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils';

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  variant?: 'default' | 'underline' | 'pills';
  orientation?: 'horizontal' | 'vertical';
  children: React.ReactNode;
}

export interface TabListProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
}

export interface TabTriggerProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  value: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export interface TabContentProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  value: string;
}

const TabsContext = React.createContext<{
  value: string;
  onValueChange: (value: string) => void;
  variant: 'default' | 'underline' | 'pills';
  orientation: 'horizontal' | 'vertical';
} | null>(null);

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ 
    className, 
    defaultValue, 
    value, 
    onValueChange, 
    variant = 'default', 
    orientation = 'horizontal',
    children, 
    ...props 
  }, ref) => {
    const [tabValue, setTabValue] = React.useState(value ?? defaultValue ?? '');

    React.useEffect(() => {
      if (value !== undefined) {
        setTabValue(value);
      }
    }, [value]);

    const handleValueChange = React.useCallback((newValue: string) => {
      if (value === undefined) {
        setTabValue(newValue);
      }
      onValueChange?.(newValue);
    }, [onValueChange, value]);

    return (
      <TabsContext.Provider 
        value={{ 
          value: tabValue, 
          onValueChange: handleValueChange,
          variant,
          orientation
        }}
      >
        <div 
          ref={ref} 
          className={cn(
            "flex",
            orientation === 'vertical' ? 'flex-row' : 'flex-col',
            className
          )} 
          {...props}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);

Tabs.displayName = 'Tabs';

export const TabList = React.forwardRef<HTMLDivElement, TabListProps>(
  ({ className, orientation: orientationProp, ...props }, ref) => {
    const context = React.useContext(TabsContext);
    if (!context) {
      throw new Error('TabList must be used within a Tabs component');
    }

    const { variant, orientation = 'horizontal' } = context;
    const actualOrientation = orientationProp ?? orientation;

    const variants = {
      default: "border-b border-border",
      underline: "",
      pills: "gap-2",
    };

    return (
      <div 
        ref={ref} 
        className={cn(
          "flex",
          actualOrientation === 'vertical' ? 'flex-col space-y-1' : 'space-x-2',
          actualOrientation === 'horizontal' && variants[variant],
          actualOrientation === 'horizontal' ? 'w-full' : 'mr-2',
          className
        )} 
        role="tablist"
        {...props} 
      />
    );
  }
);

TabList.displayName = 'TabList';

export const TabTrigger = React.forwardRef<HTMLButtonElement, TabTriggerProps>(
  ({ className, value, disabled, icon, children, ...props }, ref) => {
    const context = React.useContext(TabsContext);
    if (!context) {
      throw new Error('TabTrigger must be used within a Tabs component');
    }

    const { value: selectedValue, onValueChange, variant, orientation } = context;
    const isSelected = selectedValue === value;

    const variants = {
      default: cn(
        "border-b-2 px-3 py-2 -mb-px border-transparent",
        isSelected ? "border-primary text-foreground" : "text-muted-foreground hover:text-foreground hover:border-border"
      ),
      underline: cn(
        "px-3 py-2 border-b-2 border-transparent",
        isSelected ? "border-primary text-foreground" : "text-muted-foreground hover:text-foreground hover:border-border"
      ),
      pills: cn(
        "px-3 py-1.5 rounded-full",
        isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
      ),
    };

    const motionProps = {
      whileTap: { scale: 0.97 }
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          className
        )}
        role="tab"
        aria-selected={isSelected}
        disabled={disabled}
        onClick={() => onValueChange(value)}
        {...motionProps}
        {...props}
      >
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </motion.button>
    );
  }
);

TabTrigger.displayName = 'TabTrigger';

export const TabContent = React.forwardRef<HTMLDivElement, TabContentProps>(
  ({ className, value, children, ...props }, ref) => {
    const context = React.useContext(TabsContext);
    if (!context) {
      throw new Error('TabContent must be used within a Tabs component');
    }

    const { value: selectedValue } = context;
    const isSelected = selectedValue === value;

    if (!isSelected) return null;

    const motionProps = {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 10 },
      transition: { duration: 0.2 }
    };

    return (
      <motion.div
        ref={ref}
        className={cn("pt-4", className)}
        role="tabpanel"
        tabIndex={0}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

TabContent.displayName = 'TabContent';
