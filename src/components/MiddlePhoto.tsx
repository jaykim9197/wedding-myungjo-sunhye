import { Reveal } from './Reveal';
import { PhotoSlot } from './PhotoSlot';

interface MiddlePhotoProps {
  src: string;
  alt: string;
  label?: string;
}

export function MiddlePhoto({
  src,
  alt,
  label = 'EDITORIAL PHOTO',
}: MiddlePhotoProps) {
  return (
    <div className="middle-photo-wrap">
      <Reveal variant="photo" className="middle-photo-card">
        <PhotoSlot src={src} alt={alt} label={label} />
        <div className="middle-photo-fade" />
      </Reveal>
    </div>
  );
}
