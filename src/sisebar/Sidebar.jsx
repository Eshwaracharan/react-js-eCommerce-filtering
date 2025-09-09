import React from 'react'
import styles from './side.module.css'
import Catagry from './Catagry/Catagry'
import Color from './Color/Color'
import Price from './price/Price'
function Sidebar({fun,fun1,fun2}) {
  return (
    <>
    <div className={styles.side}>
        <div className={styles.logo}>
            <h1 className={styles.hd}>🛒</h1>
        </div>
        <Catagry fun={fun}/>
        <Color fun={fun1}/>
        <Price fun={fun2}/>
    </div>
    </>
  )
}

export default Sidebar