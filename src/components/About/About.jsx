import React from 'react'
import './About.css'
import Card from '../Card/Card'
import mern from "../../assets/mern.jpg"
import java from "../../assets/java.jpg"
import dsa from "../../assets/dsa.jpg"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)
function About() {
  useGSAP(() => {
    gsap.from(".circle", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: ".circle",
        start: "top 60%",
        toggleActions: "restart none restart none",
        
      }
    });

    gsap.from(".line", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: ".line",
        start: "top 60%",
        toggleActions: "restart none restart none",
        
      }
    });


    gsap.from(".aboutdetails h1", {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: ".aboutdetails",
        start: "top 60%",
        
        toggleActions: "play reverse play reverse"
      }
    });

    gsap.from(".aboutdetails li", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: ".aboutdetails",
        start: "top 60%",
        
      }
    });

    gsap.from(".rightabout ", {
      x: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,

      scrollTrigger: {
        trigger: ".rightabout",
        start: "top 60%",
        toggleActions: "restart none restart none",
        
      }
    });
  })
  return (
    <div id="about">
      <div className="leftabout">

        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>

        <div className="aboutdetails">
          <div className="about">
            <h1>About Me</h1>
            <ul>
              <li><span>NAME</span>:HIMANSHU VERMA</li>
              <li><span>EMAIL</span>:himanshu@example.com</li>
              <li><span>PHONE</span>:123-456-7890</li>
              <li><span>LANGUAGE</span>: English, Hindi</li>
            </ul>
          </div>

          <div className="eduction">
            <h1>EDUCATION</h1>
            <ul>
              <li><span>DEGREE</span>:B.Tech</li>
              <li><span>BRANCH</span>:Information Technology</li>
              <li><span>INSTITUTION</span>:ARYA COLLEGE OF ENGINEERING AND TECHNOLOGY</li>
            </ul>
          </div>

          <div className="skills">
            <h1>SKILLS</h1>
            <ul>
              <li><span>PROGRAMMING LANGUAGES</span>: Python, Java, C++</li>
              <li><span>FRAMEWORKS</span>: React, Node.js</li>
              <li><span>TOOLS</span>: Git, Docker</li>
            </ul>
          </div>

        </div>
      </div>
      <div className="rightabout">
        <Card title="MERN STACK WEB DEVELOPER" image={mern} />
        <Card title="Java" image={java} />
        <Card title="DSA" image={dsa} />
      </div>
    </div>

  )
}

export default About