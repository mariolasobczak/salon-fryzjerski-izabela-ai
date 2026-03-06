export default function SocialProof() {
    const reviews = [
        {
            text: "Uwielbiam takie miejsca! Po pierwsze, świetny pierwszy kontakt. (...) Kiedy przyjechaliśmy na miejsce, świadomi, że musimy poczekać, spędziliśmy ten czas oczekiwania bardzo miło. Były rozmowy, kawa i dużo śmiechu, wraz z innymi klientami. (...) A co najważniejsze, bardzo wysokiej jakości usługa. Na pewno będziemy wracać! Szczerze polecam!",
            author: "Kuba Hanak",
        },
        {
            text: "ZAWSZE WRACAM ZADOWOLONA, SUPER DZIEWCZYNY DORADZĄ, AŻ SIĘ MIŁO WYCHODZI, TAK TRZYMAĆ.",
            author: "Agata Kukuryka",
        },
        {
            text: "Panie bardzo miłe a upięcia przez nie zrobione utrzymywały się przez dwa dni wesela. Serdecznie polecamy.",
            author: "Daniel Kuciński",
        }
    ];

    return (
        <section className="py-20 bg-surface border-y border-border px-4 relative overflow-hidden">

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                {/* Left column - Intro */}
                <div className="md:w-1/3 text-center md:text-left">
                    <h2 className="text-2xl md:text-4xl font-bold mb-4">Głos Naszych Klientów</h2>
                    <p className="text-foreground/70 font-light mb-6">
                        Opinie mówią same za siebie. Dołącz do grona zadowolonych osób, które na co dzień ufają naszemu doświadczeniu i cieszą się wspaniałymi efektami.
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-3">
                        <div className="flex text-primary-500">
                            {[1, 2, 3, 4].map((star) => (
                                <svg key={star} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            ))}
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-medium text-lg leading-tight">4.9 / 5.0</span>
                            <span className="text-xs text-foreground/50">Google Maps (52 opinie)</span>
                        </div>
                    </div>
                </div>

                {/* Right column - Testimonials */}
                <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((review, i) => (
                        <div key={i} className="bg-background p-6 rounded-2xl border border-border flex flex-col justify-between hover:border-primary-500/30 transition-colors">
                            <div>
                                <svg className="w-8 h-8 text-primary-500/20 mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                                <p className="text-foreground/80 font-light text-sm italic leading-relaxed mb-6">"{review.text}"</p>
                            </div>
                            <div className="font-medium text-primary-500 text-sm flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center text-[10px] text-foreground/70 uppercase">{review.author.charAt(0)}</div>
                                {review.author}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
