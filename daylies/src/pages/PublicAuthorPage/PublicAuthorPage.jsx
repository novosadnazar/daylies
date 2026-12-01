import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  clearCurrentAuthor,
  fetchAuthorProfile,
  selectAuthorProfileError,
  selectAuthorProfileLoading,
  selectCurrentAuthor,
  selectCurrentAuthorArticles,
  selectCurrentAuthorSavedCount,
} from "../../store/authorsSlice";
import AuthorInfo from "../../components/AuthorInfo/AuthorInfo";
import AuthorsArticles from "../../components/AuthorsArticles/AuthorsArticles";
import MessageNoStories from "../../components/MessageNoStories/MessageNoStories";
import styles from "./PublicAuthorPage.module.css";

export default function PublicAuthorPage() {
  const { authorId } = useParams();
  const dispatch = useDispatch();

  const author = useSelector(selectCurrentAuthor);
  const articles = useSelector(selectCurrentAuthorArticles);
  const savedCount = useSelector(selectCurrentAuthorSavedCount);
  const isLoading = useSelector(selectAuthorProfileLoading);
  const error = useSelector(selectAuthorProfileError);

  useEffect(() => {
    if (!authorId) return;
    dispatch(fetchAuthorProfile(authorId));

    return () => {
      dispatch(clearCurrentAuthor());
    };
  }, [dispatch, authorId]);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {author && (
          <AuthorInfo
            name={author.name}
            avatar={author.avatar}
            savedCount={savedCount}
          />
        )}

        <h2 className={styles.heading}>Статті</h2>

        {isLoading && <p className={styles.status}>Завантаження...</p>}

        {!isLoading && error && <p className={styles.error}>{error}</p>}

        {!isLoading &&
          !error &&
          (articles.length > 0 ? (
            <AuthorsArticles articles={articles} />
          ) : (
            <MessageNoStories />
          ))}
      </div>
    </section>
  );
}
