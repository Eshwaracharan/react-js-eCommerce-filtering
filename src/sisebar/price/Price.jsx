import React from 'react'
import styles from './price.module.css'
import Inp from '../../db/Inp'
function Price({fun}) {
  return (
      <div className={styles.ml}>
        <div className={styles.sb_ptitle}>
          <h2>Price</h2>
        </div>
        <div className={styles.sb_itm}>
          <Inp val="All" fun={fun}/>
          <Inp val="$0-$50" fun={fun}/>
          <Inp val="$50-$100" fun={fun}/>
          <Inp val="$100-$150" fun={fun}/>
          <Inp val="$150-Above" fun={fun}/>
        </div>
      </div>
    )
}

export default Price