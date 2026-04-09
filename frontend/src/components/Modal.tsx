import type { PropsWithChildren, ReactNode } from 'react';
import { Button } from './Button';

interface Props extends PropsWithChildren {
  title: string;
  onClose: () => void;
  footer?: ReactNode;
}

export function Modal({ title, onClose, children, footer }: Props) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
    >
      <div className="w-full max-w-2xl rounded-lg bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <Button aria-label="Close modal" variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="px-4 py-4">{children}</div>
        {footer && <div className="border-t border-slate-200 px-4 py-3">{footer}</div>}
      </div>
    </div>
  );
}
