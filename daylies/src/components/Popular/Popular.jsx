

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  fetchArticles,
  selectArticles,
  selectArticlesError,
  selectArticlesHasMore,
  selectArticlesLoading,
  selectArticlesPage,
} from "../../store/articlesSlice";
import HabitsCardList from "../HabitsCardList/HabitsCardList";
import style from "./Popular.module.css";

export default function Popular() {
  const dispatch = useDispatch();
  const articles = useSelector(selectArticles);
  const page = useSelector(selectArticlesPage);
  const hasMore = useSelector(selectArticlesHasMore);
  const isLoading = useSelector(selectArticlesLoading);
  const error = useSelector(selectArticlesError);

  
  useEffect(() => {
    if (page === 0) {
      dispatch(fetchArticles(1));
    }
  }, [dispatch, page]);


  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

 
  const handleLoadMore = () => dispatch(fetchArticles(page + 1));

  const isFirstLoading = isLoading && articles.length === 0;

  return (
    <section className={style.popular}>
      <div className="container">
        <h2 className={style.title}>Популярні статті</h2>

        {isFirstLoading && <p className={style.status}>Завантаження...</p>}
        <HabitsCardList articles={articles} />

      
        {articles.length > 0 && hasMore && (
          <button
            type="button"
            className={style.moreBtn}
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            {isLoading ? "Завантаження..." : "Переглянути всі"}
          </button>
        )}
      </div>
    </section>
  );
}