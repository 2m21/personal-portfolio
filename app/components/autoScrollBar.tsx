import InteractiveIcon from './interactiveIcon';

export default function AutoScrollBar(props: any) {

    const mainColorLight : string = '#010923';
    const mainColorDark : string = '#E6ECFE';

    return (
    <main id='projects'>
        <div className="auto-scroll-bar">
            <ul>
                <li>WEB DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft' small={false}/>
                </li>
                <li>UX & UI DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft'small={false}/>
                </li>
                <li>INTERACTIVE DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft'small={false}/>
                </li>
                <li>WEB DEVELOPMENT</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft'small={false}/>
                </li>
                <li>BRANDING</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft'small={false}/>
                </li>
                <li>GRAPHIC DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft'small={false}/>
                </li>
                <li>ANIMATION</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowLeft'small={false}/>
                </li>
            </ul>
            <ul aria-hidden>
                <li>WEB DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>UX & UI DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>INTERACTIVE DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>WEB DEVELOPMENT</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>BRANDING</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>GRAPHIC DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>ANIMATION</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
            </ul>
        </div>
        <div className="auto-scroll-bar-inverse">
            <ul>
                <li>WEB DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>UX & UI DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>INTERACTIVE DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>WEB DEVELOPMENT</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>BRANDING</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>GRAPHIC DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>ANIMATION</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
            </ul>
            <ul aria-hidden>
                <li>WEB DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>UX & UI DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>INTERACTIVE DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>WEB DEVELOPMENT</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>BRANDING</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>GRAPHIC DESIGN</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
                <li>ANIMATION</li>
                <li>
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type='ArrowRight'small={false}/>
                </li>
            </ul>
        </div>
    </main>
        
    );
}