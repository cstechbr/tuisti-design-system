
import React from 'react';
import { cn } from '../../../lib/utils';

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {}

export interface FormGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  isDisabled?: boolean;
}

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  isRequired?: boolean;
  isOptional?: boolean;
}

export interface FormHelperTextProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export interface FormErrorMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, ...props }, ref) => (
    <form
      ref={ref}
      className={cn("space-y-4", className)}
      {...props}
    />
  )
);

Form.displayName = 'Form';

export const FormGroup = React.forwardRef<HTMLDivElement, FormGroupProps>(
  ({ className, isDisabled, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "space-y-2",
        isDisabled && "opacity-70 cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
);

FormGroup.displayName = 'FormGroup';

export const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, isRequired, isOptional, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "text-sm font-medium text-foreground",
        className
      )}
      {...props}
    >
      {children}
      {isRequired && <span className="ml-1 text-destructive">*</span>}
      {isOptional && <span className="ml-1 text-muted-foreground text-xs">(optional)</span>}
    </label>
  )
);

FormLabel.displayName = 'FormLabel';

export const FormHelperText = React.forwardRef<HTMLParagraphElement, FormHelperTextProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
);

FormHelperText.displayName = 'FormHelperText';

export const FormErrorMessage = React.forwardRef<HTMLParagraphElement, FormErrorMessageProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm text-destructive", className)}
      {...props}
    />
  )
);

FormErrorMessage.displayName = 'FormErrorMessage';
