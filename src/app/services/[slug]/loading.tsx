import { Burst } from "@/components/marks";
import styles from "./service.module.css";

export default function ServiceLoading() {
  return (
    <div className={`wrap ${styles.page} ${styles.loading}`} role="status">
      <p className={`eyebrow ${styles.meta}`}>Loading service…</p>
      <p className={`headline ${styles.title}`}>Services<Burst className={styles.burst} /></p>
    </div>
  );
}
