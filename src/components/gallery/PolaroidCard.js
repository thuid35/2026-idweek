'use client';

import { useState, useRef } from 'react';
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
  const [loadedAnimSrc, setLoadedAnimSrc] = useState(null);
  const prefetchedRef = useRef(false);

  const isAnimLoaded = loadedAnimSrc === gifSrc;
  const slotClass = variant === 'special' ? styles.specialPhotoSlot : styles.photoSlot;

  const prefetchAnimation = () => {
    if (prefetchedRef.current || typeof window === 'undefined') return;
    prefetchedRef.current = true;
    const img = new window.Image();
    img.src = gifSrc;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  const card = (
    <div
      className={`${slotClass} ${isActive && !isAnimLoaded ? styles.loading : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`${alt}，點擊切換動態效果`}
      onTouchStart={prefetchAnimation}
      onFocus={prefetchAnimation}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          prefetchAnimation();
          onEnter();
        }
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onLeave()}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.photoWrapper}>
        {/* Persistent static base layer — prevents blank flash while animation loads */}
        <Image
          src={src}
          alt={alt}
          fill
          sizes={PHOTO_SIZES}
          loading={eager ? 'eager' : 'lazy'}
          className={styles.photo}
          style={{ objectFit: 'cover' }}
          onLoad={onImageReady}
          onError={onImageReady}
        />

        {/* Animated WebP layer — mounts on demand and crossfades in once ready */}
        {isActive && (
          <Image
            src={gifSrc}
            alt=""
            fill
            sizes={PHOTO_SIZES}
            unoptimized
            aria-hidden="true"
            onLoad={() => setLoadedAnimSrc(gifSrc)}
            style={{ objectFit: 'cover' }}
            className={`${styles.photo} ${styles.animLayer} ${isAnimLoaded ? styles.animLayerVisible : ''}`}
          />
        )}

        <div className={styles.boxOverlay} aria-hidden="true">
          <Image
            src={overlaySrc}
            alt=""
            fill
            sizes={PHOTO_SIZES}
            loading={eager ? 'eager' : 'lazy'}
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
