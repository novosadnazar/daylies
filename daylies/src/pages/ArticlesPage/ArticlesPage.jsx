import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { ALL_CATEGORIES } from "../../api/articles";
import {
  fetchCatalog,
  selectCatalogCategory,
  selectCatalogError,
  selectCatalogHasMore,
  selectCatalogInitialized,
  selectCatalogItems,
  selectCatalogLoading,
  setCategory,
} from "../../store/catalogSlice";
import HabitsCardList from "../../components/HabitsCardList/HabitsCardList";
import style from "./ArticlesPage.module.css";


const FIRST_LIMIT_DESKTOP = 9;
const FIRST_LIMIT_COMPACT = 8;
const LOAD_MORE_STEP = 3;

const getFirstLimit = () =>
  window.matchMedia("(min-width: 1440px)").matches
    ? FIRST_LIMIT_DESKTOP
    : FIRST_LIMIT_COMPACT;


const FILTERS = [
  { value: ALL_CATEGORIES, label: "Всі статті" },
  { value: "Продуктивність", label: "Продуктивність" },
  { value: "Здоров’я", label: "Здоров’я" },
  { value: "Особистісний розвиток", label: "Особистісний розвиток" },
  { value: "Відпочинок і сон", label: "Відпочинок і сон" },
  { value: "Харчування", label: "Харчування" },
  { value: "Соціальні звички", label: "Соціальні звички" },
  { value: "Екологічні звички", label: "Екологічні звички" },
  { value: "Фінанси", label: "Фінанси" },
];

export default function ArticlesPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCatalogItems);
  const isInitialized = useSelector(selectCatalogInitialized);
  const hasMore = useSelector(selectCatalogHasMore);
  const category = useSelector(selectCatalogCategory);
  const isLoading = useSelector(selectCatalogLoading);
  const error = useSelector(selectCatalogError);


  useEffect(() => {
    if (!isInitialized) {
      dispatch(fetchCatalog({ offset: 0, limit: getFirstLimit(), category }));
    }
  }, [dispatch, isInitialized, category]);


  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const handleCategory = (value) => {
    if (value !== category) dispatch(setCategory(value));
  };

  
  const handleLoadMore = () =>
    dispatch(
      fetchCatalog({ offset: items.length, limit: LOAD_MORE_STEP, category }),
    );

  return (
    <section className={style.articles}>
      <div className="container">
        <h1 className={style.title}>Статті</h1>

        <ul className={style.filters}>
          {FILTERS.map(({ value, label }) => (
            <li key={value}>
              <button
                type="button"
                className={`${style.filterBtn} ${
                  value === category ? style.filterBtnActive : ""
                }`}
                onClick={() => handleCategory(value)}
                aria-pressed={value === category}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {isLoading && items.length === 0 && (
          <p className={style.status}>Завантаження...</p>
        )}
        <HabitsCardList articles={items} />

     
        {items.length > 0 && hasMore && (
          <button
            type="button"
            className={style.moreBtn}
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