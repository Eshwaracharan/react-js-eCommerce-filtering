import React from 'react'
import styles from './rec.module.css'
function Recomend({fun}) {
  return (
    <div className={styles.rec}>
      <h2 className={styles.hed}>Recommend</h2>
      <div className={styles.but_con}>
        <button className={styles.but} onClick={()=>{fun("")}}>Allproducts</button>
        <button className={styles.but} onClick={()=>{fun("Nike")}}>Nike</button>
        <button className={styles.but} onClick={()=>{fun("Adidas")}}>Adidas</button>
        <button className={styles.but} onClick={()=>{fun("Puma")}}>Puma</button>
        <button className={styles.but} onClick={()=>{fun("Vans")}}>Vans</button>
      </div>
    </div>
  )
}

export default Recomend