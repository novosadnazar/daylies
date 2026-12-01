import { Link } from "react-router-dom";
import styles from "./AuthorsList.module.css";

export default function AuthorsList({ authors = [], isLoading = false }) {
  if (!isLoading && authors.length === 0) {
    return <p className={styles.empty}>Авторів поки немає.</p>;
  }

  return (
    <ul className={styles.grid}>
      {authors.map((author) => (
        <li key={author.id} className={styles.card}>
          <img
            src={author.avatar}
            alt={author.name}
            className={styles.avatar}
            loading="lazy"
          />
          <p className={styles.name} title={author.name}>
            {author.name}
          </p>
          <Link to={`/authors/${author.id}`} className={styles.profileLink}>
            Переглянути профіль
          </Link>
        </li>
      ))}
    </ul>
  );
}
