import React from 'react'
import styles from './col.module.css'
import Inp from '../../db/Inp'
function Color({fun}) {
  return (
    <div className={styles.cat}>
      <div className={styles.sb_ctitle}>
        <h2>Color</h2>
      </div>
      <div className={styles.sb_itm}>
        <Inp val="All" fun={fun}/>
        <Inp val="Black" fun={fun}/>
        <Inp val="Blue" fun={fun}/>
        <Inp val="Red" fun={fun}/>
        <Inp val="White" fun={fun}/>
        <Inp val="Green" fun={fun}/>
      </div>
    </div>
  )
}

export default Color