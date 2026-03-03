'use client'
import { motion, AnimatePresence } from "motion/react"
import { useEffect, useState } from "react";
import { Cookie } from 'lucide-react'
import InteractiveIcon from "../components/interactiveIcon";

export default function Toast(props:any) {

    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        setTimeout(() => {
            setIsVisible(true);
        }, 3000);
        
        setTimeout(() => {
            setIsVisible(false);
        }, 8000);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
            <motion.div
            key="toast"
            variants={{
                up: {
                    y: "0%",
                    },
                down: {
                    y: "140%"
                    }
                }}

            initial={"down"}
            exit={"down"}
            animate={"up"}                
            transition={{ duration: 0.4, ease: [0.15, 0.18, 0.13, 1] }}
            className="flex gap-2.5 items-center py-2.5 pl-2.5 pr-14 bg-[var(--gray-50)] border border-[var(--gray-300)] rounded-xl fixed bottom-5 right-5 z-800"
            >
                {props.icon === "Cookie" && <Cookie size="20"/>}
                <div className="flex flex-col gap-0">
                    <p className="font-bold text-small">{props.title}</p>
                    {props.text && <p className="text-[var(--gray-600)] text-small">{props.text}</p>}
                </div>
                <div className="absolute top-1.5 right-1.5 cursor-pointer flex items-start justify-start" onClick={() => setIsVisible(false)}>
                    <InteractiveIcon theme={props.theme} inverse={true} rounded={true} type='X' small={true}/>
                </div>
            </motion.div>
            )}
            </AnimatePresence>
    )
}