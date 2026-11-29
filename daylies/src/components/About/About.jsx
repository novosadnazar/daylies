import style from "./About.module.css";
import { PiSneakerMove } from "react-icons/pi"; 
import { FaBalanceScale } from "react-icons/fa"; 
export default function About() {
    return (
      <div className={style.about}>
        <div className="container">
          <h2 className={style.aboutTitle}>
            Чому варто читати <br /> “Щоденці”?
          </h2>
          <div className={style.box}>
            <p className={style.aboutText}>
              У світі, де все крутиться надто швидко, важливо мати прості
              орієнтири. “Щоденці” допоможуть зосередитися на головному:
              звичках, що формують баланс, ефективність і внутрішню гармонію.
            </p>
            <ul className={style.aboutList}>
              <li className={style.aboutItem}>
                <PiSneakerMove className={style.icons} />
                <h3 className={style.aboutSubtitle}>Маленькі кроки щодня</h3>
                <p className={style.aboutDescription}>
                  Ми показуємо, як прості дії — від ранкового запису в нотатнику
                  до 10-хвилинної прогулянки — можуть змінювати життя.
                </p>
              </li>
              <li className={style.aboutItem}>
                <FaBalanceScale className={style.icons} />
                <h3 className={style.aboutSubtitle}>Баланс без стресу</h3>
                <p className={style.aboutDescription}>
                  Жодних виснажливих порад. Лише корисні практики, які легко
                  вплітаються у твій ритм і справді працюють.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
 }
