import styles from "@/app/ui/arena.module.css";

export default function Loading() {
  return (
    <div className={styles.arena} role="status">
      <div className={styles.play}>
        <div className="h-10" />
        <div className={styles.prompt}>
          <h1>Higher <em>or</em> lower?</h1>
          <p>Loading two share prices…</p>
        </div>
        <div className={styles.board} aria-hidden>
          <div className={`${styles.face} ${styles.reference}`}>
            <span className={styles.placeholder} />
          </div>
          <div className={styles.versus}>VS</div>
          <div className={`${styles.face} ${styles.target}`}>
            <span className={styles.placeholder} />
          </div>
        </div>
      </div>
    </div>
  );
}
