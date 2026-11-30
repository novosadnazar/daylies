import style from "./ProfileTabs.module.css";

export default function ProfileTabs({ tabs, active, onChange }) {
  return (
    <div className={style.tabs} role="tablist">
      {tabs.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          role="tab"
          aria-selected={value === active}
          className={`${style.tab} ${value === active ? style.tabActive : ""}`}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
