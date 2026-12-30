import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

/**
 * Image wrapper enforcing referrerPolicy="no-referrer" and a polished
 * sky-blue gradient fallback if an image ever fails to load.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Destination preview'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-tint via-[#cfe7f8] to-[#98c8ee] text-primary-dark ${className}`}
      >
        <Compass className="w-8 h-8 mb-1.5 opacity-80" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-heading text-xs font-bold uppercase tracking-wide px-3 text-center">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
