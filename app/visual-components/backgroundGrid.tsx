const vertical_reps : number = 20;
const horizonal_reps : number = 20;

export default function BackgroundGrid(){

    return(
        <div className="absolute top-0 left-0 z-1 h-screen flex flex-col items-center justify-start">
            {Array(horizonal_reps).fill(null).map((_, i : number) => (
                <div key={i} className="flex">
                    {Array(vertical_reps).fill(null).map((_, i : number) => (<Square key={i}/>))}
                </div>
            ))}
        </div>
    )
}

const Square = () => {
    return (
        <div id="square" className="background-square">

            {/* Top Left Corner */}
            <div className="background-square-top-left-corner"></div>

            {/* Top Right Corner */}
            <div className="background-square-top-right-corner"></div>

            {/* Bottom Left Corner */}
            <div className="background-square-bottom-left-corner"></div>

            {/* Bottom Right Corner */}
            <div className="background-square-bottom-right-corner"></div>
        </div>
    )
}