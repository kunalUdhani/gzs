import { useState, useEffect } from 'react';
import { FaStar, FaThumbsUp, FaUserCheck, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const ReviewsSection = ({ expert, user }) => {
    const [userReviews, setUserReviews] = useState([]);
    const [sortBy, setSortBy] = useState('helpful');
    const [expandedProfile, setExpandedProfile] = useState(null);

    // Initialize reviews with metadata if missing
    useEffect(() => {
        if (user) {
            const initialized = user.map((r, idx) => ({
                id: r.id || idx,
                username: r.username || 'Gamer',
                comment: r.comment || '',
                rating: r.rating || 8,
                helpful: r.helpful || (idx === 0 ? 42 : idx === 1 ? 12 : 18),
                date: r.date || (idx === 0 ? '2026-05-20' : idx === 1 ? '2026-05-24' : '2026-05-27'),
                badge: r.badge || (idx === 0 ? 'Esports Pro' : idx === 1 ? 'Casual' : 'Gamer'),
                isVerified: r.isVerified || (idx === 0),
                subProfile: r.subProfile || (idx === 0 ? {
                    role: 'Esports Player',
                    team: 'Sentinels Academy',
                    rank: 'Radiant',
                    winRate: '68%',
                    matches: 142
                } : null)
            }));
            setUserReviews(initialized);
        }
    }, [user]);

    // Handle helpful vote click
    const handleHelpful = (id) => {
        setUserReviews(prev => prev.map(r => r.id === id ? { ...r, helpful: r.helpful + 1 } : r));
    };

    // Sort function
    const getSortedReviews = () => {
        const reviewsCopy = [...userReviews];
        if (sortBy === 'helpful') {
            return reviewsCopy.sort((a, b) => b.helpful - a.helpful);
        }
        if (sortBy === 'recent') {
            return reviewsCopy.sort((a, b) => new Date(b.date) - new Date(a.date));
        }
        if (sortBy === 'highest') {
            return reviewsCopy.sort((a, b) => b.rating - a.rating);
        }
        if (sortBy === 'lowest') {
            return reviewsCopy.sort((a, b) => a.rating - b.rating);
        }
        return reviewsCopy;
    };

    const sortedReviews = getSortedReviews();

    return (
        <section className="container-global section-padding relative">
            <div className="absolute top-0 right-[20%] w-[300px] h-[300px] bg-[var(--gp-primary)]/5 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="mb-20 gp-animate-in relative z-10">
                <span className="gp-section-label flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[var(--gp-primary)]"></span>
                    THE FEEDBACK
                </span>
                <h2 className="gp-hero-title text-6xl md:text-7xl mb-16 text-[var(--theme-text)]">
                    REVIEWS
                </h2>

                {/* Expert Reviews */}
                <div className="flex items-center gap-4 mb-10 pl-6 border-l-4 border-[var(--gp-primary)]">
                    <h3 className="gp-hero-title text-3xl tracking-widest text-[var(--theme-text)]">EXPERT CRITICS</h3>
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-[var(--gp-border)] to-transparent"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 items-stretch">
                    {expert?.map((r, i) => {
                        const stars = Math.min(5, Math.max(1, Math.round((r.rating / (r.max_rating || 10)) * 5)));
                        return (
                            <div
                                key={i}
                                className={`rounded-3xl p-10 backdrop-blur-2xl transition-all duration-500 gp-animate-in relative group overflow-hidden flex flex-col justify-between
                                  ${i === 1
                                        ? "bg-[var(--gp-primary)] text-white shadow-[0_15px_40px_var(--gp-primary-alpha)] scale-105 z-10 border border-white/20"
                                        : "bg-white/80 text-[var(--theme-text)] border border-[var(--gp-border)] hover:border-[var(--gp-primary)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:scale-[1.02]"
                                    }`}
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>

                                <div>
                                    <span className={`text-[120px] font-serif absolute top-[-40px] left-4 leading-none select-none gp-hero-title ${i === 1 ? 'text-white/20' : 'text-[var(--gp-primary)]/10'}`}>“</span>
                                    <p className={`gzs-body mt-8 mb-6 text-lg font-bold leading-relaxed italic z-10 relative ${i === 1 ? 'text-white' : 'text-[var(--theme-text)]'}`}>
                                        "{r.quote?.length > 150 ? `${r.quote.slice(0, 147)}...` : r.quote}"
                                    </p>
                                    
                                    {/* Star Visualisation */}
                                    <div className="flex gap-1 mb-8 relative z-10">
                                        {[...Array(5)].map((_, sIdx) => (
                                            <FaStar key={sIdx} className={`text-sm ${sIdx < stars ? (i === 1 ? 'text-white' : 'text-[var(--gp-primary)]') : 'opacity-30'}`} />
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-end relative z-10 border-t border-current pt-6 opacity-80 mt-auto">
                                    <div>
                                        <p className={`font-black uppercase tracking-widest text-base ${i === 1 ? 'text-white drop-shadow-sm' : 'text-[var(--gp-primary)] font-bold'}`}>{r.site}</p>
                                        <a href="https://google.com" target="_blank" rel="noreferrer" className={`text-[11px] font-black tracking-widest mt-1 block hover:underline ${i === 1 ? 'text-white/80' : 'text-[var(--gp-text-muted)]'}`}>
                                            READ FULL REVIEW →
                                        </a>
                                    </div>
                                    <div className={`text-4xl gp-hero-title drop-shadow-sm ${i === 1 ? 'text-white' : 'text-[var(--theme-text)]'}`}>
                                        {r.rating}
                                        <span className={`text-xl ml-1 ${i === 1 ? 'opacity-60 text-white' : 'text-[var(--gp-text-muted)]'}`}>/{r.max_rating || 10}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* User Reviews Heading & Interactive Sorting Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 pl-6 border-l-4 border-[var(--gp-primary)]">
                    <h3 className="gp-hero-title text-3xl tracking-widest text-[var(--theme-text)]">COMMUNITY VOICES</h3>
                    
                    {/* Sort Options */}
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-black uppercase tracking-widest text-[var(--gp-text-muted)]">Sort By:</span>
                        <select 
                            value={sortBy} 
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-white/80 border border-[var(--gp-border)] text-[var(--theme-text)] text-xs font-bold uppercase tracking-wider rounded-md px-3 py-2 outline-none focus:border-[var(--gp-primary)] cursor-pointer"
                        >
                            <option value="helpful">Most Helpful</option>
                            <option value="recent">Most Recent</option>
                            <option value="highest">Highest Rated</option>
                            <option value="lowest">Lowest Rated</option>
                        </select>
                    </div>
                </div>

                {/* User Reviews List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {sortedReviews.map((r, i) => (
                        <div
                            key={r.id}
                            className="rounded-3xl p-8 border border-[var(--gp-border)] bg-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] backdrop-blur-md hover:border-[var(--gp-primary)] transition-all duration-300 relative flex flex-col justify-between"
                        >
                            <div>
                                {/* Rating Star Visualisation & Badges */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, starIdx) => {
                                            const normalizedVal = (parseInt(r.rating) / 10) * 5;
                                            return (
                                                <FaStar key={starIdx} className={`text-xs ${starIdx < Math.round(normalizedVal) ? "text-[var(--gp-primary)]" : "text-gray-200"}`} />
                                            );
                                        })}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {r.isVerified && (
                                            <span className="bg-[#379730]/10 text-[#379730] text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 border border-[#379730]/20">
                                                <FaUserCheck className="text-[10px]" /> Verified Player
                                            </span>
                                        )}
                                        <span className="bg-black/5 text-[var(--theme-text)] text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border border-[var(--gp-border)]">
                                            {r.badge}
                                        </span>
                                    </div>
                                </div>

                                <p className="gzs-body text-base font-bold leading-relaxed text-[var(--theme-text)]/90 mb-6 italic">
                                    "{r.comment?.length > 300 ? `${r.comment.slice(0, 297)}...` : r.comment}"
                                </p>
                            </div>

                            {/* Sub-profile Card Attachment */}
                            {r.isVerified && r.subProfile && (
                                <div className="border border-[var(--gp-border)] rounded-2xl p-4 bg-[var(--gp-bg-page)] mb-6 shadow-inner">
                                    <div className="flex justify-between items-center mb-3">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[var(--gp-primary)]">ESPORTS PROFILE</p>
                                        <button 
                                            onClick={() => setExpandedProfile(expandedProfile === r.id ? null : r.id)}
                                            className="text-[10px] font-bold text-[var(--gp-text-muted)] hover:text-[var(--gp-primary)] flex items-center gap-1"
                                        >
                                            {expandedProfile === r.id ? 'Hide Detail' : 'View Stats'} 
                                            {expandedProfile === r.id ? <FaChevronUp /> : <FaChevronDown />}
                                        </button>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-xs font-black text-[var(--theme-text)]">{r.subProfile.team}</p>
                                            <p className="text-[10px] font-bold text-[var(--gp-text-muted)] uppercase tracking-wider">{r.subProfile.role}</p>
                                        </div>
                                        <span className="bg-[var(--gp-primary)] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded">
                                            {r.subProfile.rank}
                                        </span>
                                    </div>
                                    {expandedProfile === r.id && (
                                        <div className="grid grid-cols-2 gap-4 mt-4 pt-3 border-t border-[var(--gp-border)] text-[10px] font-black uppercase text-[var(--gp-text-muted)]">
                                            <div>Win Rate: <span className="text-[var(--theme-text)] font-black">{r.subProfile.winRate}</span></div>
                                            <div>Matches: <span className="text-[var(--theme-text)] font-black">{r.subProfile.matches}</span></div>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="flex justify-between items-center border-t border-[var(--gp-border)] pt-4 mt-auto">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[var(--gp-primary)] flex items-center justify-center font-black text-white text-base gp-hero-title shadow-sm">
                                        {r.username[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-black text-xs uppercase text-[var(--theme-text)] tracking-wider">{r.username}</p>
                                        <p className="text-[9px] font-bold text-[var(--gp-text-muted)]">{r.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => handleHelpful(r.id)} 
                                        className="flex items-center gap-1.5 text-xs font-black text-[var(--gp-text-muted)] hover:text-[var(--gp-primary)] transition-colors border border-[var(--gp-border)] px-3 py-1.5 rounded-full hover:bg-white shadow-sm"
                                    >
                                        <FaThumbsUp className="text-[10px]" /> {r.helpful}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes shimmer {
                    100% { transform: translateX(200%); }
                }
            `}</style>
        </section>
    );
};

export default ReviewsSection;
