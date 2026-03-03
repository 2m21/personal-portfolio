const keywords :string[] = ["Web Design", "UX & UI Design", "Interactive Design", "Web Development", "Graphic Design", "Animation", "Branding"];

export default function AutoScrollBar(props: any) {

    return (
    <main>
        <div className="auto-scroll-bar">
            <ul>
                {keywords.map((keyword, i) => {
                    return <li className='scroll-bar-keyword' key={i}>{keyword}</li>
                })}
            </ul>
            <ul aria-hidden>
                {keywords.map((keyword, i) => {
                    return <li className='scroll-bar-keyword' key={i}>{keyword}</li>
                })}
            </ul>
        </div>
        <div className="auto-scroll-bar-inverse">
            <ul>
                {keywords.map((keyword, i) => {
                    return <li className='scroll-bar-keyword' key={i}>{keyword}</li>
                })}
            </ul>
            <ul aria-hidden>
                {keywords.map((keyword, i) => {
                    return <li className='scroll-bar-keyword' key={i}>{keyword}</li>
                })}
            </ul>
        </div>
    </main>
        
    );
}