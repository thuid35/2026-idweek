import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={styles.container}>
      <h1 className={styles.code}>404</h1>

      <div className={styles.subtitleRow}>
        <div className={styles.line} aria-hidden="true" />
        <h2 className={styles.subtitle}>Page Not Found</h2>
        <div className={styles.line} aria-hidden="true" />
      </div>

      <p className={styles.description}>
        ⌏❬ 孵化失敗 ❭ ⌌ <br />
        您要找的頁面似乎還未完成孵化，或者已經被移除了。<br />
        請嘗試返回首頁重新探索。
      </p>

      <Link href="/" className={styles.homeLink}>
        返回首頁
      </Link>
    </div>
  );
}
