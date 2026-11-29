import style from "./Hero.module.css";
import image from "../../assets/images/hero.webp";
export default function Hero() { 

    return (
      <div className={style.hero}>
        <div className="container">
          <h1 className={style.heroTitle}>
            Маленькі кроки — <br />
            великі зміни
          </h1>
          <img src={image} alt="hero-image" className={style.heroImg} />
          <p className={style.heroSubtitle}>
            “Щоденці” — це блог про корисні звички, баланс і продуктивність. Ми
            ділимося простими ідеями та практиками, які допоможуть тобі бути
            ефективнішим щодня без зайвого стресу
          </p>
          <button
            type="button"
            className={style.heroBtn}
            onClick={() =>
              document
                .getElementById("join")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Доєднатися
          </button>
        </div>
      </div>
    );
}
