import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { BsBookmark, BsBoxArrowRight } from "react-icons/bs";
import { clearUser } from "../../store/authSlice";
import style from "./Header.module.css";

const getNavLinkClass = ({ isActive }) =>
  isActive ? `${style.headerLink} ${style.activeLink}` : style.headerLink;

const getAuthBtnClass = ({ isActive }, variantClass) =>
  [style.authBtn, variantClass, isActive ? style.activeAuth : ""]
    .filter(Boolean)
    .join(" ");

export default function Header() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConfirmLogout = () => {
    dispatch(clearUser());
    setIsModalOpen(false);
  };

  return (
    <header className={style.header}>
      <div className={`container ${style.headerInner}`}>
        <NavLink to="/" end className={style.headerLogo}>
          <BsBookmark />
          <span>Щоденці</span>
        </NavLink>

        <div className={style.headerRight}>
          <nav className={style.headerNav}>
            <NavLink to="/" end className={getNavLinkClass}>
              Головна
            </NavLink>
            <NavLink to="/articles" className={getNavLinkClass}>
              Статті
            </NavLink>
            <NavLink to="/authors" className={getNavLinkClass}>
              Щоденці
            </NavLink>

            {isAuthenticated && (
              <>
                <NavLink to="/profile" className={getNavLinkClass}>
                  Мій Профіль
                </NavLink>
                <NavLink to="/new-article" className={getNavLinkClass}>
                  Опублікувати статтю
                </NavLink>
              </>
            )}
          </nav>

          {isAuthenticated ? (
            <div className={style.userBlock}>
              {user?.avatar && (
                <img
                  src={user.avatar}
                  alt={user.name || "Аватар користувача"}
                  className={style.avatar}
                />
              )}
              <span className={style.userName}>{user?.name}</span>

              <button
                type="button"
                className={style.logoutBtn}
                onClick={() => setIsModalOpen(true)}
                aria-label="Вийти з системи"
              >
                <BsBoxArrowRight />
              </button>
            </div>
          ) : (
            <div className={style.authGroup}>
              <NavLink
                to="/auth/login"
                className={(props) => getAuthBtnClass(props, style.loginBtn)}
              >
                Вхід
              </NavLink>
              <NavLink
                to="/auth/register"
                className={(props) => getAuthBtnClass(props, style.registerBtn)}
              >
                Реєстрація
              </NavLink>
            </div>
          )}
        </div>
      </div>

      {/* Тут підключаєш ConfirmationModal з передачею handleConfirmLogout */}
    </header>
  );
}
