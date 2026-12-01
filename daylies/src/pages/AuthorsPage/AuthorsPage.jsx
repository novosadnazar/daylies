import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAuthors,
  resetAuthorsList,
  selectAuthors,
  selectAuthorsError,
  selectAuthorsHasMore,
  selectAuthorsLoading,
} from "../../store/authorsSlice";
import AuthorsList from "../../components/AuthorsList/AuthorsList";
import styles from "./AuthorsPage.module.css";

const LOAD_MORE_STEP = 4;

const getInitialLimit = () => {
  if (typeof window === "undefined") return 12;
  if (window.innerWidth >= 1280) return 12; 
  if (window.innerWidth >= 768) return 9; 
  return 6; 
};

export default function AuthorsPage() {
  const dispatch = useDispatch();
  const authors = useSelector(selectAuthors);
  const hasMore = useSelector(selectAuthorsHasMore);
  const isLoading = useSelector(selectAuthorsLoading);
  const error = useSelector(selectAuthorsError);

  const [initialLimit, setInitialLimit] = useState(getInitialLimit);

  useEffect(() => {
    const handleResize = () => {
      const nextLimit = getInitialLimit();
      setInitialLimit((prev) => (prev !== nextLimit ? nextLimit : prev));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    dispatch(resetAuthorsList());
    dispatch(fetchAuthors({ offset: 0, limit: initialLimit, reset: true }));

    return () => {
      dispatch(resetAuthorsList());
    };
  }, [dispatch, initialLimit]);

  const handleLoadMore = () => {
    if (isLoading || !hasMore) return;
    dispatch(
      fetchAuthors({
        offset: authors.length,
        limit: LOAD_MORE_STEP,
        reset: false,
      }),
    );
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={styles.title}>Щоденці</h1>

        {error && <p className={styles.error}>{error}</p>}

        <AuthorsList authors={authors} isLoading={isLoading} />

        {hasMore && authors.length > 0 && (
          <button
            type="button"
            className={styles.loadMoreBtn}
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            {isLoading ? "Завантаження..." : "Показати ще"}
          </button>
        )}
      </div>
    </section>
  );
}
