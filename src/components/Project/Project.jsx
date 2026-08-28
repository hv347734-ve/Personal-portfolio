import React from 'react'
import './Project.css'
import Card from '../Card/Card'
import port from '../../assets/port.jpg'
import currency from '../../assets/currency.jpg'
import todo from '../../assets/todo.jpg'
import amzon from '../../assets/amzon.jpg'
import clock from '../../assets/clock.jpg'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
gsap.registerPlugin(ScrollTrigger)
import { ScrollTrigger } from 'gsap/all'
function Project() {
  useGSAP(() => {
    gsap.from("#para", {
      y: 100,
      opacity: 0,
      duration: 2,
      stagger: 0.3,

      scrollTrigger: {
        trigger: "#para",
        start: "top 80%",
        toggleActions: "restart none restart none",
        
      }
    });

    gsap.from(".slider", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: ".slider",
        start: "top 80%",
        toggleActions: "restart none restart none",
        
      }
    });
  });
  return (
    <div id="project">
      <h1 id='para'>2+ YEARS OF EXPRIENCED IN PROJECTS</h1>
      <div className="slider">
        <Card title="ANIMATED PORTFOLIO" image={port}/>
        <Card title="CURRENCY CONVERTOR" image={currency}/>
        <Card title="TO-DO APP" image={todo}/>
        <Card title="AMAZON CLONE" image={amzon}/>
        <Card title="DIGITAL CLOCK" image={clock}/>
      </div>
    </div>
  )
}


export default Project