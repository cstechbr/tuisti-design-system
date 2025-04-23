
import React from 'react';
import { cn } from '../../../lib/utils';

export interface BreadcrumbItemProps {
  href?: string;
  isCurrentPage?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  separator?: React.ReactNode;
  children: React.ReactNode;
}

const BreadcrumbItem = ({ 
  href, 
  isCurrentPage, 
  icon,
  children 
}: BreadcrumbItemProps) => {
  const content = (
    <span className="flex items-center">
      {icon && <span className="mr-1">{icon}</span>}
      {children}
    </span>
  );

  if (isCurrentPage) {
    return (
      <span
        className="text-foreground font-medium flex items-center"
        aria-current="page"
      >
        {content}
      </span>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className="text-muted-foreground hover:text-foreground transition-colors"
      >
        {content}
      </a>
    );
  }

  return (
    <span className="text-muted-foreground">
      {content}
    </span>
  );
};

const DefaultSeparator = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-muted-foreground"
  >
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, separator = <DefaultSeparator />, children, ...props }, ref) => {
    const childrenArray = React.Children.toArray(children);

    return (
      <nav 
        ref={ref}
        className={cn("flex", className)}
        aria-label="Breadcrumb"
        {...props}
      >
        <ol className="flex items-center space-x-2">
          {childrenArray.map((child, index) => {
            const isLastItem = index === childrenArray.length - 1;
            return (
              <li key={index} className="flex items-center">
                {child}
                {!isLastItem && (
                  <span className="mx-2 text-muted-foreground">
                    {separator}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumb.displayName = 'Breadcrumb';

export { BreadcrumbItem };
