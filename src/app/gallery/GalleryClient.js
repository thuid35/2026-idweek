'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';
import classmatesData from '@/data/classmates.json';
import PolaroidCard from '@/components/gallery/PolaroidCard';

const TOTAL_SLOTS = 36;
const EAGER_CLASSMATE_COUNT = 6;

const TEACHERS = [
  {
    id: 'teacher1',
    name: '張俊元 老師',
    src: '/images/teachers_p/chang.jpg',
    gifSrc: '/images/teachers_g/chang.webp',
    alt: '張俊元老師拍立得照片',
  },
  {
    id: 'teacher2',
    name: '林淨暘 老師',
    src: '/images/teachers_p/lin.jpg',
    gifSrc: '/images/teachers_g/lin.webp',
    alt: '林淨暘老師拍立得照片',
  },
];

const COORDINATORS = [
  {
    id: 'coordinator1',
    name: '吳廷恩',
    src: '/images/manager_p/wu.jpg',
    gifSrc: '/images/manager_g/wu.webp',
    alt: '總召吳廷恩拍立得照片',
  },
  {
    id: 'coordinator2',
    name: '李昀蓁',
    src: '/images/manager_p/lee.jpg',
    gifSrc: '/images/manager_g/lee.webp',
    alt: '副總召李昀蓁拍立得照片',
  },
];

const CORNER_DECORATIONS = [
  { id: 'can1', src: '/images/items/can1.png', width: 250, height: 400, style: { top: '-160px', left: '-100px', rotate: '-15deg' } },
  { id: 'can2', src: '/images/items/can2.png', width: 300, height: 350, style: { top: '110px', right: '-400px', rotate: '15deg' } },
  { id: 'tamiyacan', src: '/images/items/tamiyacan.png', width: 140, height: 300, style: { top: '650px', left: '-20px', rotate: '-15deg' } },
  { id: 'can3', src: '/images/items/can3.png', width: 160, height: 300, style: { top: '750px', right: '-460px', rotate: '15deg' } },
];

// Track actual rendered above-the-fold / initial images (no duplicate raw downloads)
const TRACKED_IMAGE_COUNT =
  1 + // camera.png
  CORNER_DECORATIONS.length +
  TEACHERS.length +
  COORDINATORS.length +
  Math.min(EAGER_CLASSMATE_COUNT, classmatesData.photos.length);

const HERO_ANIMATIONS = [...TEACHERS, ...COORDINATORS].map((item) => item.gifSrc);

