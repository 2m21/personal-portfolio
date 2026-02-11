'use client'

import "../globals.css";
import TertiaryButton from "./tertiaryButton";
import SwitchModeIcon from "./switchModeIcon";
import HeaderButton from "./headerButton";
import { useScroll } from "motion/react";
import { motion } from "motion/react"

function Header (props: any) {

  const { scrollYProgress } = useScroll();

  const mainColorLight : string = '#0542FA';
  const mainColorDark : string = '#BEE31C';


    return (
      <header>
        <div className="flex flex-row justify-between background-dark w-full">
          <div className="flex flex-1 items-center justify-start px-4">
            <div className='h-full flex flex-row items-center gap-2 pr-3'>
              <div onClick={props.toggleLight}>
                <SwitchModeIcon inverse={props.theme} theme={props.theme} type='Sun'/>
              </div>
              <div onClick={props.toggleDark}>
                <SwitchModeIcon inverse={!props.theme} theme={props.theme} type='Moon'/>
              </div>
          </div>
          </div>
            <div className='flex flex-row gap-4 p-3 items-center justify-center'>
              <div className="md:flex m-0 p-0 hidden">
                <a href='#about'>
                  <TertiaryButton inverse={true} text='About'/>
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
          height: 4,
          backgroundColor: props.theme ? mainColorDark : mainColorLight,
        }}
        >
        </motion.div>
      </header>
    )
}

export default Header;