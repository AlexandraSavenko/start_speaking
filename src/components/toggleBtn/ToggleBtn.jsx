import css from "./ToggleBtn.module.css";

export default function ToggleBtn({ value, onClick }) {
  return (
    <button
      className={`${css.toggleBtn} ${value ? css.true : css.false}`}
      onClick={onClick}
    >
      <div className={css.slider}>
        <svg className={css.icon}>
          <use href={`/icons.svg#icon-thumb-${value ? "up" : "down"}-svgrepo-com`}></use>
        </svg>
      </div>
    </button>
  );
}
