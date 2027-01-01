import { Burst } from "@/components/marks";
import styles from "../journal.module.css";

export default function BlogPostLoading() {
  return (
    <div className={`wrap ${styles.post} ${styles.loading}`} role="status">
      <p className={`eyebrow ${styles.meta}`}>Loading article…</p>
      <p className={`headline ${styles.title}`}>Journal<Burst className={styles.burst} /></p>
    </div>
  );
}
