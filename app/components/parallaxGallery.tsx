'use client'
import { motion, useScroll, useTransform } from "motion/react"
import { useRef, useState, useEffect } from 'react'
import SecondaryButton from "./secondaryButton";
import ProjectPage from "./projectPage";
import InteractiveIcon from "./interactiveIcon";
import { projectData } from "../data/projectData";

//------------------COLUMN 1
//ROW A - CURRENT: arangino desktop
const image1A = {
    link: "/parallax-img/Parallax-Square-1.jpg",        //<-- Link to image
    project: projectData[2],                            //<-- Position in the project's list array
};

//ROW B - CURRENT: fraschini desktop
const image1B = {
    link: "/parallax-img/Parallax-Square-5.jpg",
    project: projectData[4],
};

const column1 = [image1A, image1B] //<-- Don't touch

//------------------COLUMN 2
//ROW A - CURRENT: naturally
const image2A = {
    link: "/parallax-img/Parallax-Vertical-6.jpg",
    project: projectData[1],
};

//ROW B - CURRENT: casa da suite mobile
const image2B = {
    link: "/parallax-img/Parallax-Vertical-2.jpg",
    project: projectData[3],
};

const column2 = [image2A, image2B] //<-- Don't touch

//------------------COLUMN 3
//ROW A - CURRENT: ricchia desktop
const image3A = {
    link: "/parallax-img/Parallax-Square-3.jpg",
    project: projectData[0],
};
//ROW B - CURRENT: casa da suite desktop
const image3B = {
    link: "/parallax-img/Parallax-Square-4.jpg",
    project: projectData[3],
};

const column3 = [image3A, image3B] //<-- Don't touch

//------------------COLUMN 4
//ROW A - CURRENT: fraschini mobile
const image4A = {
    link: "/parallax-img/Parallax-Vertical-1.jpg",
    project: projectData[4],
};

//ROW B - CURRENT: naturally
const image4B = {
    link: "/parallax-img/Parallax-Vertical-9.jpg",
    project: projectData[1],
};

const column4 = [image4A, image4B] //<-- Don't touch

//------------------COLUMN 5
//ROW A - CURRENT: fraschini desktop
const image5A = {
    link: "/parallax-img/Parallax-Square-5.jpg",
    project: projectData[4],
};

//ROW B - CURRENT: ricchia desktop
const image5B = {
    link: "/parallax-img/Parallax-Square-2.jpg",
    project: projectData[0],
};

const column5 = [image5A, image5B] //<-- Don't touch

