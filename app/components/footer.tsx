export default function Footer() {

    const name :string[] = ["Marcos", "Moreno", "Gómez"] 
    const d = new Date();
    let year = d.getFullYear();

    return (
        <main className="footer">
            <div className="flex w-full bg-[var(--gray-50)] h-6 rounded-b-full">
            </div>
            <div className="flex flex-col w-full justify-start px-6 gap-4 pb-6 mt-auto">
                <div className="w-full flex flex-wrap justify-start gap-[0.7vw]">
                    {name.map((word, i) => {
                    return <h1 key={i} className="title z-2">{word}</h1>
                    })}
                </div>
                <p className="footer-text">marcos-moreno.dev - Copyright {year}</p>
            </div>
        </main>
    );
}