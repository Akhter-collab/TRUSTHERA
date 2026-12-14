import { useState } from 'react';
import { Microscope } from 'lucide-react';

interface ClinicalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export function ClinicalImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  objectPosition = 'center',
}: ClinicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F8FA] via-[#E6F2F4] to-[#D6EAEF] text-[#0E6B74] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-white/90 border border-[#0E6B74]/15 flex items-center justify-center mb-3 shadow-xs">
          <Microscope className="w-6 h-6 text-[#0E6B74]" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-[#0B2545]">
          {fallbackTitle || 'TRUSTHERA Life Sciences'}
        </p>
        <p className="text-xs text-[#475569] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
