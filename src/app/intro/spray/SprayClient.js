'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from '@/styles/IntroPage.module.css';
import { shuffleArray } from '@/utils/shuffle';
import textData from './texts.json';

export default function SprayClient() {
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
        <div className={styles.cover_image_right}>
          <Image
            src="/images/intro_spray/cover/twocans.png"
            alt="噴漆罐主視覺"
            fill
            priority
            sizes="(max-width: 768px) 300px, 460px"
            style={{ objectFit: 'contain' }}
            className={styles.sway_animation}
          />
        </div>
        <div className={styles.cover_title_left}>
          <h1 className={styles.cover_title}>
            <span className={styles.cover_title_text}>關於</span>
            <span className={styles.cover_title_text}>噴漆</span>
          </h1>
          <div className={styles.cover_subtitle}>
            <h2 className={styles.cover_subtitle_text}>製作模型時上色的步驟，除了「噴」我們還會...</h2>
          </div>
        </div>
        <div className={`${styles.cover__late_image_container} ${styles.sprayCoverAccent}`} aria-hidden="true">
          <Image src="/images/intro_spray/cover/can1.png" alt="" fill sizes="(max-width: 768px) 126px, 160px" style={{ objectFit: 'contain' }} />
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
              在亮眼之前，<br />得先經過漫長的磨練
            </p>
          </div>
        </div>
        <div className={styles.content_intro_box2}>
          <div className={styles.content_intro_box2_box1}>
            <p className={styles.content_intro_box2_box1_title}>
              當模型的形體成形後，還需要一段漫長的「打磨」旅程。砂磨、補土與噴漆組成了三個最不起眼、卻最費工的步驟。
              <br /><br />
              正是這些反覆的細節累積，讓模型真正變得完整。
            </p>
          </div>
        </div>
        <div className={`${styles.cover__late_image_container} ${styles.sprayIntroAccent1}`} aria-hidden="true">
          <Image src="/images/intro_spray/cover/can2.png" alt="" fill sizes="(max-width: 768px) 100px, 140px" style={{ objectFit: 'contain' }} />
        </div>
        <div className={`${styles.cover__late_image_container} ${styles.sprayIntroAccent2}`} aria-hidden="true">
          <Image src="/images/intro_spray/cover/can3.png" alt="" fill sizes="(max-width: 768px) 100px, 140px" style={{ objectFit: 'contain' }} />
        </div>
      </section>

      {/* CONTENT One Space */}
      <section className={styles.content_one_container}>
        <div className={styles.mobileGridLines} aria-hidden="true">
          <div className={styles.hor_line} style={{ top: '140px', width: '100%', left: 0 }} />
          <div className={styles.hor_line} style={{ top: '315px', width: '40%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '465px', width: '80%', right: 0 }} />
          <div className={styles.hor_line} style={{ top: '515px', width: '80%', right: 0 }} />
          <div className={styles.ver_line} style={{ top: '200px', height: '266px', right: '200px' }} />
          <div className={styles.hor_line} style={{ top: '715px', width: '90%', right: 0 }} />
          <div className={styles.ver_line} style={{ top: '715px', height: '180px', right: '353px' }} />
        </div>

        <div className={styles.stepHeader}>
          <div className={styles.stepVisualCol}>
            <div className={styles.content_one_box1_image_container}>
              <Image src="/images/intro_spray/content/c1.png" alt="模型打磨步驟示意" fill sizes="(max-width: 768px) 200px, 340px" className={styles.stepImage} />
            </div>
            <div className={`${styles.content_three_txt} ${styles.sprayStep1Txt}`}>
              如果是用 FDM、PLA 等材質，建議從 150 號砂紙打磨至 600~800 號砂紙；若模型使用光固化列印，可以從 400 號砂紙開始磨至 800 號砂紙。
            </div>
          </div>

          <div className={`${styles.content_title_container} ${styles.titlePosRight}`}>
            <div className={styles.content_title_container_number}>01</div>
            <div className={styles.content_title_container_box}>
              <h2 className={styles.content_title}>打磨</h2>
              <p className={styles.content_title_sub}>
                為了使模型的表面更光滑、質感更好，會使用砂紙將列印好的模型打磨，不同的材質列印打磨所花費時間與力氣也不同。
              </p>
            </div>
          </div>
        </div>

        <div className={styles.notesStage}>
          <div className={`${styles.paper_container} ${styles.paperType1} ${styles.sprayNote1}`}>
            <Image src="/images/paper/paper1.png" alt="" fill sizes="(max-width: 768px) 320px, 340px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '8deg' }}>{randomTexts[0]}</div>
          </div>
          <div className={`${styles.paper_container} ${styles.paperType2} ${styles.sprayNote2}`}>
            <Image src="/images/paper/paper2.png" alt="" fill sizes="(max-width: 768px) 260px, 340px" className={styles.paperImg} />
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
              <Image src="/images/intro_spray/content/c2.png" alt="模型補土步驟示意" fill sizes="(max-width: 768px) 200px, 340px" className={styles.stepImage} />
            </div>
          </div>

          <div className={`${styles.content_title_container} ${styles.titlePosLeft}`}>
            <div className={styles.content_title_container_number}>02</div>
            <div className={styles.content_title_container_box}>
              <h2 className={styles.content_title}>補土</h2>
              <p className={styles.content_title_sub}>
                補起表面上的小洞使質感更好，常用的有汽車補土與蝴蝶補土。汽車補土用於微小的瑕疵，不用加入硬化劑，但會溶解噴漆，所以一定要在噴漆前使用！蝴蝶補土需要硬化劑，但可以補範圍較大的瑕疵。
              </p>
            </div>
          </div>
        </div>

        <div className={styles.notesStage}>
          <div className={`${styles.paper_container} ${styles.paperType2} ${styles.sprayNote3}`}>
            <Image src="/images/paper/paper2.png" alt="" fill sizes="(max-width: 768px) 260px, 340px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '10deg' }}>{randomTexts[2]}</div>
          </div>
          <div className={`${styles.paper_container} ${styles.paperType3} ${styles.sprayNote4}`}>
            <Image src="/images/paper/paper3.png" alt="" fill sizes="(max-width: 768px) 260px, 365px" className={styles.paperImg} />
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
              <Image src="/images/intro_spray/content/c3.png" alt="模型噴漆步驟示意" fill sizes="(max-width: 768px) 200px, 340px" className={styles.stepImage} />
            </div>
            <div className={styles.content_three_txt}>
              當噴漆上模型一眼就能看出模型在先前有沒有被細緻處理（打磨與補土的步驟），別抱著僥倖心態想用噴漆補起小凹洞，積漆後要從打磨開始重新處理…
            </div>
          </div>

          <div className={`${styles.content_title_container} ${styles.titlePosRight}`}>
            <div className={styles.content_title_container_number}>03</div>
            <div className={styles.content_title_container_box}>
              <h2 className={styles.content_title}>噴漆</h2>
              <p className={styles.content_title_sub}>
                一定！絕對！要少量多次噴！否則你積漆流的眼淚會變成你流的眼淚！
              </p>
            </div>
          </div>
        </div>

        <div className={`${styles.notesStage} ${styles.notesStageThree}`}>
          <div className={`${styles.paper_container} ${styles.paperType1} ${styles.sprayNote5}`}>
            <Image src="/images/paper/paper1.png" alt="" fill sizes="(max-width: 768px) 260px, 320px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '8deg' }}>{randomTexts[4]}</div>
          </div>
          <div className={`${styles.paper_container} ${styles.paperType4} ${styles.sprayNote7}`}>
            <Image src="/images/paper/paper4.png" alt="" fill sizes="(max-width: 768px) 260px, 320px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '-8deg' }}>{randomTexts[6]}</div>
          </div>
          <div className={`${styles.paper_container} ${styles.paperType3} ${styles.sprayNote6}`}>
            <Image src="/images/paper/paper3.png" alt="" fill sizes="(max-width: 768px) 260px, 340px" className={styles.paperImg} />
            <div className={styles.paper_container_text} style={{ rotate: '8deg' }}>{randomTexts[5]}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
