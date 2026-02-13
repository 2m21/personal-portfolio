import { motion } from "motion/react"
import { useState, useEffect } from "react";
import InteractiveIcon from './interactiveIcon';
import ProjectPage from './projectPage';
import { Eye } from 'lucide-react'
import { main } from "motion/react-client";

function NewProjectToast(props :any) {

    const mainColorLight : string = '#FFFCF0';
    const mainColorDark : string = '#100F0F';
    const [isVisible, setIsVisible] = useState(true);
    const [isClicked, setIsClicked] = useState(false);

    function handleClick() {
        setIsClicked(true);
        setIsVisible(false);
    }

    useEffect(() => {
        if(isVisible === false) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isVisible]);

    return (
        <>
        {isVisible && (
            <motion.div
            className="project-pop-up"
            whileHover={{ y: -3 }}>
                <div className="project-pop-up-hover-text" onClick={handleClick}>
                    <p className="mono-italic-text text-xs make-dark-text">Click to view</p>
                    <Eye size='16' color={props.theme ? mainColorLight : mainColorDark}/>
                </div>
                <div className="flex flex-row z-991 relative bg-[var(--gray-50)] border border-[var(--gray-950)]">
                    <div className="flex flex-row gap-2 py-2 pl-2 pr-3 items-center" onClick={handleClick}>
                        <img className='project-pop-up-img' src={props.theme ? '/pop-up-new-dark.svg' : '/pop-up-new-light.svg'}/>
                        <div>
                            <p className='font-bold'>New Project Available!</p>
                            <p>{props.name}</p>
                        </div>
                    </div>
                    <div className="pt-1 pr-1 h-fit" onClick={()=> setIsVisible(false)}>
                        <InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={true}/>
                    </div>
                </div>
        </motion.div>
        )}
        {isClicked && (
            <>
                <motion.div 
                data-lenis-prevent
                className="project-viewer"
                initial={{ opacity: 0.8, y: 14}}
                animate={{ opacity: 1, y: 0}}>
                    <ProjectPage theme={props.theme} name={props.name} description={props.description} info={props.info} data={props.data} filters={props.filters} shots={props.shots} programs={props.programs} choice={props.choice} shotsDescription={props.shotsDescription}/>
                    <div className="cursor-pointer absolute top-1 right-1" onClick={() => setIsClicked(false)}><InteractiveIcon theme={props.theme} inverse={true} rounded={false} type='X' small={false}/></div>
            </motion.div>
                <div data-lenis-prevent className="backdrop" onClick={() => setIsVisible(false)}></div>
            </>
        )}
        </>
        
    );
}

export default NewProjectToast;