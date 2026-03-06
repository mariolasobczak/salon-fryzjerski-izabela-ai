import React from 'react';

export default function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 md:px-8">
            {/* Background Gradient & Overlay */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent z-10" />
            <div className="absolute inset-0 bg-background/60 z-10" />

            {/* Background Image */}
            <div className="absolute inset-0 bg-[url('/images/hero-hair.png')] bg-cover bg-center bg-no-repeat z-0" />
            <div className="absolute inset-0 bg-background/60 z-10" />

            {/* Content */}
            <div className="relative z-20 max-w-4xl mx-auto text-center mt-16 md:mt-24">
                {/* Decorative element */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-surface/80 backdrop-blur-sm mb-8 animate-fade-in-up">
                    <span className="text-primary-500 text-sm font-medium tracking-wider uppercase">Salon Fryzjerski Izabela w Łowiczu</span>
                    <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                    </span>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground to-primary-500 leading-tight md:leading-[1.1] mb-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    Odkryj Pełen Potencjał <br className="hidden md:block" />
                    <span className="text-primary-500 italic font-light drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">Swoich Włosów</span>
                </h1>

                <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 font-sans font-light leading-relaxed animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    Zaufaj doświadczeniu od 2018 roku. Specjalizujemy się w zaawansowanych koloryzacjach (Sombre, Ombre), keratynowym prostowaniu oraz trychologicznym SPA.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    <a href="tel:+48504006561" className="group relative w-full sm:w-auto overflow-hidden rounded-full bg-primary-500 px-8 py-4 text-background font-medium tracking-wide transition-all hover:bg-primary-600 hover:scale-[1.02] shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            Zadzwoń i Umów Wizytę
                        </span>
                    </a>

                    <a href="#uslugi" className="w-full sm:w-auto px-8 py-4 rounded-full border border-border text-foreground hover:bg-surface transition-all">
                        Zobacz Metamorfozy
                    </a>
                </div>

                {/* Trust Badges & Awards */}
                <div className="mt-12 flex flex-col items-center justify-center gap-4 opacity-90 animate-fade-in-up" style={{ animationDelay: '400ms' }}>

                    <div className="flex flex-wrap items-center justify-center gap-6">
                        {/* Google Reviews */}
                        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-surface/50 border border-border/50 backdrop-blur-sm">
                            <div className="flex text-primary-500">
                                {/* 4.9 Stars representation */}
                                {[1, 2, 3, 4].map((star) => (
                                    <svg key={star} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                                ))}
                                {/* Half star */}
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="text-sm font-bold text-foreground">4.9 / 5.0 w Google</span>
                                <span className="text-[10px] uppercase tracking-wider text-foreground/60">Ponad 50 opinii</span>
                            </div>
                        </div>

                        <div className="h-8 w-px bg-border hidden sm:block"></div>

                        {/* Award Badge */}
                        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-gradient-to-r from-primary-500/10 to-transparent border border-primary-500/30 backdrop-blur-sm">
                            <svg className="w-8 h-8 text-primary-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                            <div className="flex flex-col text-left">
                                <span className="text-sm font-bold text-primary-500">Wyróżniony Salon</span>
                                <span className="text-[10px] uppercase tracking-wider text-foreground/70">Laureat Orły Fryzjerstwa</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
