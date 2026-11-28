import { NavLink } from "react-router-dom";
import { BsBookmark } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import style from "./Footer.module.css";
export default function Footer() {
  return (
    <>
      <footer className={style.footer}>
        <div className="container">
          <div className={style.box}>
            <NavLink to="/" end className={style.footerLogo}>
              <BsBookmark />
              <span>Щоденці</span>
            </NavLink>
            <div className={style.footerSocial}>
              <a href="https://www.facebook.com/" target="_blank">
                <FaFacebook />
              </a>
              <a href="https://www.instagram.com/" target="_blank">
                <FaInstagram />
              </a>
              <a href="https://x.com/" target="_blank">
                <FaXTwitter />
              </a>
              <a href="https://www.youtube.com/" target="_blank">
                <IoLogoYoutube />
              </a>
            </div>

            <nav className={style.footerNav}>
              <NavLink to="/" end className={style.footerNavLink}>
                Головна
              </NavLink>
              <NavLink to="/articles" className={style.footerNavLink}>
                Статті
              </NavLink>
              <NavLink to="/authors" className={style.footerNavLink}>
                Щоденці
              </NavLink>
            </nav>
          </div>
          <div className={style.footerLine}></div>
          <p className={style.footerCopyrigting}>
            &#169; 2025 Щоденці. Усі права захищені.
          </p>
        </div>
      </footer>
    </>
  );
}
