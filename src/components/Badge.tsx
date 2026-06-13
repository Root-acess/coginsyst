import type { BadgeType } from '../lib/types';

interface BadgeProps {
  label: string;
  type?: BadgeType;
  className?: string;
}

const colors: Record<BadgeType, string> = {
  enterprise: 'bg-deep-navy text-white',
  active: 'bg-circuit-green/10 text-circuit-green',
  beta: 'bg-pulse/10 text-pulse',
  internal: 'bg-border text-deep-navy',
  new: 'bg-signal-blue/10 text-signal-blue',
};

export default function Badge({ label, type = 'enterprise', className = '' }: BadgeProps) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${colors[type]} ${className}`}>
      {label}
    </span>
  );
}