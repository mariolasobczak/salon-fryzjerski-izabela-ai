export default function AboutSection() {
    return (
        <section className="py-24 px-4 md:px-8 bg-background relative" id="o-nas">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">

                {/* Image Placeholder */}
                <div className="w-full md:w-1/2 relative">
                    <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-surface border border-border relative z-10">
                        {/* Replace with real photo of owner later */}
                        <div className="absolute inset-0 bg-[url('/images/about-styling.png')] bg-cover bg-center opacity-70 grayscale-[20%] mix-blend-luminosity hover:grayscale-0 hover:mix-blend-normal transition-all duration-700"></div>
                    </div>
                    {/* Decorative frame */}
                    <div className="absolute -inset-4 border border-primary-500/20 rounded-[2rem] z-0 translate-y-4 translate-x-4 hidden md:block"></div>
                </div>

                {/* Text Content */}
                <div className="w-full md:w-1/2">
                    <span className="text-secondary-500 font-medium tracking-widest uppercase text-sm mb-2 block">Poznaj Eksperta</span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading">
                        Tworzę więcej niż <br />
                        <span className="text-primary-500 italic font-light">piękne fryzury</span>
                    </h2>

                    <div className="space-y-6 text-foreground/80 font-light leading-relaxed">
                        <p>
                            Nazywam się Bożena Stolarczyk. Od 2018 roku prowadzę Zakład Fryzjerski "Izabela" w Łowiczu z jedną misją: zapewnić kobietom profesjonalną obsługę, na jaką zasługują i sprawić, by wyjście od fryzjera budowało ich pewność siebie na długie tygodnie.
                        </p>
                        <p>
                            Każde włosy mają swoją historię. Moim zadaniem jest jej wysłuchanie. Stale się szkolę w zakresie najnowszych technik koloryzacji i trychologii, aby dobierać zabiegi idealnie do struktury. Używam tylko sprawdzonych, ekskluzywnych kosmetyków, bo zdrowie włosa to podstawa każdego dobrego koloru.
                        </p>
                        <p className="font-medium text-foreground">
                            Zapraszam do miejsca, gdzie poczujesz się po prostu wyjątkowo.
                        </p>
                    </div>

                    <div className="mt-10 py-6 border-t border-border flex gap-8">
                        <div>
                            <div className="text-3xl font-bold text-primary-500 mb-1">6+</div>
                            <div className="text-xs text-foreground/60 uppercase tracking-widest">Lat Doświadczenia<br />jako salon "Izabela"</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-primary-500 mb-1">100%</div>
                            <div className="text-xs text-foreground/60 uppercase tracking-widest">Zadowolenia<br />Stałej Bazy Klientek</div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
