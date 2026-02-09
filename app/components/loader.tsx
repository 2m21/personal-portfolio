import "../globals.css";
import { motion } from "motion/react"
import { useState, useEffect } from 'react'

export default function Loader() {

    const [isVisible, setIsVisible] = useState(true);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const exitTimer = setTimeout(() => {
            setIsExiting(true);
        }, 1200)

        const removeTimer = setTimeout(() => {
            setIsVisible(false);
        }, 5000);

        return () => {
            clearTimeout(exitTimer);
            clearTimeout(removeTimer);
        }
    }, []);

    if(!isVisible) return null;

    return (
        <>
            <motion.div 
            initial={{y: 0}}
            animate={isExiting ? {y: -1000}: {y: 0}}
            transition={{
                duration: 0.5,
                scale: {type: "spring", visualDuration: 0.4, bounce: 0.7, stiffness: 800},
            }}
            style={{
                position: 'fixed',
                zIndex: '10000',
                height: '100%',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--main-500)'
            }}>
                <motion.div
                initial={{opacity: 0, scale: 0}}
                animate={{opacity: 1, scale: 1}}
                transition={{
                    duration: 0.3,
                    scale: {type: "spring", visualDuration: 0.2, bounce: 0.6},
                }}
                >
                    <img className="h-12" src='/new-logo-white.svg'/>
                </motion.div>
            </motion.div>
        </>
    );
}