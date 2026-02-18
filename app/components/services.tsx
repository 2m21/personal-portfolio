import ProjectTitle from "./projectTitle"
import {ArrowLeft, X, Eye, EyeOff} from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from "motion/react"

export default function Services() {

    const [isVisible1, setIsVisible1] = useState(false);
    const [isVisible2, setIsVisible2] = useState(false);
    const [isVisible3, setIsVisible3] = useState(false);

    useEffect(() => {
        if (isVisible1) {
            setIsVisible2(false);
            setIsVisible3(false);
        }
    }, [isVisible1]);

        useEffect(() => {
        if (isVisible2) {
            setIsVisible1(false);
            setIsVisible3(false);
        }
    }, [isVisible2]);

        useEffect(() => {
        if (isVisible3) {
            setIsVisible1(false);
            setIsVisible2(false);
        }
    }, [isVisible3]);

    return(
        <div id="about" className="pt-[10vh] pb-[30vh]">
            <ProjectTitle text="About"/>
            <div className="px-[3vw] flex flex-col items-start gap-10">
                <motion.div
                id="service-box"
                animate={isVisible1 ? "open" : "close"}
                variants={{
                    open: {
                        height: "fit-content",
                    },
                    close: {
                        height: "10vh"
                    },
                }}
                transition={{height: {duration: 0.1}, x: {duration: 0.1}}}
                whileHover={{x: 10}}
                onClick={() => setIsVisible1(set => !set)}
                whileTap={{scale: 0.99}}
                className={isVisible1 ? "service-box-active" : "service-box"}>
                    <div id="service-title" className={isVisible1 ? "service-title-active" : "service-title"}>
                        <h2 className="text-h5 md:text-h3">Web Design</h2>
                        <div id="service-title-arrow">
                            {!isVisible1 &&
                            <ArrowLeft size='24'/>
                            }
                            {isVisible1 &&
                            <X size='24'/>
                            }
                        </div>
                    </div>
                    <div className="services-pop-hover">
                        <p className="text-small mono-italic-text">{isVisible1 ? "Click to close" : "Click to open"}</p>
                        {isVisible1 && 
                            <EyeOff size='16'/>
                        }
                        {!isVisible1 && 
                            <Eye size='16'/>
                        }
                    </div>
                    <motion.div
                    animate={isVisible1 ? "open" : "close"}
                    variants={{
                        open: {
                            y: "0",
                            opacity: 1,
                        },
                        close: {
                            y: "10px",
                            opacity: 0,
                        },
                    }}
                    transition={{
                        y: {duration: 0.2, delay: 0.05},
                        opacity: {duration: 0.1, delay: 0},
                    }}
                    className="service-opener">
                        <p className="text-h6 font-regular text-[var(--gray-700)] w-full md:w-[60%] pb-4">Designing & developing custom-made websites with React and Next.js, with a special care for animations and graphics.</p>
                        <div className="flex gap-2 flex-wrap w-full flex-1 items-center justify-start">
                            <p className="program-badge">React</p>
                            <p className="program-badge">Next.js</p>
                            <p className="program-badge">Git & GitHub</p>
                            <p className="program-badge">Wordpress</p>
                            <p className="program-badge">Wix Studio</p>
                            <p className="program-badge">Magento</p>
                        </div>
                    </motion.div>
                </motion.div>
                <motion.div
                id="service-box"
                animate={isVisible2 ? "open" : "close"}
                variants={{
                    open: {
                        height: "fit-content",
                    },
                    close: {
                        height: "10vh"
                    },
                }}
                transition={{height: {duration: 0.1}, x: {duration: 0.1}}}
                whileHover={{x: 10}}
                onClick={() => setIsVisible2(set => !set)}
                whileTap={{scale: 0.99}}
                className={isVisible2 ? "service-box-active" : "service-box"}>
                    <div id="service-title" className={isVisible2 ? "service-title-active" : "service-title"}>
                        <h2 className="text-h5 md:text-h3">Graphic Design</h2>
                        <div id="service-title-arrow">
                            {!isVisible2 &&
                            <ArrowLeft size='24'/>
                            }
                            {isVisible2 &&
                            <X size='24'/>
                            }
                        </div>
                    </div>
                    <div className="services-pop-hover">
                        <p className="text-small mono-italic-text">{isVisible2 ? "Click to close" : "Click to open"}</p>
                        {isVisible2 && 
                            <EyeOff size='16'/>
                        }
                        {!isVisible2 && 
                            <Eye size='16'/>
                        }
                    </div>
                    <motion.div
                    animate={isVisible2 ? "open" : "close"}
                    variants={{
                        open: {
                            y: "0",
                            opacity: 1,
                        },
                        close: {
                            y: "10px",
                            opacity: 0,
                        },
                    }}
                    transition={{
                        y: {duration: 0.2, delay: 0.05},
                        opacity: {duration: 0.1, delay: 0},
                    }}
                    className="service-opener">
                        <p className="text-h6 font-regular text-[var(--gray-700)] w-full md:w-[60%] pb-4">Following color, typography and structure rules to design graphics for both digital and physical supports.</p>
                        <div className="flex gap-2 flex-wrap w-full flex-1 items-center justify-start">
                            <p className="program-badge">Adobe Illustrator</p>
                            <p className="program-badge">Adobe Photoshop</p>
                            <p className="program-badge">Adobe InDesign</p>
                        </div>
                    </motion.div>
                </motion.div>
                <motion.div
                id="service-box"
                animate={isVisible3 ? "open" : "close"}
                variants={{
                    open: {
                        height: "fit-content",
                    },
                    close: {
                        height: "10vh"
                    },
                }}
                transition={{height: {duration: 0.1}, x: {duration: 0.1}}}
                whileHover={{x: 10}}
                onClick={() => setIsVisible3(set => !set)}
                whileTap={{scale: 0.99}}
                className={isVisible3 ? "service-box-active" : "service-box"}>
                    <div id="service-title" className={isVisible3 ? "service-title-active" : "service-title"}>
                        <h2 className="text-h5 md:text-h3">Prototyping & Animation</h2>
                        <div id="service-title-arrow">
                            {!isVisible3 &&
                            <ArrowLeft size='24'/>
                            }
                            {isVisible3 &&
                            <X size='24'/>
                            }
                        </div>
                    </div>
                    <div className="services-pop-hover">
                        <p className="text-small mono-italic-text">{isVisible1 ? "Click to close" : "Click to open"}</p>
                        {isVisible3 && 
                            <EyeOff size='16'/>
                        }
                        {!isVisible3 && 
                            <Eye size='16'/>
                        }
                    </div>
                    <motion.div
                    animate={isVisible3 ? "open" : "close"}
                    variants={{
                        open: {
                            y: "0",
                            opacity: 1,
                        },
                        close: {
                            y: "10px",
                            opacity: 0,
                        },
                    }}
                    transition={{
                        y: {duration: 0.2, delay: 0.05},
                        opacity: {duration: 0.1, delay: 0},
                    }}
                    className="service-opener">
                        <p className="text-h6 font-regular text-[var(--gray-700)] w-full md:w-[60%] pb-4">Using the power of animation to fully transmit the idea of interactions.</p>
                        <div className="flex gap-2 flex-wrap w-full flex-1 items-center justify-start">
                            <p className="program-badge">Figma</p>
                            <p className="program-badge">Adobe After Effects</p>
                            <p className="program-badge">Rive</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}