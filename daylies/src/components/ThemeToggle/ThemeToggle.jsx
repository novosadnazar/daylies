import { useDispatch, useSelector } from "react-redux";
import { BsMoonStars, BsSun } from "react-icons/bs";
import { selectTheme, toggleTheme } from "../../store/themeSlice";
import style from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const isDark = useSelector(selectTheme) === "dark";

  return (
    <button
      type="button"
      className={style.toggle}
      onClick={() => dispatch(toggleTheme())}
      aria-label={isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
      title={isDark ? "Світла тема" : "Темна тема"}
    >
      {isDark ? <BsSun /> : <BsMoonStars />}
    </button>
  );
}
