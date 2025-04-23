
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/utils';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  isRequired?: boolean;
  isDisabled?: boolean;
}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, isRequired, isDisabled, children, ...props }, ref) => {
    return (
      <motion.label
        className={cn(
          "text-sm font-medium text-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          isDisabled && "opacity-70 cursor-not-allowed",
          className
        )}
        ref={ref}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        {...props}
      >
        {children}
        {isRequired && <span className="ml-0.5 text-destructive">*</span>}
      </motion.label>
    );
  }
);

Label.displayName = 'Label';

export { Label };
