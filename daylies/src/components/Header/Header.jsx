import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { BsBookmark, BsBoxArrowRight, BsList, BsX } from "react-icons/bs";
import { clearUser } from "../../store/authSlice";
import { logout } from "../../api/auth";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import style from "./Header.module.css";

const getNavLinkClass = ({ isActive }) =>
  isActive ? `${style.headerLink} ${style.activeLink}` : style.headerLink;

const getMobileLinkClass = ({ isActive }) =>
  isActive ? `${style.mobileLink} ${style.activeLink}` : style.mobileLink;

const getAuthBtnClass = ({ isActive }, variantClass) =>
  [style.authBtn, variantClass, isActive ? style.activeAuth : ""]
    .filter(Boolean)
    .join(" ");

export default function Header() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const handleConfirmLogout = () => {
    logout();
    dispatch(clearUser());
    setIsModalOpen(false);
    closeMenu();
  };

  useEffect(() => {
    if (!isMenuOpen && !isModalOpen) return;

    const desktop = window.matchMedia("(min-width: 1440px)");
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      if (isModalOpen) setIsModalOpen(false);
      else setIsMenuOpen(false);
    };
    const onDesktop = (e) => {
      if (e.matches) setIsMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [isMenuOpen, isModalOpen]);

  const logo = (
    <NavLink to="/" end className={style.headerLogo} onClick={closeMenu}>
      <BsBookmark />
      <span>Щоденці</span>
    </NavLink>
  );

  const userBlock = (
    <div className={style.userBlock}>
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt={user.name || "Аватар користувача"}
          className={style.avatar}
        />
      ) : (
        <span className={style.avatar} aria-hidden="true" />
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
  );

  const authButtons = (
    <div className={style.authGroup}>
      <NavLink
        to="/auth/login"
        className={(props) => getAuthBtnClass(props, style.loginBtn)}
        onClick={closeMenu}
      >
        Вхід
      </NavLink>
      <NavLink
        to="/auth/register"
        className={(props) => getAuthBtnClass(props, style.registerBtn)}
        onClick={closeMenu}
      >
        Реєстрація
      </NavLink>
    </div>
  );

  return (
    <header className={style.header}>
      <div className={`container ${style.headerInner}`}>
        {logo}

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
                <NavLink
                  to="/new-article"
                  className={(props) =>
                    getAuthBtnClass(props, style.registerBtn)
                  }
                >
                  Опублікувати статтю
                </NavLink>
              </>
            )}
          </nav>

          <ThemeToggle />

          {isAuthenticated ? userBlock : authButtons}
        </div>

        <div className={style.compactActions}>
          {isAuthenticated && (
            <NavLink
              to="/new-article"
              className={(props) =>
                `${getAuthBtnClass(props, style.registerBtn)} ${style.tabletPublish}`
              }
            >
              Опублікувати історію
            </NavLink>
          )}

          <ThemeToggle />

          <button
            type="button"
            className={style.burgerBtn}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Відкрити меню"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <BsList />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className={style.mobileMenu} id="mobile-menu">
          <div className={`container ${style.headerInner}`}>
            {logo}
            <div className={style.compactActions}>
              <ThemeToggle />
              <button
                type="button"
                className={style.burgerBtn}
                onClick={closeMenu}
                aria-label="Закрити меню"
              >
                <BsX />
              </button>
            </div>
          </div>

          <nav className={style.mobileNav}>
            <NavLink
              to="/"
              end
              className={getMobileLinkClass}
              onClick={closeMenu}
            >
              Головна
            </NavLink>
            <NavLink
              to="/articles"
              className={getMobileLinkClass}
              onClick={closeMenu}
            >
              Історії
            </NavLink>
            <NavLink
              to="/authors"
              className={getMobileLinkClass}
              onClick={closeMenu}
            >
              Щоденці
            </NavLink>
            {isAuthenticated && (
              <NavLink
                to="/profile"
                className={getMobileLinkClass}
                onClick={closeMenu}
              >
                Мій Профіль
              </NavLink>
            )}
          </nav>

          <div className={style.mobileBottom}>
            {isAuthenticated ? (
              <>
                <NavLink
                  to="/new-article"
                  className={(props) =>
                    getAuthBtnClass(props, style.registerBtn)
                  }
                  onClick={closeMenu}
                >
                  Опублікувати статтю
                </NavLink>
                {userBlock}
              </>
            ) : (
              authButtons
            )}
          </div>
        </div>
      )}

      {isModalOpen && (
        <div
          className={style.modalOverlay}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className={style.modalContent}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={style.closeBtn}
              onClick={() => setIsModalOpen(false)}
              aria-label="Закрити"
            >
              <BsX />
            </button>

            <h2 className={style.modalTitle} id="logout-title">
              Ви точно хочете вийти?
            </h2>
            <p className={style.modalSubtitle}>Ми будемо сумувати за вами!</p>

            <div className={style.modalButtons}>
              <button
                type="button"
                className={style.cancelBtn}
                onClick={() => setIsModalOpen(false)}
              >
                Відмінити
              </button>
              <button
                type="button"
                className={style.confirmBtn}
                onClick={handleConfirmLogout}
              >
                Вийти
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
