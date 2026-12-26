import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fallbackLabel?: string;
  fallbackDark?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition,
  loading = 'lazy',
  decoding = 'async',
  fallbackLabel,
  fallbackDark = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${
          fallbackDark
            ? 'bg-[#1C1C1C] text-white/80'
            : 'bg-[#E7E7E4] text-[#111111]/70'
        } ${className}`}
      >
        <Scissors className="h-6 w-6 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium tracking-wide">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
