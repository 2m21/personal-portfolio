import { motion } from "motion/react"
import { useState } from "react";
import "../globals.css";
import SecondaryButton from "./secondaryButton";
import { Frame, Hash, Info, Files } from "lucide-react";
import InteractiveBadge from "./interactiveBadge";

export default function ProjectPage(project: any) {

    const mainColorLight : string = "#0542FA";
    const mainColorDark : string = "#BEE31C";

    const grayColorDark : string = "#F5F0F1";
    const grayColorLight : string = "#150E10";

    const arrayLength : number = project.shots.length - 1;
    const [currentNumber, setCurrentNumber] = useState(0);

    const increaseNumber = () => {currentNumber === arrayLength ? setCurrentNumber(0) : setCurrentNumber(set => set + 1)};
    const reduceNumber = () => {currentNumber === 0 ? setCurrentNumber(arrayLength) : setCurrentNumber(set => set - 1)};

    return (
        <motion.div 
            className="flex flex-col md:flex-row overflow-hidden h-full"
            initial={{ opacity: 0.8, y: 14}}
            animate={{ opacity: 1, y: 0}}>
                <div className="flex flex-col flex-1">
                    <div className="flex-1 overflow-hidden border-b border-[var(--gray-300)]">
                        <img className="w-full h-full object-cover" src={project.shots[currentNumber]}/>
                    </div>
                    <div className="flex flex-row w-full items-center px-4 py-2 justify-start bg-[var(--gray-100)] border-b border-[var(--gray-300)]">
                        <p className="text-xs">{project.shotsDescription[currentNumber]}</p>
                    </div>
                    <div className="flex flex-row items-center pl-4 pr-2 py-2 justify-between border-b md:border-none border-[var(--gray-300)]">
                        <div className="project-data gap-2">
                            <Files size="14" color={project.theme ? grayColorDark : grayColorLight}/>
                            <p>Photo {currentNumber + 1} of {arrayLength + 1}</p>
                        </div>
                        <div className="flex flex-row gap-1.5">
                            <div onClick={reduceNumber}>
                                <SecondaryButton theme={project.theme} text='Previous' icon='ArrowLeft' inverse={true}/>
                            </div>
                                <div onClick={increaseNumber}>
                                <SecondaryButton theme={project.theme} text='Next' icon='ArrowRight'/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:w-[35%] border-l border-[var(--gray-300)]">
                    <div className="flex flex-col gap-1 m-0 pr-[6%] py-4 pl-4 border-b border-dashed border-[var(--gray-300)]">
                        <div className="flex flex-row gap-2 items-center">
                            <h3 className="font-bold">{project.name}</h3>
                            {project.choice && (
                                <InteractiveBadge theme={project.theme} text="Author's Choice"/>
                            )}
                            <p className="project-data">{project.data}</p>
                        </div>
                        <p className="make-text-gray">{project.description}</p>
                    </div>
                    <div className="hidden md:flex flex-col gap-3">
                        <div className="flex flex-row gap-2 pl-4 pt-4 items-center">
                            <Frame size="16" color={project.theme ? mainColorDark : mainColorLight}/>
                            <p className="make-dark-text">Made with</p>
                        </div>
                        <div className="flex flex-row gap-1.5 flex-wrap pl-4 pb-4 border-b border-dashed border-[var(--gray-300)]">
                            {project.programs.map((program: string, index: number) => <p className="program-badge" key={ index }>{ program }</p>)}
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 pl-4 pb-4 border-b border-dashed border-[var(--gray-300)]">
                        <div className="flex flex-row gap-2 pt-4 items-center">
                            <Hash size="16" color={project.theme ? mainColorDark : mainColorLight}/>
                            <p className="make-dark-text">Tags</p>
                        </div>
                        <div className="flex flex-row gap-1.5 flex-wrap">
                            {project.filters.map((filter: string, index: number) => <p className="project-viewer-filter-badge" key={ index }>{ filter }</p>)}
                        </div>
                    </div>
                    <div className="hidden md:flex flex-col p-4 project-viewer-info flex-1 gap-3">
                        <div className="flex flex-row gap-2 items-center">
                            <Info size="16" color={project.theme ? mainColorDark : mainColorLight}/>
                            <p className="make-dark-text">About</p>
                        </div>
                        <p className="hover:text-[var(--gray-950)] ease-out duration-150">{project.info}</p>
                    </div>
                </div>
        </motion.div>
    );
}