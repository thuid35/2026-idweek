'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import styles from '../styles/Home.module.css';
import ExhibitionInfo from '../components/home/ExhibitionInfo';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Home() {
  const container = useRef(null);
  const heroRef = useRef(null);
  const zoomBgRef = useRef(null);
  const titleGraphRef = useRef(null);
  const titleWrapperRef = useRef(null);
  const marqueeRef = useRef(null);
  const lineRef = useRef(null);
  const lineBottomRef = useRef(null);

  useGSAP(() => {
    gsap.from(titleWrapperRef.current, {
      x: -50,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out',
      delay: 0.5,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: '+=1500',
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    tl.to(titleGraphRef.current, {
      x: '-20%',
      ease: 'none',
    }, 0)
      .to(zoomBgRef.current, {
        scale: 8,
        transformOrigin: '57% 46%',
        ease: 'power1.out',
      }, '<')
      .to(zoomBgRef.current, {
        opacity: 0,
        ease: 'power1.in',
      }, '<25%')
      .to(titleGraphRef.current, {
        opacity: 0,
        ease: 'power1.in',
      }, '<');

    gsap.fromTo(
      lineRef.current,
      { width: '0%' },
      {
        width: '100%',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: marqueeRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    gsap.fromTo(
      lineBottomRef.current,
      { width: '0%' },
      {
        width: '100%',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: marqueeRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    gsap.to(marqueeRef.current, {
      opacity: 1,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: marqueeRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  }, { scope: container });

  return (
    <div ref={container} className={styles.container}>
      <h1 className="sr-only">2025 東海工設週 THU IDWEEK — 孵化 INKUBATION</h1>

      <section ref={heroRef} className={styles.hero}>
        <div className={styles.zoomWrapper}>
          <div ref={zoomBgRef} className={styles.heroImage}>
            <Image
              src="/images_background/main_background.png"
              alt="2025 東海工設週主視覺背景"
              fill
              priority
              sizes="100vw"
              className={styles.heroBgImg}
            />
          </div>
          <div ref={titleWrapperRef} className={styles.titleWrapper}>
            <div ref={titleGraphRef} className={styles.titleGraph}>
              <Image
                src="/images_background/main_title_graph.png"
                alt="2025 東海工設週主視覺標題"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 60vw"
                className={styles.titleGraphImg}
              />
            </div>
          </div>
        </div>

        <div className={styles.scrollIndicator} aria-hidden="true">
          <span className={styles.scrollText}>Scroll down for more</span>
          <div className={styles.scrollArrow}>
            <svg viewBox="0 0 24 24">
              <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
            </svg>
          </div>
        </div>
      </section>

      <div ref={marqueeRef} className={styles.marqueeWrapper} aria-hidden="true">
        <div ref={lineRef} className={styles.separatorLine} />
        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeInner}>
            <span className={styles.marqueeText}>
              ❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;
            </span>
            <span className={styles.marqueeText}>
              ❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;❬ ɪɴᴋᴜʙᴀᴛɪᴏɴ ❭&nbsp;&nbsp;&nbsp;&nbsp;⌏❬ 孵化 ❭ ⌌&nbsp;&nbsp;&nbsp;&nbsp;
            </span>
          </div>
        </div>
        <div ref={lineBottomRef} className={styles.separatorLine} />
      </div>

      <ExhibitionInfo />
    </div>
  );
}
