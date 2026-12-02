'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ChefHat } from 'lucide-react';

interface SafeImageProps {
  src: StaticImageData;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function SafeImage({
  src,
  alt,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low to-surface-container text-primary/70 border border-outline-variant/40 ${className}`}
      >
        <ChefHat className="w-8 h-8" aria-hidden="true" />
        <span className="text-xs font-medium text-on-surface-variant px-3 text-center line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
