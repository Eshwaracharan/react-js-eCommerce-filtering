import React from 'react'
import {FiHeart} from 'react-icons/fi'
import {AiOutlineShoppingCart,AiOutlineUserAdd} from 'react-icons/ai'
import styles from "./nav.module.css";
function Nav({val,fun}) {
  return (
    <nav className={styles.nav}>
      <div className={styles.nav_con}>
        <input type="text" name="serch" id="serch" placeholder='enter to search item' className={styles.search} value={val} onChange={fun} />
      </div>
      <div className={styles.prof}>
      <a href="#"><FiHeart className={styles.ion}/></a>
      <a href="#"><AiOutlineShoppingCart className={styles.ion}/></a>
      <a href="#"><AiOutlineUserAdd className={styles.ion}/></a>
      </div>
    </nav>
  )
}

export default Nav