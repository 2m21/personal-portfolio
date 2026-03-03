export default function SectionTitle(props:any) {

    return (
        <div className="w-full flex flex-col gap-2 px-[5vw] pt-[10vh] pb-[4vh]">
            {props.overtext && <p className="project-filter-badge">{props.overtext}</p>}
            <div id={props.id} className="w-full flex gap-3">
                {props.text.map((word:string, i:number) => {
                    return <h2 key={i} className="subtitle">{word}</h2>
                })}
            </div>
        </div>
    )
}