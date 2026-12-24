'use client';

import Image from 'next/image';
import styles from '@/app/gallery/Gallery.module.css';

const PHOTO_SIZES = '(max-width: 600px) 140px, (max-width: 1200px) 350px, 400px';

export default function PolaroidCard({
  src,
  gifSrc,
  alt,
  overlaySrc = '/images/box.png',
  isActive,
  onEnter,
  onLeave,
  onToggle,
  variant = 'grid',
  name,
  eager = false,
  onImageReady,
}) {
  const slotClass = variant === 'special' ? styles.specialPhotoSlot : styles.photoSlot;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  const card = (
    <div
      className={slotClass}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`${alt}，點擊切換動態效果`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onEnter()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onLeave()}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.photoWrapper}>
        <Image
          src={isActive ? gifSrc : src}
          alt={alt}
          fill
          sizes={PHOTO_SIZES}
          loading={eager ? 'eager' : 'lazy'}
          className={styles.photo}
          style={{ objectFit: 'cover' }}
          unoptimized={isActive}
          onLoad={onImageReady}
          onError={onImageReady}
        />
        <div className={styles.boxOverlay} aria-hidden="true">
          <Image
            src={overlaySrc}
            alt=""
            fill
            sizes={PHOTO_SIZES}
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
    </div>
  );

  if (name) {
    return (
      <div className={styles.photoWithName}>
        {card}
        <p className={styles.photoName}>{name}</p>
      </div>
    );
  }

  return card;
}
