import css from './CheckBtn.module.css'

export default function CheckBtn({value, onClick}) {
  return (
    <button className={css.checkBtn} onClick={onClick}>{value}</button>
  )
}
