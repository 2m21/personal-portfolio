import ProgramBadge from './programBadge'
import ProjectTitle from './projectTitle'

export default function AboutMe(props: any) {

    return (
        <div className="about" id="about">
            <ProjectTitle text="About"/>
            <div className='flex flex-row gap-[4vw] h-[80vh] ml-[3vw] pr-[3vw] pb-[2vh] border-b'>
                <div className='flex flex-col justify-between h-full w-[40vw]'>
                    <img className='w-[8vw]' src="/about-gifs/web-design-icon.gif"/>
                    <h3 className='text-h3'>I design & develop custom websites made from scratch in React & Next.js, oh and also a bunch of really cool tech & my creative skills.</h3>
                </div>
                <div className='flex-1 h-full relative overflow-hidden'>
                    <img className='object-cover' src="/parallax-img/Parallax-Square-1.jpg"/>
                </div>
            </div>
            <div className='flex flex-row gap-[4vw] h-[80vh] ml-[3vw] pr-[3vw] pb-[2vh] border-b'>
                <div className='flex flex-col justify-between h-full w-[40vw]'>
                    <img className='w-[8vw]' src="/about-gifs/web-design-icon.gif"/>
                    <h3 className='text-h3'>I design & develop custom websites made from scratch in React & Next.js, oh and also a bunch of really cool tech & my creative skills.</h3>
                </div>
                <div className='flex-1 h-full relative overflow-hidden'>
                    <img className='object-cover' src="/parallax-img/Parallax-Square-1.jpg"/>
                </div>
            </div>
            <div className='flex flex-row gap-[4vw] h-[80vh] ml-[3vw] pr-[3vw] pb-[2vh] border-b'>
                <div className='flex flex-col justify-between h-full w-[40vw]'>
                    <img className='w-[8vw]' src="/about-gifs/web-design-icon.gif"/>
                    <h3 className='text-h3'>I design & develop custom websites made from scratch in React & Next.js, oh and also a bunch of really cool tech & my creative skills.</h3>
                </div>
                <div className='flex-1 h-full relative overflow-hidden'>
                    <img className='object-cover' src="/parallax-img/Parallax-Square-1.jpg"/>
                </div>
            </div>
            <div className="h-fit w-full pb-10">
                <div className='flex flex-col h-fit w-full gap-2 justify-stretch border border-dashed p-2'>
                    <div className="flex flex-row h-[70vh] gap-2">
                        <div className="flex flex-col w-full h-full">
                            <div className='about-info-block flex flex-col items-stretch border-x border-t'>
                                    <div className='flex flex-col flex-1 gap-0 py-4 px-4'>
                                        <h4>Web Design & Development</h4>
                                        <p>Designing & developing custom-made websites with React and Next.js, with a special care for animations and graphics.</p>
                                    </div>
                                    <div className='about-program-badge-list'>
                                        <ProgramBadge text="React" img={props.theme ? "/about-icons/program-icon-react-dark.svg" : "/about-icons/program-icon-react-light.svg"}/>
                                        <ProgramBadge text="Next.js" img={props.theme ? "/about-icons/program-icon-next-dark.svg" : "/about-icons/program-icon-next-light.svg"}/>
                                        <ProgramBadge text="Tailwind CSS" img={props.theme ? "/about-icons/program-icon-tailwind-dark.svg" : "/about-icons/program-icon-tailwind-light.svg"}/>
                                        <ProgramBadge text="Figma" img={props.theme ? "/about-icons/program-icon-figma-dark.svg" : "/about-icons/program-icon-figma-light.svg"}/>
                                        <ProgramBadge text="Wordpress" img={props.theme ? "/about-icons/program-icon-wordpress-dark.svg" : "/about-icons/program-icon-wordpress-light.svg"}/>
                                        <ProgramBadge text="Wix Studio" img={props.theme ? "/about-icons/program-icon-wix-dark.svg" : "/about-icons/program-icon-wix-light.svg"}/>
                                </div>
                            </div>
                            <div className='flex-1 overflow-hidden border'>
                                <img className="w-full h-full object-cover" src="/about-img/web-design-background.jpg"/>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:h-[70vh] gap-2">
                        <div className="flex flex-col flex-1">
                            <div className='about-info-block flex flex-col items-stretch border-x border-t'>
                                    <div className='flex flex-col flex-1 gap-0 py-4 px-4'>
                                        <h4>Graphic Design</h4>
                                        <p>Color palette, typography, structure & contrast: everything that makes a graphic scream "wow".</p>
                                    </div>
                                    <div className='about-program-badge-list'>
                                        <ProgramBadge text="Illustrator" img={props.theme ? "/about-icons/program-icon-illustrator-dark.svg" : "/about-icons/program-icon-illustrator-light.svg"}/>
                                        <ProgramBadge text="Photoshop" img={props.theme ? "/about-icons/program-icon-photoshop-dark.svg" : "/about-icons/program-icon-photoshop-light.svg"}/>
                                        <ProgramBadge text="InDesign" img={props.theme ? "/about-icons/program-icon-indesign-dark.svg" : "/about-icons/program-icon-indesign-light.svg"}/>
                                    </div>
                            </div>
                            <div className='flex-1 overflow-hidden border'>
                                <img className="w-full h-full object-cover" src="/about-img/graphic-design-background.jpg"/>
                            </div>
                        </div>
                        <div className="flex flex-col md:w-[40%]">
                            <div className='about-info-block flex flex-col items-stretch border-x border-t'>
                                    <div className='flex flex-col flex-1 gap-0 py-4 px-4'>
                                        <h4>Animation & Micro-Interactions</h4>
                                        <p>Micro-interactions: the foundation of every great digital product.</p>
                                    </div>
                                    <div className='about-program-badge-list'>
                                        <ProgramBadge text="Rive" img={props.theme ? "/about-icons/program-icon-rive-dark.svg" : "/about-icons/program-icon-rive-light.svg"}/>
                                        <ProgramBadge text="After Effects" img={props.theme ? "/about-icons/program-icon-after-effects-dark.svg" : "/about-icons/program-icon-after-effects-light.svg"}/>
                                        <ProgramBadge text="Figma" img={props.theme ? "/about-icons/program-icon-figma-dark.svg" : "/about-icons/program-icon-figma-light.svg"}/>
                                    </div>
                            </div>
                            <div className='overflow-hidden flex-1 border'>
                                <video 
                                className="w-full h-full object-cover"
                                autoPlay
                                loop
                                muted
                                playsInline
                                ><source src="/about-img/animation-background-no-text-small.mp4" type="video/mp4"/></video>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:h-[70vh] gap-2">    
                        <div className="flex flex-col md:w-[55%] ">
                            <div className='about-info-block flex flex-col items-stretch border-x border-t'>
                                    <div className='flex flex-col flex-1 gap-0 py-4 px-4'>
                                        <h4>App Design</h4>
                                        <p>Designing valuable apps that deserve to be on your phone.</p>
                                    </div>
                                    <div className='about-program-badge-list'>
                                        <ProgramBadge text="Figma" img={props.theme ? "/about-icons/program-icon-figma-dark.svg" : "/about-icons/program-icon-figma-light.svg"}/>
                                    </div>
                            </div>
                            <div className='flex-1 overflow-hidden border'>
                                <img className="w-full h-full object-cover" src="/about-img/app-design-background.jpg"/>
                            </div>
                        </div>
                        <div className="flex flex-col flex-1 ">
                            <div className='about-info-block flex flex-col items-stretch border-x border-t'>
                                    <div className='flex flex-col flex-1 gap-0 py-4 px-4'>
                                        <h4>Branding</h4>
                                        <p>Transmiting emotions & values using text, shapes & colors.</p>
                                    </div>
                                    <div className='about-program-badge-list'>
                                        <ProgramBadge text="Illustrator" img={props.theme ? "/about-icons/program-icon-illustrator-dark.svg" : "/about-icons/program-icon-illustrator-light.svg"}/>
                                        <ProgramBadge text="Photoshop" img={props.theme ? "/about-icons/program-icon-photoshop-dark.svg" : "/about-icons/program-icon-photoshop-light.svg"}/>
                                    </div>
                            </div>
                            <div className='flex-1 overflow-hidden border'>
                                <img className="w-full h-full object-cover" src="/about-img/branding-design-background.jpg"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}