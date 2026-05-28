import { useState } from 'react';
import { FaTwitter, FaDiscord, FaLink, FaWindows, FaPlaystation, FaXbox, FaMobileAlt } from 'react-icons/fa';

const Meta = ({ label, value }) => {
    return (
        <div className="flex justify-between items-center gap-4 group border-b border-[var(--gp-border)] pb-3 last:border-0 last:pb-0">
            <span className="text-[11px] font-bold text-[var(--gp-text-muted)] tracking-widest uppercase">{label}</span>
            <span className="text-[13px] font-black text-[var(--theme-text)] text-right uppercase group-hover:text-[var(--gp-primaryDark)] transition-colors">{value}</span>
        </div>
    );
};

const StorylineSection = ({ storyline, info }) => {
    const [copied, setCopied] = useState(false);

    // Mock carousel images per game or default
    const getCarouselImages = (title) => {
        const lower = (title || '').toLowerCase();
        if (lower.includes('uncharted')) {
            return [
                "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400", // jungle
                "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?auto=format&fit=crop&q=80&w=400", // ancient
                "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=400", // forest
                "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400", // trees
            ];
        }
        if (lower.includes('detroit')) {
            return [
                "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=400", // dark cyber
                "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400", // code tech
                "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=400", // android
                "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=400", // glowing blue
            ];
        }
        if (lower.includes('spider')) {
            return [
                "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=400", // new york
                "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=400", // skyscraper
                "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=400", // lights
                "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400", // tech network
            ];
        }
        // Default Valorant / general gaming
        return [
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=400",
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400",
        ];
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const renderPlatformIcons = (platformsStr) => {
        if (!platformsStr) return null;
        const lower = platformsStr.toLowerCase();
        const icons = [];
        if (lower.includes('pc') || lower.includes('windows')) {
            icons.push(<FaWindows key="win" className="hover:text-[var(--gp-primary)] transition-colors cursor-help" title="Windows" />);
        }
        if (lower.includes('ps') || lower.includes('playstation')) {
            icons.push(<FaPlaystation key="ps" className="hover:text-[var(--gp-primary)] transition-colors cursor-help" title="PlayStation" />);
        }
        if (lower.includes('xbox')) {
            icons.push(<FaXbox key="xbox" className="hover:text-[var(--gp-primary)] transition-colors cursor-help" title="Xbox" />);
        }
        if (lower.includes('mobile') || lower.includes('ios') || lower.includes('android')) {
            icons.push(<FaMobileAlt key="mobile" className="hover:text-[var(--gp-primary)] transition-colors cursor-help" title="Mobile" />);
        }
        return icons;
    };

    const carouselImgs = getCarouselImages(info?.developer || '');

    return (
        <section className="container-global section-padding grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-20">

            {/* Storyline & Left Carousel */}
            <div className="gp-animate-in flex flex-col justify-between">
                <div>
                    <span className="gp-section-label flex items-center gap-3">
                        <span className="w-8 h-[2px] bg-[var(--gp-primary)]"></span>
                        THE WORLD
                    </span>
                    <h2 className="gp-hero-title text-6xl md:text-7xl mb-8 text-[var(--theme-text)]">
                        STORYLINE
                    </h2>
                    <div className="space-y-6 relative pl-6 border-l-2 border-[var(--gp-border)] mb-12">
                        {/* Primary colored segment indicator */}
                        <div className="absolute top-0 left-[-2px] h-1/3 w-1 bg-[var(--gp-primary)]"></div>

                        {storyline?.paragraphs?.split?.('\n')?.map?.((p, i) => (
                            <p key={i} className="gzs-body text-xl leading-relaxed text-[var(--gp-text-body)]">
                                {p}
                            </p>
                        ))}
                    </div>
                </div>

                {/* Left side Horizontal Scroll Image Carousel (max 8 images) */}
                <div className="mt-4">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--gp-text-muted)] mb-4">MEDIA PREVIEW</p>
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin snap-x">
                        {carouselImgs.map((imgUrl, idx) => (
                            <div key={idx} className="w-64 h-36 rounded-2xl overflow-hidden shrink-0 snap-center border border-[var(--gp-border)] shadow-sm hover:scale-[1.02] hover:border-[var(--gp-primary)] transition-all duration-300">
                                <img src={imgUrl} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Metadata panel */}
            <div className="bg-white/80 backdrop-blur-xl border border-[var(--gp-border)] rounded-[2.5rem] p-10 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] gp-card-hover gp-animate-right relative overflow-hidden transition-all duration-300 flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--gp-primary)]/5 blur-[40px] pointer-events-none rounded-full"></div>

                <div>
                    <div className="pb-4 mb-6 border-b-2 border-[var(--gp-border)] relative z-10">
                        <p className="text-[14px] uppercase tracking-[0.2em] font-black text-[var(--gp-primary)]">Game Details</p>
                    </div>
                    <div className="space-y-5 relative z-10 mb-8">
                        <Meta label="PUBLISHED BY" value={info.publisher} />
                        <Meta label="DEVELOPER" value={info.developer} />
                        <Meta label="PUBLISHER" value={info.publisher} />
                        <Meta label="RELEASE DATE" value={info.release_date || 'JUNE 02, 2020'} />
                        <Meta label="UPDATED DATE" value="MARCH 04, 2026" />
                        
                        {/* Platform Icons Row */}
                        <div className="flex justify-between items-center gap-4 border-b border-[var(--gp-border)] pb-3">
                            <span className="text-[11px] font-bold text-[var(--gp-text-muted)] tracking-widest uppercase">PLATFORMS</span>
                            <div className="flex items-center gap-3 text-lg text-[var(--theme-text)]">
                                {renderPlatformIcons(info.platforms)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Share Buttons */}
                <div className="border-t border-[var(--gp-border)] pt-6 relative z-10">
                    <p className="text-[11px] font-black text-[var(--gp-text-muted)] tracking-widest uppercase mb-3 text-center">Share Game Hub</p>
                    <div className="flex gap-4 justify-center">
                        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[var(--gp-border)] flex items-center justify-center text-[var(--theme-text)] hover:bg-[var(--gp-primary)] hover:text-white hover:border-transparent transition-all shadow-sm">
                            <FaTwitter className="text-lg" />
                        </a>
                        <a href="https://discord.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[var(--gp-border)] flex items-center justify-center text-[var(--theme-text)] hover:bg-[var(--gp-primary)] hover:text-white hover:border-transparent transition-all shadow-sm">
                            <FaDiscord className="text-lg" />
                        </a>
                        <button onClick={handleCopy} className="w-12 h-12 rounded-full border border-[var(--gp-border)] flex items-center justify-center text-[var(--theme-text)] hover:bg-[var(--gp-primary)] hover:text-white hover:border-transparent transition-all shadow-sm relative">
                            <FaLink className="text-lg" />
                            {copied && (
                                <span className="absolute -top-10 bg-black text-white text-[10px] px-2.5 py-1 rounded font-bold uppercase tracking-widest animate-bounce">
                                    Copied!
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StorylineSection;
