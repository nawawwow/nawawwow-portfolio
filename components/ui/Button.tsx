import { forwardRef, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-600 text-white shadow-google-sm hover:bg-brand-700 hover:shadow-google-md dark:bg-brand-500 dark:hover:bg-brand-600',
        tonal:
          'border border-brand-200 bg-brand-100 text-brand-800 hover:bg-brand-200/70 dark:border-brand-400/25 dark:bg-accent dark:text-brand-300 dark:hover:bg-brand-500/25',
        secondary:
          'border border-border bg-card text-brand-700 hover:border-brand-400 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-accent',
        outline:
          'border border-border bg-card text-foreground hover:border-brand-500/60 hover:bg-brand-50 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300',
        ghost:
          'text-muted-foreground hover:bg-brand-100/70 hover:text-brand-800 dark:hover:bg-accent dark:hover:text-brand-300',
        gradient:
          'bg-brand-600 text-white shadow-google-sm hover:bg-brand-700 hover:shadow-google-md dark:bg-brand-500 dark:hover:bg-brand-600',
      },
      size: {
        sm: 'min-h-[36px] px-3.5 text-xs',
        md: 'min-h-[44px] px-5 text-sm',
        lg: 'min-h-[48px] px-6 text-sm sm:text-base',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;
type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants> & {
    href: string;
    external?: boolean;
  };

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    );
  }
);
Button.displayName = 'Button';

const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant, size, href, external, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));

    if (external) {
      return (
        <a
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...props}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }
);
LinkButton.displayName = 'LinkButton';

export { Button, LinkButton, buttonVariants };
