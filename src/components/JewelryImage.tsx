import { useState } from 'react';
import { Diamond } from 'lucide-react';

interface JewelryImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function JewelryImage({ src, alt, className = '' }: JewelryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F0EB] to-[#E7E2DA] text-[#78716C] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Diamond className="w-8 h-8 stroke-[1.25] text-[#9A7442]" />
        <span className="mt-2 px-4 text-center text-xs tracking-wide text-[#57534E]">
          {alt}
        </span>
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
