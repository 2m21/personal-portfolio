export default function ProgramBadge(props: any) {

    return (
        <div className="program-badge">
            <img className="h-6" src={props.img}/>
            <p>{props.text}</p>
        </div>
    )
}