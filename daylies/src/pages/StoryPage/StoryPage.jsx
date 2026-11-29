import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import toast from "react-hot-toast";

import { getArticleById, getArticles } from "../../api/articles";
import HabitsCardList from "../../components/HabitsCardList/HabitsCardList";
import { selectSavedIds, toggleSaved } from "../../store/savedSlice";

import style from "./StoryPage.module.css";

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("uk-UA");
};

export default function StoryPage() {
  const { articleNumber } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const savedIds = useSelector(selectSavedIds);

  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const loadArticle = async () => {
      setIsLoading(true);
      setError("");
      setArticle(null);
      setRelatedArticles([]);

      try {
        const data = await getArticleById(articleNumber);

        if (!isActive) return;

        if (!data) {
          setError("Статтю не знайдено.");
        } else {
          setArticle(data);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Не вдалося завантажити статтю.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadArticle();

    return () => {
      isActive = false;
    };
  }, [articleNumber]);

  
  useEffect(() => {
    let isActive = true;

    const loadRelatedArticles = async () => {
      if (!article) return;

      try {
        const data = await getArticles({
          offset: 0,
          limit: 100,
        });

        const related = data.items
          .filter((item) => String(item.id) !== String(article.id))
          .slice(0, 3);

        if (isActive) {
          setRelatedArticles(related);
        }
      } catch (err) {
        console.error("Помилка завантаження інших статей:", err);
      }
    };

    loadRelatedArticles();

    return () => {
      isActive = false;
    };
  }, [article]);


  const isSaved = article
    ? savedIds.some((id) => String(id) === String(article.id))
    : false;

  
  const handleSave = () => {
    if (!isAuthenticated || !user?.id) {
      toast.error("Увійдіть, щоб зберегти статтю");
      navigate("/auth/login");
      return;
    }

    dispatch(
      toggleSaved({
        userId: user.id,
        articleId: article.id,
      }),
    );

    toast.success(
      isSaved ? "Статтю видалено зі збережених" : "Статтю збережено",
    );
  };

 
  if (isLoading) {
    return (
      <section className={style.page} aria-live="polite" aria-busy="true">
        <div className={style.loader}>
          <span className={style.spinner}></span>
          <p>Завантаження статті...</p>
        </div>
      </section>
    );
  }

 
  if (error || !article) {
    return (
      <section className={style.page}>
        <div className={style.message}>
          <h1>{error || "Статтю не знайдено."}</h1>

          <Link to="/articles" className={style.backLink}>
            Повернутися до статей
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className={style.page}>
      <div className={style.container}>
        <header className={style.header}>
          <div className={style.heading}>
            <p className={style.category}>{article.category}</p>

            <h1 className={style.title}>{article.title}</h1>

            <p className={style.meta}>
              <strong>Автор статті</strong>
              <span>{article.author || "Автор не вказаний"}</span>
            </p>

            <p className={style.meta}>
              <strong>Опубліковано</strong>

              <time dateTime={article.date || undefined}>
                {formatDate(article.date)}
              </time>
            </p>
          </div>

          {article.image && (
            <img
              className={style.heroImage}
              src={article.image}
              alt={article.title}
            />
          )}
        </header>

        <div className={style.content}>
          <div className={style.description}>
            {(article.article || "")
              .split(/\n+/)
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={`${article.id}-${index}`}>{paragraph}</p>
              ))}
          </div>

          <aside className={style.saveCard}>
            <h2>Збережіть собі статтю</h2>

            <p>Вона буде доступна у вашому профілі у розділі збережене</p>

            <button
              type="button"
              className={style.saveButton}
              onClick={handleSave}
              aria-pressed={isSaved}
            >
              {isSaved ? <BsBookmarkFill /> : <BsBookmark />}

              {isSaved ? "Збережено" : "Зберегти"}
            </button>
          </aside>
        </div>

        <section className={style.relatedSection}>
          <h2 className={style.relatedTitle}>Популярні історії</h2>

          <HabitsCardList articles={relatedArticles} />
        </section>
      </div>
    </article>
  );
}
