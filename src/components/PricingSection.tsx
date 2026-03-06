export default function PricingSection() {
    const services = [
        {
            title: "Koloryzacja Sombre / Ombre",
            price: "od 350 zł",
            description: "Płynne przejścia tonalne, idealne dla efektu muśnięcia słońcem. W cenie: Mycie + Ochrona w trakcie zabiegu + Tonowanie + Maska relaksująca + Modelowanie."
        },
        {
            title: "Koloryzacja 3D / Air Touch",
            price: "od 450 zł",
            description: "Zaawansowana technika wielowymiarowa pozwalająca na najdłuższy czas między wizytami. W cenie: Kompletna usługa z pielęgnacją premium i modelowaniem."
        },
        {
            title: "Keratynowe Prostowanie / Rekonstrukcja",
            price: "od 300 zł",
            description: "Głęboka odbudowa łodygi włosa i ujarzmienie puszenia na wiele miesięcy. Cena uzależniona od zużycia preparatu i długości włosów."
        },
        {
            title: "Strzyżenie Damskie z Pielęgnacją",
            price: "od 120 zł",
            description: "Precyzyjne cięcie dobrane do kształtu twarzy. W cenie: Diagnoza skóry głowy, mycie z masażem, odżywienie i profesjonalne modelowanie."
        }
    ];

    return (
        <section className="py-24 px-4 md:px-8 max-w-5xl mx-auto" id="cennik">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
                    Wartość Twojego <span className="text-primary-500 italic font-light">Piękna</span>
                </h2>
                <p className="text-foreground/70 max-w-2xl mx-auto font-light">
                    Transparentne ceny. Wybierając "Izabelę" płacisz za pełen rytuał – mycie z masażem, najlepsze maski i modelowanie są zawsze standardem, nie "opcją dodatkową".
                </p>
            </div>

            <div className="space-y-6">
                {services.map((service, index) => (
                    <div key={index} className="flex flex-col md:flex-row justify-between p-6 md:p-8 rounded-2xl bg-surface border border-border hover:border-primary-500/50 transition-colors group">
                        <div className="md:w-3/4 mb-4 md:mb-0 pr-0 md:pr-8">
                            <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary-500 transition-colors">{service.title}</h3>
                            <p className="text-sm font-light text-foreground/70 leading-relaxed">
                                {service.description}
                            </p>
                        </div>

                        <div className="md:w-1/4 flex items-center md:justify-end border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0">
                            <div className="flex flex-col items-start md:items-end">
                                <span className="text-xs text-foreground/50 tracking-wide uppercase mb-1">Inwestycja</span>
                                <span className="text-3xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-500">{service.price}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-16 text-center">
                <p className="text-sm text-foreground/50 italic mb-8">
                    * Ceny mają charakter orientacyjny. Ostateczna kwota zależy od ilości zużytego materiału i jest ustalana przed rozpoczęciem usługi.
                </p>

                <a href="tel:+48504006561" className="inline-flex items-center gap-2 group relative overflow-hidden rounded-full bg-transparent px-8 py-4 text-primary-500 font-medium tracking-wide transition-all border border-primary-500 hover:bg-primary-500 hover:text-background">
                    Konsultacja z Wyceną
                </a>
            </div>
        </section>
    );
}
