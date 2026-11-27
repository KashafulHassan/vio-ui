import { useEffect, useState } from 'react';

export type ToastProps = { message: string; duration?: number };

export function Toast({ message, duration = 3000 }: ToastProps) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(t);
  }, [duration]);
  if (!visible) return null;
  return (
    <div role="status" className="rounded-lg bg-plum px-4 py-2 text-sm text-mint-light shadow-lg">
      {message}
    </div>
  );
}

export * from './Toast';
export * from './ToastProvider';