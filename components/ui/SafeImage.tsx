'use client';

import Image, { type ImageProps } from 'next/image';
import { useState, type ReactNode } from 'react';

type SafeImageProps = Omit<ImageProps, 'onError' | 'alt'> & {
  alt: string;
  fallback: ReactNode;
};

export function SafeImage({ fallback, alt, ...props }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <>{fallback}</>;
  }

  return <Image {...props} alt={alt} onError={() => setHasError(true)} />;
}
