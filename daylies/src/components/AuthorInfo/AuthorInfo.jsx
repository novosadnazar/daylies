import style from "./AuthorInfo.module.css";

export default function AuthorInfo({ name, avatar, savedCount }) {
  const initial = name?.trim()?.[0]?.toUpperCase() ?? "?";

  return (
    <div className={style.author}>
      {avatar ? (
        <img src={avatar} alt={name || "Аватар"} className={style.avatar} />
      ) : (
        <span
          className={`${style.avatar} ${style.placeholder}`}
          aria-hidden="true"
        >
          {initial}
        </span>
      )}

      <div className={style.info}>
        <h1 className={style.name}>{name}</h1>
        <p className={style.saved}>Збережень: {savedCount}</p>
      </div>
    </div>
  );
}
