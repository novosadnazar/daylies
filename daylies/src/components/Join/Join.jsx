import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import style from "./Join.module.css";

const PROFILE_PATH = "/profile";
const REGISTER_PATH = "/auth/register";

export default function Join() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(isAuthenticated ? PROFILE_PATH : REGISTER_PATH);
  };

  return (
    <section id="join" className={style.join}>
      <div className="container">
        <div className={style.joinBcg}>
          <h2 className={style.joinTitle}>
            Ставай частиною спільноти корисних звичок
          </h2>
          <p className={style.joinSubtitle}>
            Приєднуйся до “Щоденців” — людей, які щодня роблять маленькі кроки
            до здоров’я, продуктивності та балансу. Ділися своїм досвідом і
            надихай інших на зміни.
          </p>
          <button type="button" className={style.joinBtn} onClick={handleClick}>
            Розпочати сьогодні
          </button>
        </div>
      </div>
    </section>
  );
}
