import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  fetchArticles,
  selectArticles,
  selectArticlesError,
  selectArticlesLoading,
} from "../../store/articlesSlice";
import HabitsCardList from "../HabitsCardList/HabitsCardList";
import style from "./Popular.module.css";

export default function Popular() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const articles = useSelector(selectArticles);
  const isLoading = useSelector(selectArticlesLoading);
  const error = useSelector(selectArticlesError);


  useEffect(() => {
    if (articles.length === 0) {
      dispatch(fetchArticles());
    }
  }, [dispatch, articles.length]);

  
  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);


  const popular = [...articles].sort((a, b) => b.rate - a.rate).slice(0, 4);

  return (
    <section className={style.popular}>
      <div className="container">
        <h2 className={style.title}>Популярні статті</h2>

        {isLoading && <p className={style.status}>Завантаження...</p>}
        {!isLoading && !error && <HabitsCardList articles={popular} />}

        <button
          type="button"
          className={style.moreBtn}
          onClick={() => navigate("/articles")}
        >
          Переглянути всі
        </button>
      </div>
    </section>
  );
}
