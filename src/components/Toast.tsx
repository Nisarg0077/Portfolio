import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="toast no-print" role="status" aria-live="polite">
      <CheckCircle2 size={17} style={{ color: 'var(--accent)', flexShrink: 0 }} />
      <span>{message}</span>
    </div>
  );
};
