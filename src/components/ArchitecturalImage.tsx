import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function ArchitecturalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'object-center',
  loading = 'lazy',
}: ArchitecturalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0b1628] via-[#11223d] to-[#1c3254] text-slate-200 p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#f5b727] mb-3" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-slate-300 max-w-[180px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${objectPosition}`}
    />
  );
}
