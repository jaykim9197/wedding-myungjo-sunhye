import { Camera } from 'lucide-react';

interface PhotoSlotProps {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  dark?: boolean;
  loading?: 'lazy' | 'eager';
}

export function PhotoSlot({
  src,
  alt,
  label = 'PHOTO',
  className = '',
  dark = false,
  loading = 'lazy',
}: PhotoSlotProps) {
  if (src) {
    return <img src={src} alt={alt} className={className} loading={loading} />;
  }

  return (
    <div
      className={`photo-placeholder ${dark ? 'photo-placeholder--dark' : ''} ${className}`.trim()}
      role="img"
      aria-label={alt}
    >
      <div className="photo-placeholder-inner">
        <Camera size={18} strokeWidth={1.5} />
        <span className="photo-placeholder-label">{label}</span>
      </div>
    </div>
  );
}
