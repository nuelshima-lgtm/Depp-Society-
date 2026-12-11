import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${aspectClass} relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#16161B] via-[#1E1917] to-[#0B0B0D] border border-[#C6A45C]/20 p-6 text-center ${className}`}
      >
        <ImageOff className="h-7 w-7 text-[#C6A45C]/70 mb-3" />
        <p className="font-serif text-lg text-[#F5EFE6]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} relative overflow-hidden bg-[#141418] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
