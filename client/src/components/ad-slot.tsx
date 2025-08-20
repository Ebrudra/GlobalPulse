interface AdSlotProps {
  size: 'leaderboard' | 'banner' | 'square';
  className?: string;
}

const adDimensions = {
  leaderboard: 'h-20',
  banner: 'h-24',
  square: 'h-64 w-64',
};

export function AdSlot({ size, className = '' }: AdSlotProps) {
  return (
    <div className={`bg-gray-200 rounded flex items-center justify-center text-gray-500 text-sm ${adDimensions[size]} ${className}`}>
      Advertisement
    </div>
  );
}
