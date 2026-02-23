import type { ReactNode } from 'react';
import Button from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

function EmptyState({ title, description, icon, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="bg-white rounded-3xl py-16 px-8 text-center space-y-6 border border-border-gray shadow-sm max-w-lg mx-auto">
      {icon && (
        <div className="text-5xl text-gray-300 animate-bounce-slow">{icon}</div>
      )}
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-gray-900 tracking-tight">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{description}</p>
      </div>
      {actionLabel && onAction && (
        <div className="pt-2">
            <Button onClick={onAction}>
                {actionLabel}
            </Button>
        </div>
      )}
    </div>
  );
}

export default EmptyState;