import { FaRunning, FaCrosshairs, FaMagic, FaSlidersH, FaGamepad } from 'react-icons/fa';

export default function QuickControlSection({ controls, modes }) {
    // Default categories if controls are missing or not 4
    const defaultControls = [
        { qco_title: "MOVEMENT", qco_title_desc: "Move around using WASD. Press Shift to walk silently and Control to crouch.", icon: <FaRunning className="text-xl" /> },
        { qco_title: "COMBAT", qco_title_desc: "Use Left Click to shoot, Right Click to aim down sights, and R to reload your weapon.", icon: <FaCrosshairs className="text-xl" /> },
        { qco_title: "ABILITIES", qco_title_desc: "Cast your character-specific tactical and ultimate abilities using Q, E, C, and X.", icon: <FaMagic className="text-xl" /> },
        { qco_title: "INTERFACE", qco_title_desc: "Open map with M, view scoreboard with Tab, and access options menu using Esc.", icon: <FaSlidersH className="text-xl" /> },
    ];

    const categoryCards = (controls && controls.length >= 4)
        ? controls.map((c, i) => ({
            qco_title: c.qco_title,
            qco_title_desc: c.qco_title_desc,
            icon: i === 0 ? <FaRunning className="text-xl" /> : i === 1 ? <FaCrosshairs className="text-xl" /> : i === 2 ? <FaMagic className="text-xl" /> : <FaSlidersH className="text-xl" />
          }))
        : defaultControls;

    return (
        <section className="container-global section-padding relative">

            {/* Background elements */}
            <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[var(--gp-primary)]/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2"></div>

            <div className="text-center mb-16 gp-animate-in relative z-10">
                <span className="gp-section-label flex items-center justify-center gap-3">
                    <span className="w-8 h-[2px] bg-[var(--gp-primary)]"></span>
                    THE BASICS
                    <span className="w-8 h-[2px] bg-[var(--gp-primary)]"></span>
                </span>
                <h2 className="gp-hero-title text-6xl md:text-7xl text-[var(--theme-text)] mb-6">
                    QUICK CONTROLS
                </h2>
                <p className="gzs-body text-lg text-[var(--gp-text-body)] max-w-2xl mx-auto leading-relaxed">
                    Master the key inputs and mechanics to dominate your matches. Adapt your configuration in the settings panel to match your playstyle.
                </p>
            </div>

            {/* 2x2 Grid of Control Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-20">
                {categoryCards.map((c, i) => (
                    <div
                        key={i}
                        className="bg-white/80 backdrop-blur-xl border border-[var(--gp-border)] rounded-2xl p-8 flex gap-8 items-center gp-card-hover gp-animate-in group hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:border-[var(--gp-primary)] transition-all duration-500 overflow-hidden relative"
                        style={{ animationDelay: `${i * 100}ms` }}
                    >
                        {/* Shimmer effect */}
                        <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-[var(--gp-primary)]/10 to-transparent skew-x-[-20deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>

                        {/* Diamond Icon Container */}
                        <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center relative group-hover:scale-110 transition-transform duration-300">
                            <div className="absolute inset-0 border-2 border-[var(--gp-primary)] opacity-20 rotate-45 rounded-sm group-hover:opacity-100 transition-all duration-300 shadow-sm" />
                            <div className="absolute inset-2 border border-[var(--gp-primary)] rotate-45 rounded-sm group-hover:rotate-[135deg] transition-all duration-700" />
                            <div className="relative z-10 text-[var(--gp-primary)]">
                                {c.icon}
                            </div>
                        </div>

                        <div className="relative z-10">
                            <h3 className="gp-hero-title text-2xl mb-2 tracking-widest text-[var(--theme-text)] group-hover:text-[var(--gp-primaryDark)] transition-colors duration-300">
                                {c.qco_title}
                            </h3>
                            <p className="gzs-body text-[var(--theme-text)]/80 font-bold text-base group-hover:text-[var(--theme-text)] transition-colors">
                                {c.qco_title_desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Game Modes Row (Below Grid) */}
            {modes && modes.length > 0 && (
                <div className="relative z-10">
                    <h3 className="gp-hero-title text-3xl tracking-widest text-[var(--theme-text)] mb-10 pl-6 border-l-4 border-[var(--gp-primary)] uppercase">
                        Available Game Modes
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {modes.map((m, idx) => (
                            <div key={idx} className="bg-white/80 backdrop-blur-md border border-[var(--gp-border)] rounded-2xl p-6 hover:border-[var(--gp-primary)] hover:shadow-lg transition-all duration-300 group">
                                <div className="w-12 h-12 rounded-xl bg-[var(--gp-primary)]/10 text-[var(--gp-primary)] flex items-center justify-center mb-4 group-hover:bg-[var(--gp-primary)] group-hover:text-white transition-all duration-300">
                                    <FaGamepad className="text-xl" />
                                </div>
                                <h4 className="gp-hero-title text-lg mb-2 text-[var(--theme-text)] uppercase group-hover:text-[var(--gp-primaryDark)] transition-colors">
                                    {m.mode_title}
                                </h4>
                                <p className="gzs-body text-xs font-bold text-[var(--theme-text)]/70 leading-relaxed max-w-[250px]">
                                    {m.mode_desc ? (m.mode_desc.length > 100 ? `${m.mode_desc.slice(0, 97)}...` : m.mode_desc) : "Engage in competitive match rounds and secure team victory."}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
