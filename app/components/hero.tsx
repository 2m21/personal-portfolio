import "../globals.css";
import MainButton from "./mainButton";
import TertiaryButton from "./tertiaryButton";
import BackgroundGrid from "../visual-components/backgroundGrid";
import SpecialBadge from "./specialBadge";

function Hero(props: any) {

    const programs : string[] =['React', 'Next.js', 'Wordpress', 'Wix Studio', 'Magento']; 
    const title : string[] = ["Hi!", "I'm", "Marcos,", "I", "design", "&", "develop", "digital", "experiences."];

    return (
    <div className="relative top-0 flex hero-background overflow-hidden">
        <BackgroundGrid/>
        <div className='flex flex-col w-full items-start justify-center h-screen px[3vw] md:px-[14vw] gap-8'>  
            <div className="flex flex-wrap gap-[0.7vw]">
                {title.map((word, i) => {
                return <h1 key={i} className="title z-2">{word}</h1>
            })}
            </div>
            <div className="z-2 flex gap-3 items-center">
                <ul className="flex gap-3">
                    {programs.map((p, i) => {
                        return <li key={i}><SpecialBadge text={p}/></li>
                    })}
                </ul>
            </div>
            <div className="flex flew-row gap-3 items-center">
                <a className="z-2" href='#projects'>
                    <MainButton theme={props.theme} text='Recent projects' icon='ArrowDown'/>
                </a>
                <a className="z-2" href="https://github.com/2m21" target="_blank">
                    <TertiaryButton inverse={false} text='GitHub'/>
                </a>
            </div>
        </div>
    </div>
    );
}

export default Hero;