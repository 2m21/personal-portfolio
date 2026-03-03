'use client'
import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from 'react'
import { projectData } from "../data/projectData";

//------------------COLUMN 1
//ROW A - CURRENT: ricchia desktop
const image1A = {
    link: "/parallax-img/Parallax-Square-3.jpg",
    project: projectData[0],
};
//ROW B - CURRENT: casa da suite desktop
const image1B = {
    link: "/parallax-img/Parallax-Square-4.jpg",
    project: projectData[3],
};

const column1 = [image1A, image1B] //<-- Don't touch

//------------------COLUMN 2
//ROW A - CURRENT: casa da suite mobile
const image2A = {
    link: "/parallax-img/Parallax-Vertical-2.jpg",
    project: projectData[3],
};

//ROW B - CURRENT: naturally
const image2B = {
    link: "/parallax-img/Parallax-Vertical-6.jpg",
    project: projectData[1],
};
//ROW C - CURRENT: casa da suite mobile
const image2C = {
    link: "/parallax-img/Parallax-Vertical-3.jpg",
    project: projectData[3],
};

const column2 = [image2A, image2B, image2C] //<-- Don't touch

//------------------COLUMN 3
//ROW A - CURRENT: fraschini mobile
const image3A = {
    link: "/parallax-img/Parallax-Vertical-1.jpg",
    project: projectData[4],
};

//ROW B - CURRENT: naturally
const image3B = {
    link: "/parallax-img/Parallax-Vertical-9.jpg",
    project: projectData[1],
};

const column3 = [image3A, image3B] //<-- Don't touch

//------------------COLUMN 4
//ROW A - CURRENT: naturally
const image4A = {
    link: "/parallax-img/Parallax-Vertical-9.jpg",
    project: projectData[1],
};

//ROW B - CURRENT: ricchia mobile
const image4B = {
    link: "/parallax-img/Parallax-Vertical-4.jpg",
    project: projectData[0],
};
//ROW C - CURRENT: naturally
const image4C = {
    link: "/parallax-img/Parallax-Vertical-7.jpg",
    project: projectData[1],
};

const column4 = [image4A, image4B, image4C] //<-- Don't touch


function ParallaxGallery() {

    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    });
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 700]);
    const y2 = useTransform(scrollYProgress, [0, 1], [700, 200]);
    const y3 = useTransform(scrollYProgress, [0, 1], [800, 200]);
    const y4 = useTransform(scrollYProgress, [0, 1], [800, 200]);

    return(
        <main className="p-2 border border-[var(--gray-200)] m-[2vw] rounded-3xl">
            <div ref={container} className='parallax-gallery'>
                <motion.div style={{ y: y1 }} className='top-[-45%] h-full flex-3 min-w-60 relative flex flex-col gap-2'>
                    {
                    column1.map((project, index) => {
                        return <div className='w-full min-h-100 overflow-hidden relative parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <p className="project-filter-badge">{project.project.name}</p>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                    }
                </motion.div>
                <motion.div style={{ y: y2 }} className='top-[-100%] h-full flex-1 min-w-30 relative flex flex-col gap-2'>
                {
                    column2.map((project, index) => {
                        return <div className='w-full min-h-112 overflow-hidden relative parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <p className="project-filter-badge">{project.project.name}</p>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
                <motion.div style={{ y: y1 }} className='top-[-55%] h-full flex-1 min-w-30 relative flex flex-col gap-2'>
                {
                    column3.map((project, index) => {
                        return <div className='w-full min-h-112 overflow-hidden relative parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <p className="project-filter-badge">{project.project.name}</p>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
                <motion.div style={{ y: y2 }} className='top-[-110%] h-full flex-1 min-w-30 relative flex flex-col gap-2'>
                {
                    column4.map((project, index) => {
                        return <div className='w-full min-h-112 overflow-hidden relative parallax-img-container' key={index}>
                            <div className="parallax-img-overlay">
                                <p className="project-filter-badge">{project.project.name}</p>
                            </div>
                            <img className='object-cover w-full h-full' src={project.link} alt='image'/>
                        </div>
                    })
                }
                </motion.div>
            </div>
        </main>
    )
}

export default ParallaxGallery;