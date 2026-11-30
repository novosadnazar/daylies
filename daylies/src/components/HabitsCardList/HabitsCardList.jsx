
import HabitsCard from "../HabitsCard/HabitsCard";
import style from "./HabitsCardList.module.css";

export default function HabitsCardList({ articles, showAll = false }) {
  if (!articles.length) return null;

  return (
    <ul className={style.list}>
      {articles.map((article) => (
        <li
          key={article.id}
          className={`${style.item} ${showAll ? style.itemAlways : ""}`}
        >
          <HabitsCard article={article} />
        </li>
      ))}
    </ul>
  );
}