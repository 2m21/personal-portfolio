export default function Footer() {

    const d = new Date();
    let year = d.getFullYear();

    return (
        <main className="footer">
            <div className="flex flex-col flex-1 gap-3">
                <h3 className="footer-title">Marcos Moreno Gómez</h3>
                <p className="footer-text">marcosmoreno.dev - Copyright {year}</p>
            </div>
            <div className="flex flex-col gap-0 items-start md:items-end w-[50%] md:w-[20%]">
                <p className="md:text-right font-bold">Website designed with love</p>
                <h6 className="md:text-right font-light">Milano, Italia</h6>
            </div>
        </main>
    );
}