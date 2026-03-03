'use client'

import "../globals.css";
import TertiaryButton from "./tertiaryButton";
import SwitchModeIcon from "./switchModeIcon";
import HeaderButton from "./headerButton";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useState, useRef } from 'react'
import { motion } from "motion/react"

function Header (props: any) {

  const { scrollY } = useScroll();
  const [isHidden, setIsHidden] = useState(false);
  const lastYRef = useRef(0);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const yDifference = y - lastYRef.current;
    if (Math.abs(yDifference) > 50) {
      setIsHidden(yDifference > 0);

      lastYRef.current = y;
    }
  });

    return (
      <motion.header 
      id="header"
      animate={isHidden ? "hidden" : "visible"}
      variants={{
        hidden: {
          y:"-100%",
        },
        visible: {
          y:"20%",
        },
      }}
      transition={{ duration: 0.25, ease: [0.15, 0.18, 0.13, 1] }}
      className="flex flex-col fixed z-997 justify-center items-end w-full px-4">
        <div className="flex w-full justify-between items-center">
          <div className="w-fit h-fit py-2 mr-auto">
            <img className="h-8" src={props.theme ? "/new-logo-white.svg" : "/new-logo-black.svg"}/>
          </div>
          <div className='flex gap-2 p-2 items-center justify-between bg-[var(--gray-50)] border border-[var(--gray-300)] rounded-[var(--radius-large)] h-fit'>
            <div className="flex gap-1 mr-20 items-center justify-start border border-[var(--gray-300)] rounded-[var(--radius-small)]">
              <div onClick={props.toggleLight}>
                <SwitchModeIcon inverse={props.theme} theme={props.theme} type='Sun'/>
              </div>
              <div onClick={props.toggleDark}>
                <SwitchModeIcon inverse={!props.theme} theme={props.theme} type='Moon'/>
              </div>
          </div>
            <div className="flex gap-3 items-center">
              <a className="z-2" href="https://github.com/2m21" target="_blank">
                <TertiaryButton inverse={false} text='GitHub'/>
              </a>
              <a className="flex items-center justify-between" href='#projects'>
                <HeaderButton theme={props.theme} text='Projects' icon='Code'/>
              </a>
            </div>
          </div>
        </div>
      </motion.header>
    )
}

export default Header;