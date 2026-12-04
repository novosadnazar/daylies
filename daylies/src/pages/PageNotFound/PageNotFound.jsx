import { Link } from "react-router-dom";
import style from "./PageNotFound.module.css";

export default function PageNotFound() { 

    return (
        <div className="container">
            <h1 className={style.title}>404</h1>
            <h2 className={style.titleError}>Сторінку не знайдено</h2>
            <p className={style.textError}>Можливо ви перейшли на недійсну сторінку</p>
            <Link to="/" className={style.linkError}>Повернутися на головну</Link>
        </div>
    )
}