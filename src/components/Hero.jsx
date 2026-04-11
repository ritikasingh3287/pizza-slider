import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Hero.css";

const pizza = [
  { 
    name: "Pepperoni", 
    img: process.env.PUBLIC_URL + "/images/pizza1.png",
    leftImg: process.env.PUBLIC_URL + "/images/pizza1-1.png",
    rightImg: process.env.PUBLIC_URL + "/images/pizza1-2.png",
    leftStyle: { width: "580px", height: "550px", top: "-30px", left: "-120px", rotate: "-15deg" },
    rightStyle: { width: "580px", height: "550px", top: "-30px", right: "-100px", rotate: "12deg" },
    title: "Classic Pepperoni Pizza",
    description: "A timeless favorite with crispy pepperoni, mozzarella, and a rich tomato base.",
    background: "radial-gradient(circle at center, #000 0%, #000 100%)"
  },

  { 
    name: "Spinach", 
    img: process.env.PUBLIC_URL + "/images/pizza2.png",
    leftImg: process.env.PUBLIC_URL + "/images/pizza2-1.png",
    rightImg: process.env.PUBLIC_URL + "/images/pizza2-2.png",
    leftStyle: { width: "680px", height: "490px", top: "10px", left: "-190px", rotate: "-15deg" },
    rightStyle: { width: "680px", height: "580px", top: "-60px", right: "-190px", rotate: "-12deg" },
    title: "Savory Spinach Pizza",
    description: "Fresh spinach layered with creamy mozzarella and herbs.",
    background: "radial-gradient(circle at center, #000 0%, #000 100%)"
  },

  { 
    name: "Paneer", 
    img: process.env.PUBLIC_URL + "/images/pizza3.png",
    leftImg: process.env.PUBLIC_URL + "/images/pizza3-1.png",
    rightImg: process.env.PUBLIC_URL + "/images/pizza3-2.png",
    leftStyle: { width: "600px", height: "550px", top: "-100px", left: "-100px", rotate: "-15deg" },
    rightStyle: { width: "600px", height: "520px", top: "-100px", right: "-170px", rotate: "12deg" },
    title: "Paneer Tikka Pizza",
    description: "Smoky paneer cubes with spices and cheese.",
    background: "radial-gradient(circle at center, #000 0%, #000 100%)"
  },

  { 
    name: "Margherita", 
    img: process.env.PUBLIC_URL + "/images/pizza4.png",
    leftImg: process.env.PUBLIC_URL + "/images/pizza4-1.png",
    rightImg: process.env.PUBLIC_URL + "/images/pizza4-2.png",
    leftStyle: { width: "550px", height: "520px", top: "-80px", left: "-120px", rotate: "-15deg" },
    rightStyle: { width: "550px", height: "520px", top: "-70px", right: "-90px", rotate: "12deg" },
    title: "Classic Margherita Pizza",
    description: "Fresh mozzarella, tomato sauce, and basil.",
    background: "radial-gradient(circle at center, #000 0%, #000 100%)"
  },

  { 
    name: "Veggie", 
    img: process.env.PUBLIC_URL + "/images/pizza5.png",
    leftImg: process.env.PUBLIC_URL + "/images/pizza5-1.png",
    rightImg: process.env.PUBLIC_URL + "/images/pizza5-2.png",
    leftStyle: { width: "590px", height: "500px", top: "-20px", left: "-120px", rotate: "-15deg" },
    rightStyle: { width: "590px", height: "500px", top: "-20px", right: "-170px", rotate: "12deg" },
    title: "Veggie Delight Pizza",
    description: "Fresh vegetables with melted cheese.",
    background: "radial-gradient(circle at center, #000 0%, #000 100%)"
  },

  { 
    name: "BBQ Chicken", 
    img: process.env.PUBLIC_URL + "/images/pizza6.png",
    leftImg: process.env.PUBLIC_URL + "/images/pizza6-1.png",
    rightImg: process.env.PUBLIC_URL + "/images/pizza6-2.png",
    leftStyle: { width: "650px", height: "500px", top: "20px", left: "-160px", rotate: "-7deg" },
    rightStyle: { width: "650px", height: "500px", top: "20px", right: "-160px", rotate: "-22deg" },
    title: "Smoky BBQ Chicken Pizza",
    description: "BBQ chicken with smoky sauce and cheese.",
    background: "radial-gradient(circle at center, #000 0%, #000 100%)"
  },

  { 
    name: "Pineapple", 
    img: process.env.PUBLIC_URL + "/images/pizza7.png",
    leftImg: process.env.PUBLIC_URL + "/images/pizza7-1.png",
    rightImg: process.env.PUBLIC_URL + "/images/pizza7-2.png",
    leftStyle: { width: "500px", height: "450px", top: "20px", left: "-80px", rotate: "-30deg" },
    rightStyle: { width: "500px", height: "450px", top: "-20px", right: "-80px", rotate: "12deg" },
    title: "Hawaiian Pineapple Pizza",
    description: "Sweet pineapple with savory flavors.",
    background: "radial-gradient(circle at center, #000 0%, #000 100%)"
  }
];
  
  
  
