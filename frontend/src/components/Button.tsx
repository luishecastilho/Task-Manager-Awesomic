import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import clsx from 'clsx';

type Props = ButtonHTMLAttributes<HTMLButtonElement> &
  PropsWithChildren<{
    variant?: 'primary' | 'secondary' | 'danger';
  }>;

export function Button({ variant = 'primary', className, children, ...props }: Props) {
  const styles = clsx(
    'rounded-md px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition',
    {
      'bg-blue-600 text-white hover:bg-blue-700 focus-visible:outline-blue-500':
        variant === 'primary',
      'bg-slate-100 text-slate-800 hover:bg-slate-200 focus-visible:outline-slate-400':
        variant === 'secondary',
      'bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-500': variant === 'danger',
    },
    className,
  );

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
