import React from 'react'
import styles from './cat.module.css'
import Inp from '../../db/Inp'
function Catagry({fun}) {
  return (
    <div className={styles.cat}>
      <div className={styles.sb_title}>
        <h2>Category</h2>
      </div>
      <div className={styles.sb_itm}>
        <Inp val={"All"} fun={fun}/>
        <Inp val={"sneakers"} fun={fun}/>
        <Inp val={"flats"} fun={fun}/>
        <Inp val={"sandals"} fun={fun}/>
        <Inp val={"heels"} fun={fun}/>
      </div>
    </div>
  )
}

export default Catagry