import { useEffect } from "react";
import { BsX } from "react-icons/bs";
import style from "./ErrorModal.module.css";

export default function ErrorModal({
  title = "Помилка під час збереження",
  message,
  onClose,
}) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div className={style.overlay} onClick={onClose}>
      <div
        className={style.content}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="error-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={style.closeBtn}
          onClick={onClose}
          aria-label="Закрити"
        >
          <BsX />
        </button>

        <h2 className={style.title} id="error-modal-title">
          {title}
        </h2>
        {message && <p className={style.message}>{message}</p>}

        <button type="button" className={style.okBtn} onClick={onClose}>
          Закрити
        </button>
      </div>
    </div>
  );
}