const Hero = () => {
  const steps = 7; 
 
    const stepRad = Math.PI / steps;      

  const [stepIndex, setStepIndex] = useState(0);
  const [rotation, setRotation]   = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const radius = 500;
  const offset = 80 / radius;                     
  const startAngle = Math.PI + offset;
  const angle = startAngle + stepIndex * stepRad;

  const move = (dir) => {
    const dirSign = dir === "right" ? 1 : -1;
    setStepIndex(prev => (prev + dirSign + steps) % steps);
    setRotation(prev => prev + (dirSign * 90));

    setTimeout(() => {
      setActiveIndex(prev =>
        (prev + dirSign + pizza.length) % pizza.length
      );
    }, 300);
  };

  return (
    <div 
 className="hero"
  >
       <motion.div
    className="hero-bg"
    animate={{ background: pizza[activeIndex].background }}
    transition={{ duration: 1, ease: "easeInOut" }}
  />
<motion.img
  key={pizza[activeIndex].leftImg}
  src={pizza[activeIndex].leftImg}
  alt=""
  className="left-side"
  style={{
    position: "absolute",
    left: pizza[activeIndex].leftStyle.left,
    width: pizza[activeIndex].leftStyle.width,
    height: pizza[activeIndex].leftStyle.height,
    rotate: pizza[activeIndex].leftStyle.rotate,
  }}
  initial={{ top: "-200px", opacity: 0 }}
  animate={{ top: pizza[activeIndex].leftStyle.top, opacity: 0.5 }}
  exit={{ top: "-200px", opacity: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
/>

<motion.img
  key={pizza[activeIndex].rightImg}
  src={pizza[activeIndex].rightImg}
  alt=""
  className="right-side"
  style={{
    position: "absolute",
    right: pizza[activeIndex].rightStyle.right,
    width: pizza[activeIndex].rightStyle.width,
    height: pizza[activeIndex].rightStyle.height,
    rotate: pizza[activeIndex].rightStyle.rotate,
  }}
  initial={{ top: "-200px", opacity: 0 }}
  animate={{ top: pizza[activeIndex].rightStyle.top, opacity: 0.5 }}
  exit={{ top: "-200px", opacity: 0 }}
  transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
/>




      <div className="hero-content">
        <div className="hero-text">
          <motion.h1
            key={pizza[activeIndex].title}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4 }}
          >
            {pizza[activeIndex].title}
          </motion.h1>
          <motion.p
            key={pizza[activeIndex].description}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {pizza[activeIndex].description}
          </motion.p>
        </div>

        <div className="circular-slider">
          <div className="circle outer-circle">
            <div className="circle inner-circle">
              <motion.div
                className="center-image"
                animate={{ rotate: rotation }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <img
                  src={pizza[activeIndex].img}
                  alt={pizza[activeIndex].name}
                />
              </motion.div>
            </div>

            <div
              className="moving-ball"
              style={{
                transform: `rotate(${(angle * 180) / Math.PI}deg) translate(${radius - 10}px)`
              }}
            />
          </div>

          <div className="circle-text">
            <svg viewBox="0 0 1100 1200" width="100%" height="100%">
              <defs>
                <path
                  id="circlePath"
                  d="M600,600 m-550,0 a500,500 0 1,1 1000,0 a500,500 0 1,1 -1000,0"
                />
              </defs>
              <text fill="white" fontSize="24" letterSpacing="8">
                <textPath href="#circlePath" startOffset="50%">
                  {pizza.map((pizz) => ` • ${pizz.name.toUpperCase()} `).join("")}
                </textPath>
              </text>
            </svg>
          </div>

        <button className="arrow left"  onClick={() => move('left')}>←</button>
        <button className="arrow right"  onClick={() => move('right')} >→</button>

        </div>
      </div>
      
    </div>
  );
};

export default Hero;