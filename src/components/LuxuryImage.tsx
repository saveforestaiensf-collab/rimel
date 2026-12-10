import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export type ImageDisplayMode = 'product' | 'campaign' | 'logo' | 'decorative' | 'hero';

interface LuxuryImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  mode?: ImageDisplayMode;
  fallbackLabel?: string;
}

const MODE_CLASSES: Record<ImageDisplayMode, string> = {
  product: 'object-contain object-center max-w-full max-h-full',
  campaign: 'w-full h-auto max-w-full object-contain block',
  logo: 'object-contain max-w-full',
  decorative: 'w-full h-full object-cover object-center',
  hero: 'w-full h-full object-contain object-center',
};

export function LuxuryImage({
  src,
  alt,
  mode = 'product',
  fallbackLabel = 'RIMEL',
  className = '',
  ...rest
}: LuxuryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#151515] border border-[#C9A55A]/20 text-[#C9A55A] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 mb-2 opacity-70" strokeWidth={1.25} />
        <span className="font-serif text-lg tracking-widest uppercase">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${MODE_CLASSES[mode]} ${className}`}
      {...rest}
    />
  );
}
