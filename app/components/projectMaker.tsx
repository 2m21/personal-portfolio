'use client'
import { motion } from "motion/react"
import { useState, useEffect } from "react";
import InteractiveIcon from "./interactiveIcon";
import ProjectPage from "./projectPage";
import "../globals.css";
import { Star } from "lucide-react";

function ProjectMaker(project : any) {

    const mainColorLight : string = "#0542FA";
    const mainColorDark : string = "#BEE31C";
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if(isVisible) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isVisible]);

    return (
        <>
            <motion.div
            className='project-main'
            onClick={() => setIsVisible(prev => !prev)}
            transition={{ duration: 0.1, type:'spring', stiffness: 400, damping: 30 }}
            whileHover={{ y: -3 }}
            initial={{ opacity: 0.8, y: -6}}
            animate={{ opacity: 1, y: 0 }}
            >
                <div className="project-main-top">
                    <img className="project-main-img" src={ project.img }/>
                    <div className="project-main-info">
                        <h6 className="project-main-name">{ project.name }</h6>
                        <p className="project-main-description">{ project.description }</p>
                    </div>
                    <div className="flex flex-row gap-2 items-center">
                        {project.choice && (
                                <div className="project-choice">
                                    <Star size="14" color={project.theme ? mainColorDark : mainColorLight}/>
                                    <p>Author's Choice</p>
                                </div>
                            )}
                        <p className='project-data'>{project.data}</p>  
                    </div>      
                </div>
                <motion.div
                className='project-main-filters-container'
                transition={{ duration: 0.1, type:'spring', stiffness: 500, damping: 40 }}
                initial={{ y: 3 }}
                animate={{ y: 0 }}>
                        {project.filters.map((filter: string, index: number) => <p className="project-filter-badge" key={ index }>{ filter }</p>)}
                </motion.div>
            </motion.div>
            {isVisible && (
                <>
                    <motion.div 
                        data-lenis-prevent
                        id="modal"
                        className="project-viewer"
                        initial={{ opacity: 0.8, y: 14}}
                        animate={{ opacity: 1, y: 0}}>
                            <ProjectPage theme={project.theme} name={project.name} description={project.description} info={project.info} data={project.data} filters={project.filters} shots={project.shots} programs={project.programs} choice={project.choice}/>
                            <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsVisible(false)}><InteractiveIcon theme={project.theme} type='X' small={false}/></div>
                    </motion.div>
                    <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible(false)}></div>
                </>
            )}
        </>
    )
}

export default ProjectMaker;