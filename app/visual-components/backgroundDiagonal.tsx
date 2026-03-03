const reps : number = 60;

export default function BackgroundDiagonal() {

    return (
        <div className="absolute -top-100 -left-20 z-1 h-full w-full flex flex-col rotate-45 gap-8 items-center justify-start">
            {Array(reps).fill(null).map((_, i : number) => (
                <div key={i} className="h-px w-[400%] border border-dashed border-[0.5px] border-[var(--gray-200)]"></div>
            ))}
        </div>
    )
}