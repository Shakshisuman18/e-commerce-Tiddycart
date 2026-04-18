import { clsx } from 'clsx';
import { HTMLAttributes, forwardRef } from 'react';

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={clsx('rounded-3xl border border-slate-200 bg-white p-4 shadow-card', className)}
    {...props}
  />
));

Card.displayName = 'Card';
export { Card };
