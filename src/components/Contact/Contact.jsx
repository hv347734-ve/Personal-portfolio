import React from 'react'
import './Contact.css'
import cont from "../../assets/cont.jpg"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
gsap.registerPlugin(ScrollTrigger)
import { ScrollTrigger } from 'gsap/all'
function Contact() {
   useGSAP(() => {
    gsap.from(".leftcontact", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: ".leftcontact",
        start: "top 80%",
        toggleActions: "restart none restart none",
        
      }
    });

    gsap.from("form", {
      x: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: "form",
        start: "top 80%",
        toggleActions: "restart none restart none",
        
      }
    });
  });
  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={cont} alt="" />
      </div>
      <div className="rightcontact"></div>
      <form action="https://formspree.io/f/mljrylqw" method='post'>
        <input name="Username" type="text" placeholder='Name' />
        <input name='Email' type="email" placeholder='email'/>
        <textarea name="message" id="textarea" placeholder='message me'></textarea>
        <input type="submit" id='btn' value="submit"/>
      </form>
    </div>
  )
}

export default Contact