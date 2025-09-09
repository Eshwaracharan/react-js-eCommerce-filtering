import React from 'react'
import styles from "./pro.module.css"
import {AiFillStar} from 'react-icons/ai'
import {BsFillBagFill} from 'react-icons/bs'
import Card from './Card'
function Projucts({data}) {
  return (
    <section className={styles.card_con} >
      {data.map((val,id)=>(
        <Card img={val.img} title={val.title} prevPrice={val.prevPrice} newPrice={val.newPrice} key={id}/>
       ))}
    </section>
  )
}

export default Projucts