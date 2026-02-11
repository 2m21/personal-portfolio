'use client'
import { motion, useScroll, useTransform, MotionValue } from "motion/react"
import { useRef, useState } from 'react'
import SecondaryButton from "./secondaryButton";
import ProjectPage from "./projectPage";
import InteractiveIcon from "./interactiveIcon";
import { projectData } from "../data/projectData";

//Images to display: change this part
const imagesDesktop : string[] = [
    '/parallax-img/Parallax-Square-3.jpg',
    '/parallax-img/Parallax-Square-4.jpg',
    '/parallax-img/Parallax-Square-1.jpg'
];

const imagesPhone1 : string[] = [
    '/parallax-img/Parallax-Vertical-6.jpg',
    '/parallax-img/Parallax-Vertical-2.jpg',
    '/parallax-img/Parallax-Vertical-4.jpg'
];

const imagesPhone2 : string[] = [
    '/parallax-img/Parallax-Vertical-1.jpg',
    '/parallax-img/Parallax-Vertical-5.jpg',
    '/parallax-img/Parallax-Vertical-3.jpg'
];

const imagesExt1 : string[] = [
    '/parallax-img/Parallax-Square-5.jpg',
    '/parallax-img/Parallax-Square-4.jpg',
    '/parallax-img/Parallax-Square-3.jpg'
];

const imagesExt2 : string[] = [
    '/parallax-img/Parallax-Square-2.jpg',
    '/parallax-img/Parallax-Square-5.jpg',
    '/parallax-img/Parallax-Square-1.jpg'
];

function ParallaxGallery(props: any) {

    const [isVisible1, setIsVisible1] = useState(false);
    const [isVisible2, setIsVisible2] = useState(false);
    const [isVisible3, setIsVisible3] = useState(false);
    const [isVisible4, setIsVisible4] = useState(false);

    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    });
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 600]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 1000]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, 300]);

    return(
        <main>
            <div ref={container} className='parallax-gallery'>
                <motion.div style={{ y: y3 }} className='top-[-35%] h-full flex-3 min-w-40 relative flex flex-col gap-2'>
                {
                    imagesExt2.map((src, index) => {
                        return (
                        <div onClick={index === 0 ? () => setIsVisible1(true) : () => setIsVisible2(true)} className='flex w-full min-h-200 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="See Project" icon="ArrowUpRight" theme={props.theme}/>
                            </div>
                            <img className='object-cover w-full h-full' src={src} alt='image'/>
                        </div>
                        )
                    })
                }
                </motion.div>
                <motion.div style={{ y: y2 }} className='top-[-65%] h-full flex-2 min-w-30 relative flex flex-col gap-2'>
                {
                    imagesPhone1.map((src, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible3(true) : () => setIsVisible4(true)} className='w-full min-h-112 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="See Project" icon="ArrowUpRight" theme={props.theme}/>
                            </div>
                            <img className='object-cover w-full h-full' src={src} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
                <motion.div style={{ y: y1 }} className='top-[-35%] h-full flex-4 min-w-60 relative flex flex-col gap-2'>
                    {
                    imagesDesktop.map((src, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible1(true) : () => setIsVisible4(true)} className='w-full min-h-100 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="See Project" icon="ArrowUpRight" theme={props.theme}/>
                            </div>
                            <img className='object-cover w-full h-full' src={src} alt='image'/>
                        </div>
                    })
                    }
                </motion.div>
                <motion.div style={{ y: y2 }} className='top-[-65%] h-full flex-2 min-w-30 relative flex flex-col gap-2'>
                {
                    imagesPhone2.map((src, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible2(true) : () => setIsVisible1(true)} className='w-full min-h-112 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="See Project" icon="ArrowUpRight" theme={props.theme}/>
                            </div>
                            <img className='object-cover w-full h-full' src={src} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
                <motion.div style={{ y: y3 }} className='top-[-35%] h-full flex-3 min-w-40 relative flex flex-col gap-2'>
                {
                    imagesExt1.map((src, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible2(true) : () => setIsVisible4(true)} className='flex w-full min-h-200 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="See Project" icon="ArrowUpRight" theme={props.theme}/>
                            </div>
                            <img className='object-cover w-full h-full' src={src} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
            </div>
            {isVisible1 && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={projectData[0].img} name={projectData[0].name} description={projectData[0].description} info={projectData[0].info} data={projectData[0].data} filters={projectData[0].filters} shots={projectData[0].shots} programs={projectData[0].programs} shotsDescription={projectData[0].shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible1(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible1(false)}></div>
            </>
            )}
            {isVisible2 && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={projectData[4].img} name={projectData[4].name} description={projectData[4].description} info={projectData[4].info} data={projectData[4].data} filters={projectData[4].filters} shots={projectData[4].shots} programs={projectData[4].programs} shotsDescription={projectData[4].shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible2(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible2(false)}></div>
            </>
            )}
            {isVisible3 && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={projectData[1].img} name={projectData[1].name} description={projectData[1].description} info={projectData[1].info} data={projectData[1].data} filters={projectData[1].filters} shots={projectData[1].shots} programs={projectData[1].programs} shotsDescription={projectData[1].shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible3(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible3(false)}></div>
            </>
            )}
            {isVisible4 && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={projectData[2].img} name={projectData[2].name} description={projectData[2].description} info={projectData[2].info} data={projectData[2].data} filters={projectData[2].filters} shots={projectData[2].shots} programs={projectData[2].programs} shotsDescription={projectData[2].shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible4(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible4(false)}></div>
            </>
            )}
        </main>
    )
}

export default ParallaxGallery;