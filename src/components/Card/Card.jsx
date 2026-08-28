import React from 'react'
import "./Card.css"
import mern from "../../assets/mern.jpg"
import java from "../../assets/java.jpg"
import currency from '../../assets/currency.jpg'
import todo from '../../assets/todo.jpg'
import amzon from '../../assets/amzon.jpg'
import clock from '../../assets/clock.jpg'
import dsa from "../../assets/dsa.jpg"
import port from "../../assets/port.jpg"
function Card({title,image}) {
  return (
    <div className='card'>
        <h1>{title}</h1>
        <div className="hovercard">
            <img src={image} alt=''/>
        </div>
    </div>
  )
}

export default Card