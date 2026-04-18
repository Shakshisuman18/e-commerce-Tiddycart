import { clsx } from 'clsx';
import { HTMLAttributes } from 'react';

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={clsx(
        'inline-flex rounded-full bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-700',
        className
      )}
      {...props}
    />
  );
}
