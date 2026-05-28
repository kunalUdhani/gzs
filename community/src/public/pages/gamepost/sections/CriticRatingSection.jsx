import { useNavigate } from 'react-router-dom';
import { FaPenNib } from 'react-icons/fa';

const CriticRatingSection = ({ score = 88, gameTitle = "Valorant", gameSlug = "valorant" }) => {
    const navigate = useNavigate();

    // SVG path math for circle progress
    const radius = 60;
    const strokeWidth = 12;
    const normalizedRadius = radius - strokeWidth * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    const handleWriteBlog = () => {
        const titlePrefill = encodeURIComponent(`Mastering ${gameTitle}: My Ultimate Guide & Review`);
        const tagsPrefill = encodeURIComponent(`${gameSlug},gaming,review`);
        navigate(`/blogs?write=true&title=${titlePrefill}&tags=${tagsPrefill}`);
    };

    return (
        <section className="container-global section-padding relative">
            <div className="bg-white/90 backdrop-blur-3xl border border-[var(--gp-border)] rounded-[3rem] px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-12 shadow-[0_15px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-500 relative overflow-hidden gp-animate-in group">
                
                {/* Diagonal slice effect */}
                <div className="absolute top-0 left-0 w-[150%] h-full bg-gradient-to-r from-[var(--gp-primary)]/5 to-transparent skew-x-[-35deg] translate-x-[-20%] pointer-events-none" />

                {/* Left side: Score visualisation */}
                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
                    
                    {/* Ring SVG Progress */}
                    <div className="relative flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500">
                        <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg]">
                            {/* Background Track */}
                            <circle
                                stroke="var(--gp-border)"
                                fill="transparent"
                                strokeWidth={strokeWidth}
                                r={normalizedRadius}
                                cx={radius}
                                cy={radius}
                            />
                            {/* Foreground Progress */}
                            <circle
                                stroke="var(--gp-primary)"
                                fill="transparent"
                                strokeWidth={strokeWidth}
                                strokeDasharray={circumference + ' ' + circumference}
                                style={{ strokeDashoffset }}
                                strokeLinecap="round"
                                r={normalizedRadius}
                                cx={radius}
                                cy={radius}
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        {/* Score Text */}
                        <div className="absolute flex flex-col items-center">
                            <span className="text-3xl font-black gp-hero-title text-[var(--theme-text)]">{score}</span>
                            <span className="text-[10px] font-bold text-[var(--gp-text-muted)] uppercase tracking-wider">GZS SCORE</span>
                        </div>
                    </div>

                    <div className="pl-0 sm:pl-6 border-t sm:border-t-0 sm:border-l border-[var(--gp-border)] pt-6 sm:pt-0">
                        <h2 className="gp-hero-title text-4xl lg:text-5xl text-[var(--theme-text)] mb-3 tracking-widest uppercase">
                            CRITIC RATING
                        </h2>
                        <p className="gzs-body text-xs font-bold text-[var(--gp-text-muted)] uppercase tracking-widest max-w-[400px] leading-relaxed">
                            Calculated dynamically from verified publication reviews. Certified critics can submit articles to contribute to the official GZS Score.
                        </p>
                    </div>
                </div>

                {/* Right side: Write Blog CTA */}
                <div className="relative z-10 w-full md:w-auto text-center shrink-0">
                    <button 
                        onClick={handleWriteBlog}
                        className="relative bg-[var(--gp-primary)] hover:bg-[var(--gp-primaryDark)] text-white text-xs font-black uppercase tracking-[0.25em] px-10 py-5 rounded-2xl transition-all shadow-[0_10px_20px_var(--gp-primary-alpha)] hover:shadow-[0_15px_30px_var(--gp-primary-alpha)] w-full md:w-auto hover:scale-105 flex items-center justify-center gap-3"
                    >
                        <FaPenNib className="text-sm" />
                        Write a Blog Post about this Game
                    </button>
                </div>

            </div>
        </section>
    );
};

export default CriticRatingSection;
