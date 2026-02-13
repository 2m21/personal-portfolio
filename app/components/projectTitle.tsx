export default function ProjectTitle(props : any) {

    return (
        <div className='flex flex-col gap-3 pl-[3vw] py-[4vh] items-start]'>
            <h2 className='text-h1 font-extrabold leading-none'>{ props.text }</h2>
            <div className='flex w-full h-[0.2vh] bg-[var(--gray-950)] my-1'></div>
        </div>
    )
}