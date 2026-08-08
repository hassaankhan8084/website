interface AdSlotProps {
  format: 'horizontal' | 'vertical' | 'square' | 'leaderboard';
  className?: string;
  label?: string;
}

export default function AdSlot({ format, className = '', label }: AdSlotProps) {
  const sizeClasses: Record<string, string> = {
    horizontal: 'w-full min-h-[80px] sm:min-h-[90px]',
    vertical: 'w-full min-h-[200px] sm:min-h-[250px] lg:max-w-[300px] lg:min-h-[600px]',
    square: 'w-full min-h-[200px] sm:min-h-[250px] lg:max-w-[336px] lg:min-h-[280px]',
    leaderboard: 'w-full min-h-[80px] sm:min-h-[90px]',
  };

  return (
    <div className={`ad-slot ${sizeClasses[format]} ${className}`}>
      <span className="text-[10px] font-medium tracking-widest opacity-60 mb-1">
        {label || 'SPONSORED'}
      </span>
      <span className="text-[11px] opacity-40">Advertisement</span>
    </div>
  );
}
