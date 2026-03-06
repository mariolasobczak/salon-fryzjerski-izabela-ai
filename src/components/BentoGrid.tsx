export default function BentoGrid() {
    return (
        <section id="uslugi" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 font-heading">
                    Więcej niż <span className="text-primary-500 italic font-light">Strzyżenie</span>
                </h2>
                <p className="text-foreground/70 max-w-2xl mx-auto font-light">
                    Specjalizujemy się w zaawansowanych technikach, które wymagają wiedzy i precyzji. Poznaj nasze flagowe usługi.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 auto-rows-[300px] gap-4 md:gap-6">

                {/* Main large card - Colorization */}
                <div className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl bg-surface border border-border group hover:border-primary-500/30 transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-surface to-background/50 z-10"></div>
                    {/* Image Background */}
                    <div className="absolute inset-0 bg-[url('/images/bento-colorization.png')] bg-cover bg-center bg-no-repeat opacity-40 group-hover:opacity-50 transition-opacity duration-700 group-hover:scale-105"></div>

                    <div className="absolute inset-0 z-20 p-8 md:p-12 flex flex-col justify-end">
                        <span className="px-3 py-1 text-xs font-semibold bg-primary-500/10 text-primary-500 rounded-full w-fit mb-4 border border-primary-500/20 backdrop-blur-md">Bestseller</span>
                        <h3 className="text-3xl md:text-4xl font-bold mb-3">Mistrzowska Koloryzacja</h3>
                        <p className="text-foreground/80 max-w-md font-light leading-relaxed mb-6">
                            Sombre, Ombre, Air Touch i wielowymiarowe koloryzacje 3D. Tworzymy płynne przejścia, które zachowują naturalny wygląd przy odroście i nie obciążają kondycji włosa.
                        </p>
                        <div className="flex gap-4">
                            <span className="text-xs text-foreground/60 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-secondary-500"></span> Dekoloryzacja</span>
                            <span className="text-xs text-foreground/60 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-secondary-500"></span> Tonowanie</span>
                            <span className="text-xs text-foreground/60 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-secondary-500"></span> Refleksy</span>
                        </div>
                    </div>
                </div>

                {/* Small card - Keratin */}
                <div className="relative overflow-hidden rounded-3xl bg-surface border border-border group hover:border-primary-500/30 transition-all duration-300">
                    <div className="absolute inset-0 bg-[url('/images/bento-keratin.png')] bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent z-10"></div>
                    <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
                        <h3 className="text-2xl font-bold mb-2 text-primary-500">Rekonstrukcja</h3>
                        <p className="text-sm text-foreground/70 font-light">
                            Zabiegi keratynowe i głęboka odbudowa zniszczonych struktur włosa. Odzyskaj jedwabną gładkość na długie miesiące.
                        </p>
                    </div>
                    {/* Subtle Icon or decoration */}
                    <svg className="absolute top-6 right-6 w-12 h-12 text-foreground/5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                </div>

                {/* Small card - SPA */}
                <div className="relative overflow-hidden rounded-3xl bg-surface border border-border group hover:border-primary-500/30 transition-all duration-300">
                    <div className="absolute inset-0 z-10 p-6 flex flex-col h-full">
                        <h3 className="text-2xl font-bold mb-2">Relaks & SPA</h3>
                        <p className="text-sm text-foreground/70 font-light flex-grow">
                            Prawdziwe piękno zaczyna się od zdrowej skóry głowy.
                        </p>
                        <ul className="space-y-2 text-sm text-foreground/80">
                            <li className="flex items-center gap-2"><svg className="w-4 h-4 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5 5l10 -10"></path></svg> Fryzjerski masaż głowy</li>
                            <li className="flex items-center gap-2"><svg className="w-4 h-4 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5 5l10 -10"></path></svg> Peeling skóry głowy</li>
                            <li className="flex items-center gap-2"><svg className="w-4 h-4 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5 5l10 -10"></path></svg> Profesjonalne maski</li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
}
