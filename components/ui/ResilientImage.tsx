'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export default function ResilientImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          'relative flex flex-col items-center justify-center bg-gradient-to-br from-[#294477] via-[#1d2f57] to-[#162344] text-white/80 p-6 text-center select-none',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-[#b9acd8]/70 mb-2" strokeWidth={1.3} />
        <span className="font-serif-display text-sm tracking-wide text-white/90">
          {fallbackLabel || 'Addis Heights Residences'}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#24396b]', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
        referrerPolicy="no-referrer"
        priority={priority}
        onError={() => setFailed(true)}
        className={cn('object-cover', imgClassName)}
      />
    </div>
  );
}
