'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { CodeXml, Layers, Database, Palette, MousePointerClick, Circle, CircleCheck} from 'lucide-react'
 
const categories :string[] = ["Web Design & Development", "CMS", "Graphic Design", "Animation", "Digital Marketing"];
const stack :[string, number][] = [["Next.js", 0], ["React", 0], ["Wordpress", 1], ["Figma", 0], ["Adobe Illustrator", 2], ["Javascript", 0], ["Typescript", 0], ["Adobe Photoshop", 2], ["Tailwind CSS", 0], ["Wix Studio", 1], ["Framer Motion", 0], ["Google Search Console", 4], ["CSS", 0], ["Adobe After Effects", 3], ["Magento", 1], ["SEMRush", 4], ["Adobe InDesign", 2], ["HTML", 0], ["Rive", 3], ["Google Analytics", 4]];




const web_development_cat :string[] = ["Next.js", "React", "Javascript", "Typescript", "CSS", "HTML5"];
const web_design_cat :string[] = ["Figma", "Motion", "Lucide", "Flexoki", "Lenis Smooth Scroll"];
const web_cms_cat :string[] = ["Wordpress", "Wix Studio", "Magento"];
const graphic_design_cat :string[] = ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign"];
const animation_cat :string[] = ["Rive", "Adobe After Effects"];

const subcategories :string[][] = [web_development_cat, web_design_cat, web_cms_cat, graphic_design_cat, animation_cat];

export default function TechStackSection() {

    const [currentIndex, setCurrentIndex] = useState<number | null>(null);
    const [activeFilters, setActiveFilters] = useState<number[]>([0, 1, 2, 3, 4]);
    const toggleFilter = (filterIndex: number) => {
        setActiveFilters(prevFilters  => {
            if(prevFilters.includes(filterIndex)) {
                return prevFilters.filter(f => f !== filterIndex);
            } else {
                return [...prevFilters, filterIndex];
            }
        });
    };
    const filteredStack = stack.filter(program => 
        activeFilters.some(filter => program[1] === filter)
    );

    const triangle = (index: number) => {
        if(index === 2) {
            return "self-center";
        } else if (index === 3) {
            return "self-end";
        } else if (index === 4) {
            return "self-end";
        }
    };

    return (
        <div className="h-[90vh] flex gap-4 p-4 items-start justify-start px-[5vw]">
            <div
            onMouseLeave={() => setCurrentIndex(null)}
            className='flex flex-1 items-start justify-start'>
                <ul
                className="selection-list">
                    {categories.map((item, i) => {
                        const isActive : boolean = activeFilters.includes(i);
                        return <motion.li
                        onMouseEnter={() => setCurrentIndex(i)}
                        whileTap={{scale: 0.99}}
                        transition={{duration: 0.16, ease: [0.15, 0.18, 0.13, 1]}}
                        onClick={() => toggleFilter(i)}
                        key={i}>
                            <div>
                                {i === 0 && <CodeXml size='16'/>}
                                {i === 1 && <Layers size='16'/>}
                                {i === 2 && <Database size='16'/>}
                                {i === 3 && <Palette size='16'/>}
                                {i === 4 && <MousePointerClick size='16'/>}
                                <p>{item}</p>
                            </div>
                            {isActive ? <CircleCheck size="16"/> : <Circle size="16"/>}
                        </motion.li>
                        })}
                </ul>
            </div>
            <div className='relative flex-3 border border-[var(--gray-200)] rounded-2xl p-1 h-full w-full'>
                <div className='grid grid-cols-3 grid-rows-5 grid-flow-row gap-1 h-full'>
                <AnimatePresence>
                {filteredStack.map((item, index) => {
                    return <motion.div
                    key={index}
                    variants={{
                        hidden:{
                            opacity: 0,
                            y: 5,
                        },
                        default:{
                            opacity: 1,
                            y: 0,
                        }
                    }}
                    initial={"hidden"}
                    exit={"hidden"}
                    animate={"default"}
                    transition={{duration: 0.15, ease: [0.15, 0.18, 0.13, 1]}}
                    className='flex flex-col justify-between border border-[var(--gray-200)] rounded-xl p-3'>
                        <p className='project-filter-badge'>{categories[item[1]]}</p>
                        <p>{item[0]}</p>
                    </motion.div>
                })}
                </AnimatePresence>
            </div>
                <div className='absolute top-0 left-0 w-full h-full grid grid-cols-3 grid-rows-5 grid-flow-row gap-1 h-full border border-[var(--gray-200)] rounded-2xl p-1'>
                    {Array(15).fill(null).map((_, index : number) => (
                        <div key={index} className='flex flex-col border border-[var(--gray-100)] rounded-xl p-3'></div>
                    ))}
                </div>
            </div>
        </div>
    )
}