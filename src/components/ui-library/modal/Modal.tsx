
import React, { Fragment } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  children: React.ReactNode;
  closeOnOverlayClick?: boolean;
  closeOnEsc?: boolean;
  centered?: boolean;
  showCloseButton?: boolean;
}

export interface ModalHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  showCloseButton?: boolean;
}

export interface ModalBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

export interface ModalFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-[calc(100%-2rem)]',
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const contentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -20 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

export const Modal = ({
  isOpen,
  onClose,
  size = 'md',
  children,
  closeOnOverlayClick = true,
  closeOnEsc = true,
  centered = true,
  showCloseButton = true,
}: ModalProps) => {
  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (isOpen && closeOnEsc && e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, closeOnEsc, onClose]);

  // Prevent scrolling of the body when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Renderize os elementos filhos com as props adicionais
  const childrenWithProps = React.Children.map(children, child => {
    if (React.isValidElement(child)) {
      // Verifica se o elemento filho é um ModalHeader
      if (child.type === ModalHeader) {
        return React.cloneElement(child, { 
          onClose: onClose, 
          showCloseButton: showCloseButton 
        });
      }
    }
    return child;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex overflow-y-auto">
          <motion.div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={closeOnOverlayClick ? onClose : undefined}
          />
          <div className={cn(
            "relative w-full m-auto flex justify-center p-4",
            centered ? "items-center" : "items-start pt-16"
          )}>
            <motion.div 
              className={cn(
                "relative w-full rounded-lg bg-background shadow-lg",
                sizes[size]
              )}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={e => e.stopPropagation()}
            >
              {childrenWithProps}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const ModalHeader = ({ 
  className, 
  children, 
  onClose, 
  showCloseButton = true,
  ...props 
}: ModalHeaderProps) => (
  <div 
    className={cn("flex items-center justify-between p-4 border-b", className)} 
    {...props}
  >
    <div className="text-lg font-semibold">{children}</div>
    {showCloseButton && onClose && (
      <button 
        className="inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus:outline-none"
        onClick={onClose}
        aria-label="Close"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    )}
  </div>
);

export const ModalBody = ({ className, ...props }: ModalBodyProps) => (
  <div 
    className={cn("p-4", className)} 
    {...props} 
  />
);

export const ModalFooter = ({ className, ...props }: ModalFooterProps) => (
  <div 
    className={cn("flex justify-end gap-2 p-4 border-t", className)} 
    {...props} 
  />
);
