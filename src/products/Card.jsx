import React from 'react'
import styles from './pro.module.css'
import { AiFillStar } from "react-icons/ai";
import { BsFillBagFill } from "react-icons/bs";
function Card(props) {
  return (
    <section className={styles.card} key={props.id}>
            <img src={props.img} alt="show" />
            <div className={styles.card_det}>
              <h3 className={styles.card_title}>{props.title}</h3>
              <section className={styles.card_rev}>
                <AiFillStar className={styles.it_rat}/>
                <AiFillStar className={styles.it_rat}/>
                <AiFillStar className={styles.it_rat}/>
                <AiFillStar className={styles.it_rat}/>
                <span className={styles.crd_price}> 
                  <div className={styles.pr}>
                    <del>{props.prevPrice}</del>{props.newPrice}
                  </div>
                  <div className={styles.bag}>
                      <BsFillBagFill className={styles.bagioc}/>
                  </div>
                </span>
              </section>
            </div>
          </section>
  )
}

export default Card