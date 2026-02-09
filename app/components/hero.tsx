import "../globals.css";
import MainButton from "./mainButton";
import TertiaryButton from "./tertiaryButton";

function Hero(props: any) {

    return (
        <div className='flex flex-col w-full items-left justify-end h-screen pl-12 pr-[20%] pb-12 gap-4 hero-background'>  
            <img className='h-10 w-fit' src={props.theme ? '/new-logo-green.svg' : '/new-logo-black.svg'}/>
            <h1 className="title">DESIGNING & DEVELOPING <span className="title-special">SINCE 2017</span></h1>
            <p><span className="make-dark-text">Hi! I’m Marcos,</span> I design and develop things on the internet.</p>
            <div className="flex flew-row gap-3 items-center">
                <a href='#projects'>
                    <MainButton theme={props.theme} text='Latest projects' icon='ArrowRight'/>
                </a>
                <a href="#about">
                    <TertiaryButton inverse={false} text='About'/>
                </a>
            </div>
        </div>
    );
}

export default Hero;