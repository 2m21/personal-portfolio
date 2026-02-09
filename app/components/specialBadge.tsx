import "../globals.css";

function SpecialBadge(props: any) {

    return(
        <div className='grid'>
            <div className="grid-top-left"></div>
            <div className="grid-top-center"></div>
            <div className="grid-top-right"></div>
            <div className="grid-left"></div>
            <p className='grid-center'>{props.text}</p>
            <div className="grid-right"></div>
            <div className="grid-bottom-left"></div>
            <div className="grid-bottom-center"></div>
            <div className="grid-bottom-right"></div>
        </div>
    );
}

export default SpecialBadge;