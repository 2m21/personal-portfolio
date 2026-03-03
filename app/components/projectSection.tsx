'use client'
import "../globals.css";
import { motion, AnimatePresence } from "motion/react"
import { useState, useEffect, useRef } from 'react'
import { projectData } from '../data/projectData'
import InteractiveIcon from './interactiveIcon'
import MainButton from './mainButton'
import TertiaryButton from "./tertiaryButton";
import SecondaryButton from "./secondaryButton";
import { Info } from 'lucide-react'

export default function ProjectSection(props: any) {

    const lightGrayLight :string = "#575653";
    const lightGrayDark :string = "#878580";

    const [projectViewIsActive, setProjectViewIsActive] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [activeFilters, setActiveFilters] = useState<string[]>([]);
    const [currentProject, setCurrentProject] = useState(0);
    const [isClicked, setIsClicked] = useState(false);
    const [showInfo, setShowInfo] = useState(false);
    const prevIndex = useRef(998);
    function toggle() {
        setIsClicked(set => !set); 
    }
    useEffect(() => {
        const isSame = prevIndex.current === currentProject;

        if (isSame) {
            setProjectViewIsActive(false);
            prevIndex.current = 999;
        } else if (!isSame) {
            if (prevIndex.current === 998) {
                setProjectViewIsActive(false)
            } else {
                setProjectViewIsActive(true);
                prevIndex.current = currentProject;
            }
        }

        if(prevIndex.current === 998) {
            prevIndex.current = 999;
        }
    }, [isClicked]);
    useEffect(() => {
        if(!projectViewIsActive) {
            setIsExpanded(false);
            setShowInfo(false);
        }
    }, [projectViewIsActive]);

    const indexFinder = (projectName: string) => {
        return projectData.findIndex((project) => project.name === projectName);
    };
    const [currentImgIndex, setCurrentImgIndex] = useState(0);
    const [imgArrayLength, setImgArrayLength] = useState(0);
    const increaseNumber = () => {currentImgIndex === imgArrayLength ? setCurrentImgIndex(0) : setCurrentImgIndex(set => set + 1)};
    const reduceNumber = () => {currentImgIndex === 0 ? setCurrentImgIndex(imgArrayLength) : setCurrentImgIndex(set => set - 1)};
    const toggleFilter = (filterName: string) => {
        setActiveFilters(prevFilters  => {
            if(prevFilters.includes(filterName)) {
                return prevFilters.filter(f => f !== filterName);
            } else {
                return [...prevFilters, filterName];
            }
        });
    };
    const filteredProjects = projectData.filter(project => 
        activeFilters.every(filter => project.filters.includes(filter))
    );
    let reducedProjectList = [filteredProjects[0], filteredProjects[1], filteredProjects[2], filteredProjects[3]];
    const [reduceProjects, setReduceProjects] = useState(true);
    const filtersList = ['Web Design', 'Web Development', 'UX-UI Design', 'Mobile', 'Graphic Design', 'Animation', 'Branding'];

    function handleClick(project:any) {
        setCurrentProject(indexFinder(project.name));
        setImgArrayLength(project.shots.length -1);
        setCurrentImgIndex(0);
        toggle();
    }

    return (
        <motion.div
        variants={{
            default:{
                paddingInline: "5vw",
            },
            open:{
                paddingInline: "1.5vw",
            }
        }}
        animate={isExpanded ? "open" : "default"}
        transition={{duration: 0.15, ease: [0.15, 0.18, 0.13, 1]}}
        className="flex gap-[1.5vw] min-h-screen pb-[5vh] relative">
            <motion.div
            variants={{
                default:{
                    width: "38%"
                },
                closed:{
                    width: "18%"
                }
            }}
            animate={isExpanded ? "closed" : "default"}
            transition={{duration: 0.15, ease: [0.15, 0.18, 0.13, 1]}}
            className="flex flex-col gap-5 justify-start">
                {!isExpanded && (
                <div id="filter-list" className="flex flex-row flex-wrap gap-2 py-5 items-center border-y border-dashed border-y-[var(--gray-300)]">
                    {filtersList.map((filter: string, key: number) => {
                        const isActive : boolean = activeFilters.includes(filter);
                        return (
                            <motion.div
                            key={key}
                            whileTap={{scale: 0.97}}
                            transition={{duration: 0.1, ease: [0.15, 0.18, 0.13, 1]}}
                            onClick={() => toggleFilter(filter)} className={isActive ? "badge-active" : "badge-default"}>
                                {filter}
                                <AnimatePresence>
                                {isActive && (
                                    <motion.div
                                    key="badge-close"
                                    initial={{scale: 0, position: "absolute", right: 0, opacity: 0}}
                                    exit={{scale: 0, position: "absolute", right: 0, opacity: 0}}
                                    animate={{scale: 1, position: "static", opacity: 1}}
                                    transition={{duration: 0.1, ease: [0.15, 0.18, 0.13, 1]}}>
                                        <InteractiveIcon theme={props.theme} inverse={false} rounded={true} type='X' small={true}/>
                                    </motion.div>
                                )}
                                </AnimatePresence>
                            </motion.div>
                        )
                    })}
                    <AnimatePresence>
                    {activeFilters.length > 0 && (
                            <motion.div
                            key="reset-badge"
                            initial={{x: -5, opacity: 0}}
                            exit={{x: -5, opacity: 0}}
                            animate={{x: 0, opacity: 1}}
                            transition={{duration: 0.1, ease: [0.15, 0.18, 0.13, 1]}}
                            onClick={() => setActiveFilters([])}
                            >
                                <TertiaryButton inverse={false} text='Reset filters'/>
                            </motion.div>
                    )}
                    </AnimatePresence>
                </div>
                )}
                <div className='flex flex-col gap-2 border border-[var(--gray-200)] rounded-2xl p-1'>
                    {filteredProjects.length > 4 && reduceProjects === true ? reducedProjectList.map((project, index) => (
                        <div key={index} onClick={() => handleClick(project)}>  
                            <motion.div
                            whileTap={{ scale: 0.98 }}
                            transition={{duration: 0.1, ease: [0.15, 0.18, 0.13, 1]}}
                            className={project.name === projectData[currentProject].name && projectViewIsActive ? "project-list-item-active" : "project-list-item-default"}>
                                <div className="project-list-item-content">
                                    <h4>{project.name}</h4>
                                    {!isExpanded && <p key="project-description">{project.description}</p>}
                                    {!isExpanded && 
                                    <div className="flex gap-1.5 flex-wrap pt-3">
                                        {project.filters.map((filter: string, index: number) => <p className="project-filter-badge" key={ index }>{ filter }</p>)}
                                    </div>}
                                </div>
                                <p className="project-data">{project.data}</p>
                            </motion.div>
                        </div>
                )) : filteredProjects.map((project, index) => (
                        <div key={index} onClick={() => handleClick(project)}>  
                            <motion.div
                            whileTap={{ scale: 0.98 }}
                            transition={{duration: 0.1, ease: [0.15, 0.18, 0.13, 1]}}
                            className={project.name === projectData[currentProject].name && projectViewIsActive ? "project-list-item-active" : "project-list-item-default"}>
                                <div className="flex flex-col w-full flex-1">
                                    <h4>{project.name}</h4>
                                    {!isExpanded && <p key="project-description">{project.description}</p>}
                                    {!isExpanded && 
                                    <div className="flex gap-1.5 flex-wrap pt-3">
                                        {project.filters.map((filter: string, index: number) => <p className="project-filter-badge" key={ index }>{ filter }</p>)}
                                    </div>}
                                </div>
                                <p className="project-data">{project.data}</p>
                            </motion.div>
                        </div>
                ))}
                {filteredProjects.length === 0 && <p className="text-small text-[var(--gray-600)] p-4">No project matches your search. Try with another filter combination!</p>}
                </div>
                {filteredProjects.length > 4 && (
                    <div className="w-full flex justify-start" onClick={() => setReduceProjects(set => !set)}>
                        <MainButton theme={props.theme} text={`Show ${reduceProjects ? 'more' : 'less'}`} icon={reduceProjects ? 'ArrowDown' : 'ArrowUp'}/>
                    </div>
                )}
            </motion.div>
            <div
            id="project-view"
            className="max-h-[85vh] top-20 sticky flex-1 flex flex-col border border-dashed bg-[var(--gray-50)] border-[var(--gray-300)] hover:border-[var(--gray-600)] transition duration-100 ease-out rounded-xl overflow-hidden p-2">
                <motion.div
                className="w-full flex flex-1 items-center justify-center rounded-md relative overflow-hidden border border-[var(--gray-200)] hover:border-[var(--gray-600)] transition duration-100">
                    {projectViewIsActive ? (
                    <img
                    key={projectData[currentProject].name}
                    src={projectData[currentProject].shots[currentImgIndex]}
                    className="w-full h-full object-cover"
                    />) : (
                    <div className="flex gap-1 items-center">
                        <Info size="16" color={props.theme ? lightGrayDark : lightGrayLight}/>
                        <p className="text-[var(--gray-600)]" key="project-view-default">No project selected</p>
                    </div>
                    )}
                    {projectViewIsActive && (
                        <div id="project-view-active" className="absolute w-full h-full flex flex-col justify-between items-start p-4">
                            <div className="project-view-top-controls">
                                <div onClick={() => setIsExpanded(set => !set)} className="cursor-pointer">
                                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type={isExpanded ? 'Minimize' : 'Maximize'} small={false}/>
                                </div>
                            </div>
                            <div className="project-view-mid-controls">
                                <div onClick={reduceNumber} className="cursor-pointer">
                                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft' small={false}/>
                                </div>
                                <div onClick={increaseNumber} className="cursor-pointer">
                                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight' small={false}/>
                                </div>
                            </div>
                            <div className="project-view-bottom-controls">
                                <div onClick={() => setShowInfo(set => !set)} className="cursor-pointer">
                                    <SecondaryButton theme={props.theme} inverse={false} icon={showInfo ? "ArrowDown" : "ArrowUp"} text={showInfo ? 'Hide details': 'Show details'}/>
                                </div>
                            </div>
                            <div className="project-view-backdrop"></div>
                        </div>
                    )}
                </motion.div>
                <AnimatePresence>
                {projectViewIsActive && showInfo && (
                <motion.div
                variants={{
                    default:{
                        height:"0vh",
                    }, expanded:{
                        height:"fit-content",
                    }
                }}
                initial={"default"}
                exit={"default"}
                animate={"expanded"}
                key="project-view-display-info"
                transition={{duration: 0.15, ease: [0.15, 0.18, 0.13, 1]}}
                className="w-full flex flex-col gap-2 items-start justify-center">
                    <div className="w-full flex flex-col mt-2 gap-1 p-3 bg-[var(--gray-100)] rounded-lg">
                        <div className="flex flex-col gap-2">
                            <div className="flex gap-5">
                                <div className="flex flex-col gap-1">
                                    <p className="text-small font-bold">Date:</p>
                                    <p className="text-small font-bold">Made with:</p>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-small">{projectData[currentProject].data}</p>
                                    <div className="flex gap-1.5">
                                        {projectData[currentProject].programs.map((program, i) => <p className="text-small" key={i}>{`${program}${i === projectData[currentProject].programs.length - 1  ? "." : ","}`}</p>)}
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-1.5 flex-wrap">
                                {projectData[currentProject].filters.map((filter: string, index: number) => <p className="project-filter-badge" key={ index }>{ filter }</p>)}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-1 items-center justify-center pl-3 pr-6 pb-2">
                        <p className="font-light text-[var(--gray-700)]">{projectData[currentProject].info}</p>
                    </div>
                </motion.div>
                )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}