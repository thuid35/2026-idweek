'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from '@/styles/IntroPage.module.css';
import { shuffleArray } from '@/utils/shuffle';
import textData from './texts.json';

export default function ThreeDPrintingClient() {
  const [isIntroVisible, setIsIntroVisible] = useState(false);
  const [randomTexts, setRandomTexts] = useState(() => textData.slice(0, 7));
  const introRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntroVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (introRef.current) observer.observe(introRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!textData || textData.length === 0) return undefined;
    const raf = requestAnimationFrame(() => {
      setRandomTexts(shuffleArray(textData).slice(0, 7));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={styles.container}>
      {/* COVER Space */}
      <section className={styles.cover_container}>
        <div className={styles.cover_image_left}>
          <Image
            src="/images/intro_3d/cover/3dprinter.png"
            alt="3D 列印機主視覺"
            fill
            priority
            sizes="(max-width: 768px) 300px, 420px"
            style={{ objectFit: 'contain' }}
            className={styles.sway_animation}
          />
        </div>
        <div className={styles.cover_title_right}>
          <h1 className={styles.cover_title}>
            <span className={styles.cover_title_text}>關於</span>
            <span className={styles.cover_title_text_pressed}>3D</span>
            <span className={styles.cover_title_text}>列印</span>
          </h1>
          <div className={styles.cover_subtitle}>
            <h2 className={styles.cover_subtitle_text}>將數位模型，一層一層堆疊成實體物件的製造方式。</h2>
          </div>
        </div>
        <div className={styles.cover__late_image_container} aria-hidden="true">
          <Image
            src="/images/intro_3d/cover/3dline.png"
            alt=""
            fill
            sizes="(max-width: 768px) 160px, 220px"
            style={{ objectFit: 'contain' }}
          />
        </div>
      </section>

      {/* CONTENT Intro Space */}
      <section
        className={`${styles.content_intro_container} ${isIntroVisible ? styles.visible : ''}`}
        ref={introRef}
      >
        <div className={styles.content_intro_box1}>
          <div className={styles.content_intro_box1_box1}>
            <p className={styles.content_intro_box1_box1_title}>
              從數位檔案<br />到可被觸摸的實體
            </p>
          </div>
        </div>
        <div className={styles.content_intro_box2}>
          <div className={styles.content_intro_box2_box1}>
            <p className={styles.content_intro_box2_box1_title}>
              在模型真正被觸摸之前，它先存在於螢幕裡。從建模、切片到列印，3D 列印的三個步驟，讓想像逐層成形。
              <br /><br />
              這是一段把數位轉化為實體的過程，也為後續的表面處理與噴漆奠定基礎。
            </p>
          </div>
        </div>
        <div className={`${styles.cover__late_image_container} ${styles.tdIntroAccent1}`} aria-hidden="true">
          <Image src="/images/intro_3d/cover/item1.png" alt="" fill sizes="(max-width: 768px) 100px, 140px" style={{ objectFit: 'contain' }} />
        </div>
        <div className={`${styles.cover__late_image_container} ${styles.tdIntroAccent2}`} aria-hidden="true">
          <Image src="/images/intro_3d/cover/line2.png" alt="" fill sizes="(max-width: 768px) 200px, 220px" style={{ objectFit: 'contain' }} />
        </div>
      </section>

      {/* CONTENT One Space */}
      <section className={styles.content_one_container}>
        <div className={styles.mobileGridLines} aria-hidden="true">
          <div className={styles.hor_line} style={{ top: '140px', width: '100%', left: 0 }} />
          <div className={styles.hor_line} style={{ top: '315px', width: '40%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '465px', width: '80%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '515px', width: '80%', right: 0 }} />
          <div className={styles.ver_line} style={{ top: '200px', height: '180px', right: '200px' }} />
          <div className={styles.hor_line} style={{ top: '815px', width: '80%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '715px', width: '90%', right: 0 }} />
          <div className={styles.ver_line} style={{ top: '715px', height: '180px', right: '353px' }} />
        </div>

        <div className={styles.stepHeader}>
          <div className={styles.stepVisualCol}>
            <div className={`${styles.content_one_box1_image_container} ${styles.fusionImageContainer}`}>
              <Image src="/images/intro_3d/content/one/fusion.png" alt="3D 建模軟體介面示意" fill sizes="(max-width: 768px) 200px, 440px" className={styles.stepImageContain} />
            </div>
          </div>

          <div className={`${styles.content_title_container} ${styles.titlePosRightWide}`}>
            <div className={styles.content_title_container_number}>01</div>
            <div className={styles.content_title_container_box}>
              <h2 className={styles.content_title}>建模</h2>
              <p className={styles.content_title_sub}>
                使用建模軟體（如：Blender、Fusion、Rhino 等）建出模型，轉存 STL 檔案即可送印。
              </p>
            </div>
          </div>
        </div>

        <div className={`${styles.notesStage} ${styles.notesStageThree}`}>
          <div className={`${styles.paper_container} ${styles.paperType1} ${styles.tdNote1}`}>
            <Image src="/images/paper/paper1.png" alt="" fill sizes="(max-width: 768px) 320px, 320px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '8deg' }}>{randomTexts[0]}</div>
          </div>
          <div className={styles.content_one_box2_image_container}>
            <Image src="/images/intro_3d/content/one/image_card1.png" alt="模型成品示意" fill sizes="(max-width: 768px) 220px, 240px" style={{ objectFit: 'contain' }} />
          </div>
          <div className={`${styles.paper_container} ${styles.paperType2} ${styles.tdNote2}`}>
            <Image src="/images/paper/paper2.png" alt="" fill sizes="(max-width: 768px) 280px, 320px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '12deg' }}>{randomTexts[1]}</div>
          </div>
        </div>
      </section>

      {/* CONTENT Two Space */}
      <section className={styles.content_two_container}>
        <div className={styles.mobileGridLines} aria-hidden="true">
          <div className={styles.hor_line} style={{ top: '140px', width: '100%', left: 0 }} />
          <div className={styles.hor_line} style={{ top: '315px', width: '40%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '465px', width: '80%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '515px', width: '80%', right: 0 }} />
          <div className={styles.ver_line} style={{ top: '100px', height: '180px', right: '200px' }} />
          <div className={styles.ver_line} style={{ top: '500px', height: '180px', right: '200px' }} />
        </div>

        <div className={`${styles.stepHeader} ${styles.stepHeaderReverse}`}>
          <div className={styles.stepVisualCol}>
            <div className={styles.content_two_box1_image_container}>
              <Image src="/images/intro_3d/content/two/sh.png" alt="切片軟體圖層示意" fill sizes="(max-width: 768px) 200px, 340px" className={styles.stepImage} />
            </div>
          </div>

          <div className={`${styles.content_title_container} ${styles.titlePosLeft}`}>
            <div className={styles.content_title_container_number}>02</div>
            <div className={styles.content_title_container_box}>
              <h2 className={styles.content_title}>切片</h2>
              <p className={styles.content_title_sub}>
                將 3D 的建模轉換為 2D 的語言讓機器讀取的過程。因為機器列印時是圖層疊起的方式列印，可以將切片想像成將 3D 切成 2D 圖層的過程。
              </p>
            </div>
          </div>
        </div>

        <div className={styles.notesStage}>
          <div className={`${styles.paper_container} ${styles.paperType2} ${styles.tdNote3}`}>
            <Image src="/images/paper/paper2.png" alt="" fill sizes="(max-width: 768px) 280px, 340px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '12deg' }}>{randomTexts[2]}</div>
          </div>
          <div className={`${styles.paper_container} ${styles.paperType3} ${styles.tdNote4}`}>
            <Image src="/images/paper/paper3.png" alt="" fill sizes="(max-width: 768px) 280px, 365px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '10deg' }}>{randomTexts[3]}</div>
          </div>
        </div>
      </section>

      {/* CONTENT Three Space */}
      <section className={styles.content_three_container}>
        <div className={styles.mobileGridLines} aria-hidden="true">
          <div className={styles.hor_line} style={{ top: '140px', width: '100%', left: 0 }} />
          <div className={styles.hor_line} style={{ top: '315px', width: '40%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '515px', width: '100%', right: 0 }} />
          <div className={styles.ver_line} style={{ top: '100px', height: '180px', right: '200px' }} />
          <div className={styles.ver_line} style={{ top: '515px', height: '480px', right: '200px' }} />
          <div className={styles.hor_line} style={{ top: '1000px', width: '100%', right: 0 }} />
        </div>

        <div className={styles.stepHeader}>
          <div className={styles.stepVisualCol}>
            <div className={styles.content_three_box1_image_container}>
              <Image src="/images/intro_3d/content/three/printing.png" alt="3D 列印過程示意" fill sizes="(max-width: 768px) 200px, 340px" className={styles.stepImage} />
            </div>
            <div className={styles.content_three_txt}>
              光固化全名光敏樹脂固化，是使用紫外線光源照射液態樹脂，使其逐層固化的列印方式。精細程度高，表面平滑，後續處理較簡單，但成本較高。
            </div>
          </div>

          <div className={`${styles.content_title_container} ${styles.titlePosRight}`}>
            <div className={styles.content_title_container_number}>03</div>
            <div className={styles.content_title_container_box}>
              <h2 className={styles.content_title}>列印</h2>
              <p className={styles.content_title_sub}>
                根據列印的材質不同，成型原理、精細度、成本、材料和後處理也不同，這邊簡單以 FDM 與光固化舉例。FDM 是將線材融化從噴嘴擠出成型，精細度較低、後續處理較麻煩，但成本較低。
              </p>
            </div>
          </div>
        </div>

        <div className={`${styles.notesStage} ${styles.notesStageThree}`}>
          <div className={`${styles.paper_container} ${styles.paperType1} ${styles.tdNote5}`}>
            <Image src="/images/paper/paper1.png" alt="" fill sizes="(max-width: 768px) 280px, 320px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '10deg' }}>{randomTexts[4]}</div>
          </div>
          <div className={`${styles.paper_container} ${styles.paperType4} ${styles.tdNote7}`}>
            <Image src="/images/paper/paper4.png" alt="" fill sizes="(max-width: 768px) 280px, 320px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '-14deg' }}>{randomTexts[6]}</div>
          </div>
          <div className={`${styles.paper_container} ${styles.paperType3} ${styles.tdNote6}`}>
            <Image src="/images/paper/paper3.png" alt="" fill sizes="(max-width: 768px) 280px, 340px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '10deg' }}>{randomTexts[5]}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
