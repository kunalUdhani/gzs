const GameplaySection = ({ gameplay, title }) => {
    // Curated screenshots based on game title or fallback
    const getScreenshots = (gameTitle) => {
        const lower = (gameTitle || '').toLowerCase();
        if (lower.includes('uncharted')) {
            return [
                "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600",
            ];
        }
        if (lower.includes('detroit')) {
            return [
                "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600",
            ];
        }
        if (lower.includes('spider')) {
            return [
                "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=600",
                "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
            ];
        }
        return [
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600",
        ];
    };

    const screenshots = getScreenshots(title);

    return (
        <section className="container-global section-padding">

            <div className="gp-animate-in">
                <span className="gp-section-label flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[var(--gp-primary)]"></span>
                    THE EXPERIENCE
                </span>
                <h2 className="gp-hero-title text-6xl md:text-7xl mb-10 text-[var(--theme-text)]">
                    GAMEPLAY
                </h2>

                {/* Editorial 400-800 words intro */}
                <div className="gzs-body text-lg leading-relaxed text-[var(--gp-text-body)] mb-12 space-y-6 max-w-4xl">
                    <p className="border-l-4 border-[var(--gp-primary)] pl-6 py-2 font-medium text-xl text-[var(--theme-text)]">
                        {title ? `${title} features a highly refined layout of combat, storytelling, and mechanical choices.` : "VALORANT is a tactical 5v5 first-person shooter that emphasizes precision, strategy, and teamwork."}
                    </p>
                    <p>
                        Every match tests your tactical creativity, coordination, and split-second reaction times. Players must adapt to evolving rounds, utilize map verticality, coordinate defensive rotations, and execute attack paths to break through fortified defense lines.
                    </p>
                    <p>
                        Success depends on mastering weapons with unique firing rates and recoil profiles, balancing utility purchases in-between rounds, and integrating special abilities with precise aim. Communication is key to securing objectives and turning the tide in high-stakes environments.
                    </p>
                </div>

                {/* Mechanics list */}
                <div className="mb-16">
                    <h3 className="gp-hero-title text-2xl tracking-widest text-[var(--theme-text)] mb-8">KEY MECHANICS</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {gameplay?.map?.((g, i) => (
                            <div key={i} className="group relative gp-animate-in p-10 bg-white/80 backdrop-blur-xl border border-[var(--gp-border)] rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-[var(--gp-primary)] shadow-[0_10px_30px_rgba(0,0,0,0.03)]" style={{ animationDelay: `${i * 100}ms` }}>
                                <span className="absolute -right-4 -bottom-8 text-[120px] font-black text-[var(--gp-primary)] opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500 gp-hero-title">
                                    0{i + 1}
                                </span>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-1 bg-[var(--gp-primary)] group-hover:w-16 transition-all duration-300" />
                                        <h3 className="gp-hero-title text-2xl tracking-widest text-[var(--theme-text)] group-hover:text-[var(--gp-primaryDark)] transition-colors duration-300">{g.gameplay_title}</h3>
                                    </div>
                                    <p className="gzs-body text-[var(--theme-text)]/80 leading-relaxed font-bold text-base group-hover:text-[var(--theme-text)] transition-colors duration-300">
                                        {g.gameplay_title_desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Video embed */}
                <div className="mb-16">
                    <h3 className="gp-hero-title text-2xl tracking-widest text-[var(--theme-text)] mb-8">GAMEPLAY TRAILER</h3>
                    <div className="relative aspect-video rounded-3xl overflow-hidden border border-[var(--gp-border)] shadow-lg bg-black">
                        <iframe
                            className="absolute inset-0 w-full h-full"
                            src="https://www.youtube.com/embed/e_E9W2vsRbA?autoplay=0&mute=1"
                            title="Gameplay Trailer"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>

                {/* Screenshot gallery */}
                <div>
                    <h3 className="gp-hero-title text-2xl tracking-widest text-[var(--theme-text)] mb-8">SCREENSHOT GALLERY</h3>
                    <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin snap-x">
                        {screenshots.map((url, idx) => (
                            <div key={idx} className="w-[300px] md:w-[400px] aspect-video rounded-2xl overflow-hidden shrink-0 snap-center border border-[var(--gp-border)] hover:border-[var(--gp-primary)] hover:scale-[1.02] transition-all duration-300 shadow-sm">
                                <img src={url} alt={`Screenshot ${idx}`} className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default GameplaySection;
