'use client'
import { useRef } from "react"
import { motion } from "motion/react"
import { useScroll, useTransform, MotionValue } from "motion/react"

interface TextScrollProps {
    value: string;
}

interface WordProps {
    children: any;
    range: number[];
    progress: MotionValue<number>;
}

export default function TextScroll({value}: TextScrollProps) {

    const element = useRef(null);
    const words = value.split(" ");

    const { scrollYProgress } = useScroll({
        target: element,
        offset: ['0.2 0.8', 'end 0.5'],
    });

    return (
        <div className="flex flex-col w-[100wv] px-[8vw] g-0 items-start text-scroll-background">
            <div className="h-[20vh]"></div>
            <p ref={element} className="flex flex-row flex-wrap">
                {words.map((word: string, index: number) => {
                    const start = index / words.length;
                    const end = start + (1 / words.length);
                    return <Word key={index} range={[start, end]} progress={scrollYProgress}>{word}</Word>
                })}
            </p>
            <div className="h-[10vh]"></div>
        </div>
    )
}

const Word = ({children, range, progress}: WordProps) => {
    const textOpacity = useTransform(progress, range, [0, 1]);
    return (
        <span className="relative">
            <motion.span 
                style={{opacity: textOpacity}}
                className="text-scroll-word px-[0.6vw] z-10">
                    {children}
            </motion.span>
            <span className="start-0 absolute text-scroll-shadow px-[0.6vw] z-0">{children}</span>
        </span>
        
    )
};