'use client'

import "../globals.css";
import TertiaryButton from "./tertiaryButton";
import SwitchModeIcon from "./switchModeIcon";
import HeaderButton from "./headerButton";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useState, useRef } from 'react'
import { motion } from "motion/react"
import { ArrowLeft } from 'lucide-react'

function Header (props: any) {

  const { scrollYProgress, scrollY } = useScroll();
  const [isHidden, setIsHidden] = useState(false);
  const lastYRef = useRef(0);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const yDifference = y - lastYRef.current;
    if (Math.abs(yDifference) > 50) {
      setIsHidden(yDifference > 0);

      lastYRef.current = y;
    }
  });

  const mainColorLight : string = '#0542FA';
  const mainColorDark : string = '#BEE31C';
  const grayColorLight : string = '#575653';
  const grayColorDark : string = '#878580';


    return (
      <motion.header 
      id="header"
      animate={isHidden ? "hidden" : "visible"}
      variants={{
        hidden: {
          y:"-93%",
        },
        visible: {
          y:"0%",
        },
      }}
      transition={{ duration: 0.1 }}
      className="flex flex-col gap-0 fixed top-0 w-full z-997">
        <div className="flex flex-row items-center justify-center background-light w-full border-b p-2.5">
          <div className="flex flex-1 items-center justify-start">
            <div className='h-full flex flex-row items-center gap-2 pr-3'>
              <div onClick={props.toggleLight}>
                <SwitchModeIcon inverse={props.theme} theme={props.theme} type='Sun'/>
              </div>
              <div onClick={props.toggleDark}>
                <SwitchModeIcon inverse={!props.theme} theme={props.theme} type='Moon'/>
              </div>
              <div id="switch-text" className="hidden md:flex flex-row gap-2 items-center pl-2">
                <ArrowLeft size='16' color={props.theme ? grayColorLight : grayColorDark}/>
                <p className="make-text-light-gray text-small mono-italic-text font-bold">Change theme here</p>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center"> 
            <img className='h-8 w-fit' src={props.theme ? '/new-logo-green.svg' : '/new-logo-black.svg'}/>
          </div>
          <div className='flex flex-1 flex-row gap-2 items-center justify-end'>
            <div className="md:flex m-0 p-0 hidden">
              <a href='#about'>
                <TertiaryButton inverse={false} text='About'/>
              </a>
            </div>
            <a href='#projects'>
              <HeaderButton theme={props.theme} text='Projects' icon='Code'/>
            </a>
          </div>
        </div>
        <motion.div
        style={{
          scaleX: scrollYProgress,
          originX: 0,
          left: 0,
          top: 0,
          height: 5,
          backgroundColor: props.theme ? mainColorDark : mainColorLight,
        }}
        >
        </motion.div>
      </motion.header>
    )
}

export default Header;