export default function Gallery() {
  const photos = classmatesData.photos;
  const [hoveredId, setHoveredId] = useState(null);
  const [toggledId, setToggledId] = useState(null);

  const loadedIdsRef = useRef(new Set());
  const isCompletedRef = useRef(false);
  const heroPrefetchedRef = useRef(false);

  const prefetchHeroAnimations = useCallback(() => {
    if (heroPrefetchedRef.current || typeof window === 'undefined') return;
    heroPrefetchedRef.current = true;

    const run = () => {
      HERO_ANIMATIONS.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 2000 });
    } else {
      setTimeout(run, 300);
    }
  }, []);

  const dispatchProgress = useCallback((progress, isComplete = false) => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(
      new CustomEvent('updateLoadingProgress', {
        detail: { progress, isComplete },
      })
    );
  }, []);

  const handleTrackedImageReady = useCallback(
    (imageId) => {
      if (isCompletedRef.current || loadedIdsRef.current.has(imageId)) return;

      loadedIdsRef.current.add(imageId);
      const count = loadedIdsRef.current.size;
      const progress = Math.min(100, Math.round((count / TRACKED_IMAGE_COUNT) * 100));
      const isComplete = count >= TRACKED_IMAGE_COUNT;

      if (isComplete) {
        isCompletedRef.current = true;
        prefetchHeroAnimations();
      }

      dispatchProgress(progress, isComplete);
    },
    [dispatchProgress, prefetchHeroAnimations]
  );

  useEffect(() => {
    const loadedIds = loadedIdsRef.current;
    const maxTimeout = setTimeout(() => {
      if (!isCompletedRef.current) {
        isCompletedRef.current = true;
        prefetchHeroAnimations();
        dispatchProgress(100, true);
      }
    }, 5000);

    return () => {
      clearTimeout(maxTimeout);
      loadedIds.clear();
      isCompletedRef.current = false;
    };
  }, [dispatchProgress, prefetchHeroAnimations]);

  const isCardActive = (id) => hoveredId === id || toggledId === id;
  const toggleCard = (id) => {
    setToggledId((prev) => {
      const next = prev === id ? null : id;
      if (next === null) setHoveredId(null);
      return next;
    });
  };

  const slots = Array.from({ length: TOTAL_SLOTS }, (_, index) =>
    index < photos.length ? photos[index] : null
  );

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.pageHeader}>
        <div className={styles.titleWrapper}>
          <h1 className={styles.mainTitle}>設計師照片</h1>
          <div style={{ position: 'absolute', top: '-50px', right: '-170px', width: '180px', height: '180px' }} aria-hidden="true">
            <Image
              src="/images/items/camera.png"
              alt=""
              fill
              priority
              sizes="180px"
              style={{ objectFit: 'contain' }}
              onLoad={() => handleTrackedImageReady('camera')}
              onError={() => handleTrackedImageReady('camera')}
            />
          </div>
        </div>
        <p className={styles.guidanceText}>
          穿上實驗服，站在系館工廠的紅色大門前。背景中藏著製造的痕跡與空氣，象徵在創意與實作之間反覆試驗、逐步成形的我們。
        </p>
        <p className={styles.guidanceSubText}>點擊拍立得，讓大家動起來吧！</p>
      </div>

      <div className={styles.teacherGroupWrapper}>
        {CORNER_DECORATIONS.map((item) => (
          <div key={item.id} className={styles.pageCornerPhoto} style={item.style} aria-hidden="true">
            <Image
              src={item.src}
              alt=""
              width={item.width}
              height={item.height}
              loading="eager"
              style={{ objectFit: 'cover' }}
              onLoad={() => handleTrackedImageReady(item.id)}
              onError={() => handleTrackedImageReady(item.id)}
            />
          </div>
        ))}

        {/* 老師區塊 */}
        <section className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>指導老師</h2>
          <div className={styles.photoColumn}>
            {TEACHERS.map((teacher) => (
              <PolaroidCard
                key={teacher.id}
                variant="special"
                overlaySrc="/images/box2.png"
                src={teacher.src}
                gifSrc={teacher.gifSrc}
                alt={teacher.alt}
                name={teacher.name}
                eager
                onImageReady={() => handleTrackedImageReady(teacher.id)}
                isActive={isCardActive(teacher.id)}
                onEnter={() => setHoveredId(teacher.id)}
                onLeave={() => setHoveredId(null)}
                onToggle={() => toggleCard(teacher.id)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* 總召區塊 */}
      <section className={styles.sectionContainer}>
        <h2 className={styles.sectionTitle}>總召 &amp; 副總召</h2>
        <div className={styles.photoColumn}>
          {COORDINATORS.map((coordinator) => (
            <PolaroidCard
              key={coordinator.id}
              variant="special"
              overlaySrc="/images/box2.png"
              src={coordinator.src}
              gifSrc={coordinator.gifSrc}
              alt={coordinator.alt}
              name={coordinator.name}
              eager
              onImageReady={() => handleTrackedImageReady(coordinator.id)}
              isActive={isCardActive(coordinator.id)}
              onEnter={() => setHoveredId(coordinator.id)}
              onLeave={() => setHoveredId(null)}
              onToggle={() => toggleCard(coordinator.id)}
            />
          ))}
        </div>
      </section>

      {/* 同學照片網格 */}
      <section className={styles.galleryContainer} aria-label="參展同學照片牆">
        <div className={styles.photoGrid}>
          {slots.map((photo, index) =>
            photo ? (
              <PolaroidCard
                key={photo.id}
                src={photo.src}
                gifSrc={photo.gifSrc}
                alt={photo.alt}
                eager={index < EAGER_CLASSMATE_COUNT}
                onImageReady={
                  index < EAGER_CLASSMATE_COUNT
                    ? () => handleTrackedImageReady(`classmate-${photo.id}`)
                    : undefined
                }
                isActive={isCardActive(photo.id)}
                onEnter={() => setHoveredId(photo.id)}
                onLeave={() => setHoveredId(null)}
                onToggle={() => toggleCard(photo.id)}
              />
            ) : (
              <div key={`empty-${index}`} className={styles.photoSlot}>
                <div className={styles.photoPlaceholder}>
                  <span className={styles.photoNumber}>-</span>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
