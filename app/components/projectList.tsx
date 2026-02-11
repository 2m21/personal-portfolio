'use client'
import { useState } from 'react'
import { motion } from "motion/react"
import { projectData } from '../data/projectData'
import ProjectMaker from './projectMaker'
import "../globals.css";
import InteractiveIcon from './interactiveIcon'
import MainButton from './mainButton'
import ProjectTitle from './projectTitle'

export default function Projects(props: any) {

    //List of filters to, later on, make the list of projects
    const [activeFilters, setActiveFilters] = useState<string[]>([]);

    const toggleFilter = (filterName: string) => {
        setActiveFilters(prevFilters  => {
            if(prevFilters.includes(filterName)) {
                return prevFilters.filter(f => f !== filterName);
            } else {
                return [...prevFilters, filterName];
            }
        });
    };

    /*
                        whileTap={{ scale: 0.95 }}
                        whileHover={{ y: -2 }}
    */

    //List of filtered projects depending on the filter list
    const filteredProjects = projectData.filter(project => 
        activeFilters.every(filter => project.filters.includes(filter))
    );
    
    //If the list of projects is bigger than 4, we use a reduced list, showing only the first 4 projects. This option can be toggled on and off with the button below.
    let reducedProjectList = [filteredProjects[0], filteredProjects[1], filteredProjects[2], filteredProjects[3]];
    
    //An extra toggle for the button. This way we can control how the button displays text without altering the list.
    const [reduceProjects, setReduceProjects] = useState(true);

    //List of filters. Maybe should put it on the data folder and import it <--
    const filtersList = ['Web Design', 'Web Development', 'UX-UI Design', 'Mobile', 'Graphic Design', 'Animation', 'Branding'];

    return (
        <div className="flex flex-col md:flex-row justify-start mx-[5%] mt-40 mb-4 gap-6 min-h-screen items-start">
            <div className='w-full md:w-[30%]'>
                <ProjectTitle/>
                <div className="flex flex-row flex-wrap mb-4 gap-2 items-center">
                {filtersList.map((filter: string, key: number) => {
                    const isActive : boolean = activeFilters.includes(filter);
                    return (
                        <div
                        key={key}
                        onClick={() => toggleFilter(filter)} className={isActive ? "badge-active" : "badge-default"}>
                            {filter}
                            {isActive && (
                                <InteractiveIcon theme={props.theme} inverse={false} rounded={true} type='X' small={true}/>
                            )}
                        </div>
                    )
                })}
                </div>
                <div className='flex flex-row items-center gap-1'>
                    <p className='project-data'>{filteredProjects.length}{filteredProjects.length === 1 ? ' result' : ' results'}</p>
                </div>
            </div>
            <div className="flex flex-col mt-4 gap-3 justify-start items-start flex-1">
                {filteredProjects.length > 4 && reduceProjects === true ? reducedProjectList.map((project, index) => (
                    <ProjectMaker theme={props.theme} key = {index} name={project.name} description={project.description} data={project.data} filters={project.filters} img={project.img} info={project.info} shots={project.shots} programs={project.programs} choice={project.choice} shotsDescription={project.shotsDescription}/>
                )) : filteredProjects.map((project, index) => (
                    <ProjectMaker theme={props.theme} key = {index} name={project.name} description={project.description} data={project.data} filters={project.filters} img={project.img} info={project.info} shots={project.shots} programs={project.programs} choice={project.choice} shotsDescription={project.shotsDescription}/>
                ))}
                {filteredProjects.length > 4 && (
                    <div className="pt-2" onClick={() => setReduceProjects(set => !set)}>
                        <MainButton theme={props.theme} text={`Show ${reduceProjects ? 'more' : 'less'}`} icon={reduceProjects ? 'ArrowDown' : 'ArrowUp'}/>
                    </div>
                )}
            </div>
        </div>
    );
}