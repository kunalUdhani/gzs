import { FiMonitor } from 'react-icons/fi';
import { FaXbox, FaPlaystation, FaSteam, FaWindows, FaAward, FaTrophy } from 'react-icons/fa';

const GetGameSection = ({ getGame, awards, title }) => {
    // Dynamic updates / DLCs per game
    const getDlcsAndUpdates = (gameTitle) => {
        const lower = (gameTitle || '').toLowerCase();
        if (lower.includes('uncharted')) {
            return [
                { title: "Lost Legacy Expansion", type: "DLC", date: "Aug 22, 2017", desc: "Play as Chloe Frazer in a standalone adventure to find the Golden Tusk.", price: "$39.99", link: "https://store.playstation.com" },
                { title: "Survival Mode Update", type: "Update", date: "Dec 14, 2016", desc: "Cooperative multiplayer mode where you and friends face waves of enemies.", price: "Free", link: "https://store.playstation.com" },
            ];
        }
        if (lower.includes('detroit')) {
            return [
                { title: "Tokyo Stories Manga", type: "Special Edition", date: "Dec 12, 2022", desc: "Official manga adaptation following android story branches in Tokyo.", price: "$9.99", link: "https://store.steampowered.com" },
                { title: "PC Enhanced Update", type: "Update", date: "Jun 18, 2020", desc: "4K 60FPS support, enhanced graphics settings, and keyboard customization.", price: "Free", link: "https://store.steampowered.com" },
            ];
        }
        // Default Valorant DLCs/Updates
        return [
            { title: "Episode 8: Defiance", type: "Season", date: "Jan 10, 2026", desc: "Unlock new agent Clove, experience the Sunset map, and grind the new battlepass.", price: "Free", link: "https://playvalorant.com" },
            { title: "Champions 2026 Bundle", type: "DLC", date: "Aug 02, 2026", desc: "Exclusive weapon skins, player cards, and titles celebrating VCT Champions.", price: "$59.99", link: "https://playvalorant.com" },
            { title: "Vandal Sovereign Skin Pack", type: "DLC", date: "Mar 18, 2026", desc: "Sovereign return bundle with gorgeous light effects and finishing animations.", price: "$35.00", link: "https://playvalorant.com" },
        ];
    };

    const dlcList = getDlcsAndUpdates(title);

    // Dynamic awards list fallback if not passed
    const awardsList = awards || [
        { name: "Best Multiplayer Game", year: "2021", org: "The Game Awards" },
        { name: "Outstanding Esports Title", year: "2022", org: "Golden Joystick Awards" },
        { name: "Best Ongoing Game Nominee", year: "2023", org: "BAFTA Games Awards" }
    ];

    return (
        <section className="container-global section-padding relative">
            <div className="absolute top-0 left-[20%] w-[300px] h-[300px] bg-[var(--gp-primary)]/5 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="space-y-16 relative z-10">
                {/* Main Get Game & Store Links Bar */}
                <div className="bg-white/90 backdrop-blur-xl border border-[var(--gp-border)] rounded-[2.5rem] py-10 px-12 flex flex-col md:flex-row items-center justify-between text-[var(--theme-text)] shadow-[0_20px_40px_rgba(0,0,0,0.08)] relative overflow-hidden gp-animate-in hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-shadow duration-500 group">

                    <div className="absolute top-0 right-0 w-[60%] h-[200%] bg-gradient-to-l from-[var(--gp-primary)]/10 to-transparent skew-x-[-35deg] translate-x-20 origin-top-right group-hover:scale-110 transition-transform duration-700 opacity-80" />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 mix-blend-overlay"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-[var(--gp-primary)]"></div>

                    <h2 className="gp-hero-title text-5xl mb-8 md:mb-0 relative z-10 tracking-[0.15em] drop-shadow-sm text-[var(--theme-text)]">
                        GET GAME
                    </h2>

                    <div className="flex flex-col sm:flex-row items-center gap-12 relative z-10 w-full md:w-auto">
                        <div className="flex gap-8 text-3xl text-[var(--theme-text)]/40">
                            <a href={getGame?.affiliate_links || "https://store.steampowered.com"} target="_blank" rel="noreferrer">
                                <FaSteam className="hover:text-[var(--gp-primary)] transition-all cursor-pointer hover:scale-125" title="Steam Store" />
                            </a>
                            <a href={getGame?.affiliate_links || "https://store.playstation.com"} target="_blank" rel="noreferrer">
                                <FaPlaystation className="hover:text-[var(--gp-primary)] transition-all cursor-pointer hover:scale-125" title="PlayStation Store" />
                            </a>
                            <a href={getGame?.affiliate_links || "https://store.xbox.com"} target="_blank" rel="noreferrer">
                                <FaXbox className="hover:text-[var(--gp-primary)] transition-all cursor-pointer hover:scale-125" title="Xbox Store" />
                            </a>
                            <a href={getGame?.affiliate_links || "https://epicgames.com"} target="_blank" rel="noreferrer">
                                <FaWindows className="hover:text-[var(--gp-primary)] transition-all cursor-pointer hover:scale-125" title="Epic Games Store" />
                            </a>
                        </div>
                        <a href={getGame?.affiliate_links || "#"} target="_blank" rel="noreferrer" className="relative w-full sm:w-auto px-12 py-5 bg-[var(--gp-primary)] text-white text-sm font-black uppercase tracking-[0.3em] rounded-full transition-all hover:scale-[1.05] hover:shadow-[0_10px_20px_var(--gp-primary-alpha)] flex items-center justify-center gap-3 group/btn border-2 border-transparent text-center">
                            PLAY FREE NOW
                            <span className="w-2 h-2 bg-white/80 rounded-full animate-ping"></span>
                        </a>
                    </div>
                </div>

                {/* DLC & Updates grid + Awards & Achievements */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_450px] gap-10">
                    
                    {/* DLC & Updates List */}
                    <div className="bg-white/80 backdrop-blur-xl border border-[var(--gp-border)] p-10 rounded-[2.5rem] shadow-sm">
                        <h3 className="gp-hero-title text-2xl tracking-widest text-[var(--theme-text)] mb-8 pb-4 border-b border-[var(--gp-border)]">
                            DLCs & UPDATES
                        </h3>
                        <div className="space-y-6">
                            {dlcList.map((dlc, idx) => (
                                <div key={idx} className="p-6 bg-white/50 border border-[var(--gp-border)] rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:border-[var(--gp-primary)] hover:shadow-md transition-all duration-300">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3">
                                            <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${dlc.type === 'Update' || dlc.type === 'Season' ? 'bg-[var(--gp-primary)]/10 text-[var(--gp-primaryDark)] border border-[var(--gp-primary)]/20' : 'bg-black/5 text-black/70 border border-black/10'}`}>
                                                {dlc.type}
                                            </span>
                                            <span className="text-xs font-bold text-[var(--gp-text-muted)]">{dlc.date}</span>
                                        </div>
                                        <h4 className="font-black uppercase tracking-wide text-base text-[var(--theme-text)]">{dlc.title}</h4>
                                        <p className="gzs-body text-xs text-[var(--gp-text-body)] font-medium leading-relaxed max-w-[450px]">{dlc.desc}</p>
                                    </div>
                                    <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-2 w-full sm:w-auto justify-between border-t sm:border-0 pt-4 sm:pt-0 border-[var(--gp-border)]">
                                        <span className="text-base font-black text-[var(--theme-text)]">{dlc.price}</span>
                                        <a href={dlc.link} target="_blank" rel="noreferrer" className="bg-[var(--gp-primary)]/10 hover:bg-[var(--gp-primary)] text-[var(--gp-primaryDark)] hover:text-white px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-colors">
                                            Buy / Get
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Awards & Achievements completion */}
                    <div className="bg-white/80 backdrop-blur-xl border border-[var(--gp-border)] p-10 rounded-[2.5rem] shadow-sm flex flex-col justify-between">
                        <div>
                            <h3 className="gp-hero-title text-2xl tracking-widest text-[var(--theme-text)] mb-8 pb-4 border-b border-[var(--gp-border)] flex items-center gap-3">
                                <FaAward className="text-[var(--gp-primary)] text-xl" /> AWARDS
                            </h3>
                            <div className="space-y-4 mb-10">
                                {awardsList.map((a, i) => (
                                    <div key={i} className="flex gap-4 items-start p-3 bg-black/5 rounded-xl border border-transparent hover:border-[var(--gp-border)] transition-all">
                                        <div className="w-8 h-8 rounded-full bg-[var(--gp-primary)]/10 text-[var(--gp-primary)] flex items-center justify-center font-bold text-xs mt-1 shrink-0">
                                            🏆
                                        </div>
                                        <div>
                                            <p className="font-black text-sm uppercase text-[var(--theme-text)]">{a.name || a.aa_pt}</p>
                                            <p className="text-[10px] font-bold text-[var(--gp-text-muted)] uppercase tracking-wider">{a.org ? `${a.org} · ${a.year}` : 'GzoneSphere Award'}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Achievements Widget */}
                        <div className="border-t border-[var(--gp-border)] pt-8">
                            <h4 className="gp-hero-title text-xl tracking-widest text-[var(--theme-text)] mb-6 flex items-center gap-3">
                                <FaTrophy className="text-[var(--gp-primary)] text-lg animate-pulse" /> GAME TROPHIES
                            </h4>
                            <div className="space-y-3 bg-[var(--gp-primary)]/5 p-5 rounded-2xl border border-[var(--gp-primary)]/10">
                                <div className="flex justify-between items-center text-xs font-black uppercase text-[var(--theme-text)]">
                                    <span>Trophy Room Completion</span>
                                    <span className="text-[var(--gp-primary)]">84%</span>
                                </div>
                                <div className="w-full bg-[var(--gp-border)] h-2 rounded-full overflow-hidden shadow-inner">
                                    <div className="bg-[var(--gp-primary)] h-full rounded-full transition-all duration-1000" style={{ width: '84%' }} />
                                </div>
                                <p className="text-[10px] font-bold text-[var(--gp-text-muted)] uppercase tracking-widest text-center mt-2">
                                    14 OF 22 ACHIEVEMENTS UNLOCKED BY PLAYERS
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default GetGameSection;
