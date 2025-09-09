
import styles from '../sisebar/Catagry/cat.module.css'

function Inp({val,fun}) {
  return (
    <label className={styles.sb_label}>
      <input type="radio" name="test" value={val} onClick={fun}/>
      <span className={styles.checkmark}></span>{val}
    </label>
  )
}
export default Inp
