export default function FooterContact() {
    return (
        <footer className="relative bg-surface mt-20 pt-20 border-t border-border overflow-hidden">
            {/* Subtle glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-primary-500/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">

                    {/* Contact Info Card */}
                    <div className="bg-background/80 backdrop-blur-sm border border-border/50 p-8 md:p-12 rounded-3xl">
                        <h2 className="text-3xl font-bold mb-8 font-heading">
                            Czas Zrobić <span className="text-primary-500 italic font-light">Ten Krok</span>
                        </h2>

                        <div className="space-y-8">
                            <div>
                                <span className="text-xs uppercase tracking-widest text-foreground/50 block mb-2">Gdzie Nas Znajdziesz</span>
                                <div className="flex items-start gap-3">
                                    <svg className="w-6 h-6 text-primary-500 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    <span className="text-lg">ul. Jana Pawła II 47<br />99-400 Łowicz</span>
                                </div>
                            </div>

                            <div>
                                <span className="text-xs uppercase tracking-widest text-foreground/50 block mb-2">Rezerwacja Telefoniczna</span>
                                <a href="tel:+48504006561" className="flex items-center gap-3 group px-4 py-3 bg-primary-500/5 border border-primary-500/20 rounded-xl w-fit cursor-pointer hover:bg-primary-500/10 transition">
                                    <svg className="w-5 h-5 text-primary-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                    <span className="text-xl font-bold tracking-wider">504 006 561</span>
                                </a>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-foreground/50 block mb-2">Wtorek - Piątek</span>
                                    <span className="text-foreground/90 font-medium">10:00 - 18:00</span>
                                    <span className="text-xs text-foreground/50 block">(Pt. od 9:00 do 17:00)</span>
                                </div>
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-foreground/50 block mb-2">Sobota</span>
                                    <span className="text-foreground/90 font-medium">8:00 - 14:00</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Google Map with Pin */}
                    <div className="h-full min-h-[400px] w-full bg-background rounded-3xl border border-border overflow-hidden relative group">
                        <iframe
                            src="https://maps.google.com/maps?q=Zak%C5%82ad%20Fryzjerski%20%22IZABELA%22,%20Jana%20Paw%C5%82a%20II%2047,%2099-400%20%C5%81owicz&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 w-full h-full grayscale-[50%] contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                        ></iframe>
                    </div>
                </div>

                <div className="border-t border-border/50 py-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-foreground/40">
                    <p>&copy; {new Date().getFullYear()} Zakład Fryzjerski Izabela Bożena Stolarczyk. Wszelkie prawa zastrzeżone.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-foreground transition-colors">Ochrona Prywatności</a>
                        <a href="#" className="hover:text-foreground transition-colors">Cennik</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
