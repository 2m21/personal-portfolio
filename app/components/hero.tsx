import "../globals.css";
import MainButton from "./mainButton";
import TertiaryButton from "./tertiaryButton";

function Hero(props: any) {

    return (
        <div className='flex flex-col w-full items-left justify-center md:justify-end h-screen pl-[3vw] md:pl-12 pr-[20vw] md:pr-[50vw] md:pb-12 gap-4 hero-background'>  

            <h1 className="title">Designing & Developing <span className="title-special">since 2017</span></h1>
            <p><span className="make-dark-text">Hi! I’m Marcos,</span> I design and develop things on the internet.</p>
            <div className="flex flew-row gap-3 items-center">
                <a href='#projects'>
                    <MainButton theme={props.theme} text='Latest projects' icon='ArrowDown'/>
                </a>
                <a href="#about">
                    <TertiaryButton inverse={false} text='About'/>
                </a>
            </div>
        </div>
    );
}

export default Hero;