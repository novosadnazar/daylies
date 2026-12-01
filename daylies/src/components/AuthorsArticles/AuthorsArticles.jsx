import { Link } from "react-router-dom";
import styles from "./AuthorsArticles.module.css";

export default function AuthorsArticles({ articles = [] }) {
  const visibleArticles = articles.slice(0, 6);

  return (
    <ul className={styles.grid}>
      {visibleArticles.map((item) => {
        const formattedDate = item.date
          ? new Date(item.date).toLocaleDateString("uk-UA")
          : "";

        return (
          <li key={item.id} className={styles.card}>
            {item.image && (
              <img
                src={item.image}
                alt={item.title}
                className={styles.image}
                loading="lazy"
              />
            )}

            <div className={styles.body}>
              {item.category && (
                <span className={styles.category}>{item.category}</span>
              )}
              <h3 className={styles.title}>{item.title}</h3>

              <div className={styles.infoRow}>
                <span>{item.author}</span>
                <span>
                  {formattedDate}
                  {formattedDate ? " • " : ""}
                  {item.rate ?? 0}
                </span>
              </div>

              <div className={styles.actions}>
                <Link to={`/articles/${item.id}`} className={styles.readBtn}>
                  Переглянути статтю
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
