


import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import toast from "react-hot-toast";
import { selectSavedIds, toggleSaved } from "../../store/savedSlice";
import style from "./HabitsCard.module.css";

export default function HabitsCard({ article }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const savedIds = useSelector(selectSavedIds);

  const isSaved = savedIds.includes(article.id);
  const date = article.date
    ? new Date(article.date).toLocaleDateString("uk-UA")
    : "";

  const handleView = () => navigate(`/articles/${article.id}`);

  const handleSave = () => {
   
    if (!isAuthenticated) {
      toast.error("Увійдіть, щоб зберегти статтю");
      navigate("/auth/login");
      return;
    }

    dispatch(toggleSaved({ userId: user.id, articleId: article.id }));
  };

  return (
    <article className={style.card}>
      <img
        src={article.image}
        alt={article.title}
        className={style.image}
        loading="lazy"
      />

      <div className={style.body}>
        <p className={style.category}>{article.category}</p>
        <h3 className={style.title}>{article.title}</h3>

        <div className={style.meta}>
          {article.author && <p className={style.author}>{article.author}</p>}
          <p className={style.info}>
            <span>{date}</span>
            <span aria-hidden="true">•</span>
            <span className={style.saves}>
              {article.rate}
              <BsBookmark />
            </span>
          </p>
        </div>

        <div className={style.actions}>
          <button type="button" className={style.viewBtn} onClick={handleView}>
            Переглянути статтю
          </button>
          <button
            type="button"
            className={`${style.saveBtn} ${isSaved ? style.saveBtnActive : ""}`}
            onClick={handleSave}
            aria-label={isSaved ? "Прибрати зі збережених" : "Зберегти статтю"}
            aria-pressed={isSaved}
          >
            {isSaved ? <BsBookmarkFill /> : <BsBookmark />}
          </button>
        </div>
      </div>
    </article>
  );
}
