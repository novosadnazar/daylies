import styles from "./MessageNoStories.module.css";

export default function MessageNoStories({
  message = "У цього автора поки немає статей.",
}) {
  return (
    <div className={styles.box}>
      <p className={styles.text}>{message}</p>
    </div>
  );
}