function ParallaxGallery(props: any) {

    const [isVisible1A, setIsVisible1A] = useState(false);
    const [isVisible1B, setIsVisible1B] = useState(false);
    const [isVisible2A, setIsVisible2A] = useState(false);
    const [isVisible2B, setIsVisible2B] = useState(false);
    const [isVisible3A, setIsVisible3A] = useState(false);
    const [isVisible3B, setIsVisible3B] = useState(false);
    const [isVisible4A, setIsVisible4A] = useState(false);
    const [isVisible4B, setIsVisible4B] = useState(false);
    const [isVisible5A, setIsVisible5A] = useState(false);
    const [isVisible5B, setIsVisible5B] = useState(false);

    useEffect(() => {
        if(isVisible1A || isVisible1B || isVisible2A || isVisible2B || isVisible3A || isVisible3B || isVisible4A || isVisible4B || isVisible5A || isVisible5B) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isVisible1A, isVisible1B, isVisible2A, isVisible2B, isVisible3A, isVisible3B, isVisible4A, isVisible4B, isVisible5A, isVisible5B,]);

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
                <motion.div style={{ y: y3 }} className='top-[-50%] h-full flex-3 min-w-40 relative flex flex-col gap-2'>
                {
                    column1.map((project, index) => {
                        return (
                        <div onClick={index === 0 ? () => setIsVisible1A(true) : () => setIsVisible1B(true)} className='flex w-full min-h-200 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="View Project" icon="ArrowUpRight" theme={props.theme} inverse={false}/>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                        )
                    })
                }
                </motion.div>
                <motion.div style={{ y: y2 }} className='top-[-65%] h-full flex-2 min-w-30 relative flex flex-col gap-2'>
                {
                    column2.map((project, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible2A(true) : () => setIsVisible2B(true)} className='w-full min-h-112 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="View Project" icon="ArrowUpRight" theme={props.theme} inverse={false}/>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
                <motion.div style={{ y: y1 }} className='top-[-35%] h-full flex-4 min-w-60 relative flex flex-col gap-2'>
                    {
                    column3.map((project, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible3A(true) : () => setIsVisible3B(true)} className='w-full min-h-100 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="View Project" icon="ArrowUpRight" theme={props.theme} inverse={false}/>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                    }
                </motion.div>
                <motion.div style={{ y: y2 }} className='top-[-65%] h-full flex-2 min-w-30 relative flex flex-col gap-2'>
                {
                    column4.map((project, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible4A(true) : () => setIsVisible4B(true)} className='w-full min-h-112 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="View Project" icon="ArrowUpRight" theme={props.theme} inverse={false}/>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
                <motion.div style={{ y: y3 }} className='top-[-50%] h-full flex-3 min-w-40 relative flex flex-col gap-2'>
                {
                    column5.map((project, index) => {
                        return <div onClick={index === 0 ? () => setIsVisible5A(true) : () => setIsVisible5B(true)} className='flex w-full min-h-200 overflow-hidden relative border parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <SecondaryButton text="View Project" icon="ArrowUpRight" theme={props.theme} inverse={false}/>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
            </div>
            {isVisible1A && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image1A.project.img} name={image1A.project.name} description={image1A.project.description} info={image1A.project.info} data={image1A.project.data} filters={image1A.project.filters} shots={image1A.project.shots} programs={image1A.project.programs} shotsDescription={image1A.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible1A(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible1A(false)}></div>
            </>
            )}
            {isVisible1B && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image1B.project.img} name={image1B.project.name} description={image1B.project.description} info={image1B.project.info} data={image1B.project.data} filters={image1B.project.filters} shots={image1B.project.shots} programs={image1B.project.programs} shotsDescription={image1B.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible1B(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible1B(false)}></div>
            </>
            )}
            {isVisible2A && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image2A.project.img} name={image2A.project.name} description={image2A.project.description} info={image2A.project.info} data={image2A.project.data} filters={image2A.project.filters} shots={image2A.project.shots} programs={image2A.project.programs} shotsDescription={image2A.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible2A(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible2A(false)}></div>
            </>
            )}
            {isVisible2B && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image2B.project.img} name={image2B.project.name} description={image2B.project.description} info={image2B.project.info} data={image2B.project.data} filters={image2B.project.filters} shots={image2B.project.shots} programs={image2B.project.programs} shotsDescription={image2B.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible2B(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible2B(false)}></div>
            </>
            )}
            {isVisible3A && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image3A.project.img} name={image3A.project.name} description={image3A.project.description} info={image3A.project.info} data={image3A.project.data} filters={image3A.project.filters} shots={image3A.project.shots} programs={image3A.project.programs} shotsDescription={image3A.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible3A(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible3A(false)}></div>
            </>
            )}
            {isVisible3B && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image3B.project.img} name={image3B.project.name} description={image3B.project.description} info={image3B.project.info} data={image3B.project.data} filters={image3B.project.filters} shots={image3B.project.shots} programs={image3B.project.programs} shotsDescription={image3B.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible3B(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible3B(false)}></div>
            </>
            )}
            {isVisible4A && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image4A.project.img} name={image4A.project.name} description={image4A.project.description} info={image4A.project.info} data={image4A.project.data} filters={image4A.project.filters} shots={image4A.project.shots} programs={image4A.project.programs} shotsDescription={image4A.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible4A(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible4A(false)}></div>
            </>
            )}
            {isVisible4B && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image4B.project.img} name={image4B.project.name} description={image4B.project.description} info={image4B.project.info} data={image4B.project.data} filters={image4B.project.filters} shots={image4B.project.shots} programs={image4B.project.programs} shotsDescription={image4B.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible4B(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible4B(false)}></div>
            </>
            )}
            {isVisible5A && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image5A.project.img} name={image5A.project.name} description={image5A.project.description} info={image5A.project.info} data={image5A.project.data} filters={image5A.project.filters} shots={image5A.project.shots} programs={image5A.project.programs} shotsDescription={image5A.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible5A(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible5A(false)}></div>
            </>
            )}
            {isVisible5B && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} img={image5B.project.img} name={image5B.project.name} description={image5B.project.description} info={image5B.project.info} data={image5B.project.data} filters={image5B.project.filters} shots={image5B.project.shots} programs={image5B.project.programs} shotsDescription={image5B.project.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible5B(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible5B(false)}></div>
            </>
            )}
        </main>
    )
}

export default ParallaxGallery;