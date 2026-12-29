import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function MediaFrame({ src, alt, className = '', fallbackLabel }: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-stone text-muted px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-6 h-6 text-bronze mb-2" strokeWidth={1.5} />
        <span className="font-display text-lg text-espresso">{fallbackLabel ?? 'Maison Anwar'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
