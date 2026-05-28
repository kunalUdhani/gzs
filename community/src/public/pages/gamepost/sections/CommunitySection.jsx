import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGamepad, FaUsers, FaComments, FaFileAlt, FaTrophy, FaCalendarAlt, FaDollarSign, FaUserCircle } from 'react-icons/fa';

const REVIEW_ROLES = ["GAMER", "CRITIC", "CASUAL"];

const CommunitySection = ({ onAddReview, gameTitle }) => {
    const navigate = useNavigate();
    const [rating, setRating] = useState(8);
    const [role, setRole] = useState("GAMER");
    const [comment, setComment] = useState("");
    const [messages, setMessages] = useState([
        { id: 1, user: "Ace_Hunter", msg: "Anyone up for some ranked games tonight? Need a solid initiator.", time: "2m ago" },
        { id: 2, user: "Sovereign_V", msg: "The new weapon skins look absolute fire. Instant cop.", time: "5m ago" },
        { id: 3, user: "TacticalPro", msg: "Lineups for A-site Sunset are insane. Check out my latest clip.", time: "12m ago" },
        { id: 4, user: "NeonRunner", msg: "Patch notes just dropped. Movement speed buff is huge.", time: "18m ago" },
        { id: 5, user: "GZS_Mod", msg: "Welcome to the game hub chat! Keep it friendly and clean.", time: "30m ago" },
    ]);
    const [newMsg, setNewMsg] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(true); // Toggle to simulate login state

    // Chat submit
    const handleSendChat = () => {
        if (!newMsg.trim()) return;
        const msgObj = {
            id: Date.now(),
            user: isLoggedIn ? "GZS_Player" : "Guest",
            msg: newMsg,
            time: "Just now"
        };
        setMessages(prev => [msgObj, ...prev.slice(0, 4)]);
        setNewMsg("");
    };

    // Review submit
    const handleSubmitReview = () => {
        if (!comment.trim()) return;
        const reviewObj = {
            id: Date.now(),
            username: "GZS_Player",
            comment: comment,
            rating: rating,
            helpful: 0,
            date: new Date().toISOString().split('T')[0],
            badge: role,
            isVerified: true,
            subProfile: null
        };
        if (onAddReview) {
            onAddReview(reviewObj);
        }
        setComment("");
        // Scroll to reviews section smoothly
        const reviewsSec = document.getElementById("reviews-section");
        if (reviewsSec) {
            reviewsSec.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="container-global section-padding" id="community-hub-section">

            {/* Section Title */}
            <div className="mb-16 gp-animate-in">
                <span className="gp-section-label flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-[var(--gp-primary)]"></span>
                    THE HUB
                </span>
                <h2 className="gp-hero-title text-6xl md:text-7xl text-[var(--theme-text)]">
                    COMMUNITY HUB
                </h2>
            </div>

            {/* 3-Column Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* ================= COLUMN 1: LIVE CHAT ================= */}
                <div className="bg-white/90 backdrop-blur-xl border border-[var(--gp-border)] rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[480px] gp-card-hover gp-animate-in shadow-sm hover:shadow-lg hover:border-[var(--gp-primary)] transition-all duration-500 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-[var(--gp-primary)]"></div>

                    <div>
                        <div className="flex items-center justify-between mb-6 border-b border-[var(--gp-border)] pb-4">
                            <div>
                                <h3 className="gp-hero-title text-2xl tracking-widest text-[var(--theme-text)]">LIVE CHAT</h3>
                                <p className="text-[10px] font-black text-[var(--gp-primary)] uppercase tracking-widest flex items-center gap-2 mt-1">
                                    <span className="w-2 h-2 rounded-full bg-[var(--gp-primary)] animate-ping"></span>
                                    1,482 Players Active
                                </p>
                            </div>
                            <button 
                                onClick={() => navigate('/community')}
                                className="px-4 py-2 border border-[var(--gp-border)] hover:border-[var(--gp-primary)] text-xs font-black uppercase tracking-wider rounded-xl transition-all"
                            >
                                Join Discussion
                            </button>
                        </div>

                        {/* Messages List */}
                        <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2 scrollbar-thin">
                            {messages.map((m) => (
                                <div key={m.id} className="p-3 bg-black/5 rounded-xl border border-transparent hover:border-[var(--gp-border)] transition-all">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-[var(--gp-primary)]">@{m.user}</span>
                                        <span className="text-[9px] font-bold text-[var(--gp-text-muted)]">{m.time}</span>
                                    </div>
                                    <p className="gzs-body text-xs font-bold text-[var(--theme-text)]/90 leading-relaxed">{m.msg}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Input Field */}
                    <div className="mt-6 flex gap-2">
                        <input
                            type="text"
                            value={newMsg}
                            onChange={(e) => setNewMsg(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                            placeholder="Type a message..."
                            className="flex-1 bg-black/5 border border-[var(--gp-border)] focus:border-[var(--gp-primary)] outline-none rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--theme-text)]"
                        />
                        <button 
                            onClick={handleSendChat}
                            className="bg-[var(--gp-primary)] hover:bg-[var(--gp-primaryDark)] text-white px-6 rounded-xl text-xs font-black uppercase tracking-wider transition-colors shadow-sm"
                        >
                            Send
                        </button>
                    </div>
                </div>

                {/* ================= COLUMN 2: SHARE YOUR REVIEWS ================= */}
                <div className="bg-[var(--gp-primary)] border border-white/20 rounded-[2.5rem] p-8 min-h-[480px] flex flex-col justify-between gp-card-hover gp-animate-in shadow-[0_15px_40px_var(--gp-primary-alpha)] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden text-white">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[30px] -translate-y-1/2 translate-x-1/2"></div>

                    <div>
                        <h3 className="gp-hero-title text-2xl tracking-widest mb-6 border-b border-white/20 pb-4 text-white">
                            POST YOUR REVIEW
                        </h3>

                        {/* Account indicator / Login switch */}
                        <div className="flex items-center justify-between gap-4 mb-6 bg-black/20 p-3 rounded-xl border border-white/10">
                            <div className="flex items-center gap-2">
                                <FaUserCircle className="text-xl" />
                                <span className="text-[11px] font-black uppercase tracking-widest text-white">
                                    {isLoggedIn ? "@GZS_Player" : "Guest Mode"}
                                </span>
                            </div>
                            <button 
                                onClick={() => setIsLoggedIn(!isLoggedIn)} 
                                className="text-[9px] font-black uppercase tracking-widest text-white/70 hover:text-white underline"
                            >
                                {isLoggedIn ? "Switch Account" : "Log In"}
                            </button>
                        </div>

                        {/* Role selection */}
                        <div className="space-y-4 mb-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/80">Select Reviewer Role</label>
                                <select 
                                    value={role} 
                                    onChange={(e) => setRole(e.target.value)}
                                    className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest text-white outline-none cursor-pointer hover:bg-white/20 transition-all"
                                >
                                    {REVIEW_ROLES.map((r) => (
                                        <option key={r} value={r} className="text-black font-bold">{r}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Score Slider */}
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/80">
                                    <span>Score Rating</span>
                                    <span className="text-lg font-black text-white">{rating} / 10</span>
                                </div>
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={rating}
                                    onChange={(e) => setRating(Number(e.target.value))}
                                    className="w-full accent-white cursor-pointer bg-white/20 h-1 rounded"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Review text input */}
                    <div className="space-y-4">
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Share your thoughts about the game..."
                            rows="2"
                            className="w-full bg-white/10 border border-white/20 focus:border-white focus:bg-white/20 outline-none rounded-2xl px-5 py-4 text-xs font-bold uppercase tracking-wider text-white placeholder:text-white/60 resize-none"
                        />
                        <button 
                            onClick={handleSubmitReview}
                            className="w-full bg-white hover:bg-gray-100 text-[var(--gp-primary)] text-xs font-black uppercase tracking-widest py-4 rounded-xl shadow-lg transition-all"
                        >
                            Post Review
                        </button>
                    </div>
                </div>

                {/* ================= COLUMN 3: TOURNAMENT & STATS ================= */}
                <div className="space-y-8 flex flex-col justify-between min-h-[480px]">

                    {/* Active Tournament Widget */}
                    <div className="bg-white/90 backdrop-blur-xl border border-[var(--gp-border)] rounded-[2.5rem] p-8 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--gp-primary)]/5 rounded-full blur-2xl"></div>

                        <div className="flex items-center gap-3 border-b border-[var(--gp-border)] pb-4 mb-6">
                            <FaTrophy className="text-[var(--gp-primary)] text-xl" />
                            <h3 className="gp-hero-title text-xl tracking-widest text-[var(--theme-text)]">ACTIVE TOURNAMENT</h3>
                        </div>

                        <div className="space-y-4 mb-6">
                            <h4 className="font-black uppercase tracking-wide text-base text-[var(--theme-text)]">
                                {gameTitle ? `${gameTitle} Rising Cup` : "VALORANT Rising Stars"}
                            </h4>
                            <div className="space-y-2 text-xs font-bold text-[var(--gp-text-muted)] uppercase tracking-wider">
                                <div className="flex items-center gap-2">
                                    <FaCalendarAlt className="text-[var(--gp-primary)]" />
                                    <span>June 10 - June 15, 2026</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaDollarSign className="text-[var(--gp-primary)]" />
                                    <span>$5,000 Prize Pool</span>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={() => navigate('/esports')}
                            className="w-full bg-[var(--gp-primary)] hover:bg-[var(--gp-primaryDark)] text-white text-xs font-black uppercase tracking-widest py-4 rounded-xl transition-all shadow-md group-hover:scale-[1.02]"
                        >
                            Register Now
                        </button>
                    </div>

                    {/* Stats Bar Widget */}
                    <div className="bg-white/90 backdrop-blur-xl border border-[var(--gp-border)] rounded-[2.5rem] p-8 shadow-sm hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-3 border-b border-[var(--gp-border)] pb-4 mb-6">
                            <FaUsers className="text-[var(--gp-primary)] text-xl" />
                            <h3 className="gp-hero-title text-xl tracking-widest text-[var(--theme-text)]">COMMUNITY STATS</h3>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-3 bg-black/5 rounded-2xl">
                                <FaUsers className="text-[var(--gp-primary)] text-lg mx-auto mb-2" />
                                <p className="text-sm font-black text-[var(--theme-text)]">12.4K</p>
                                <p className="text-[9px] font-bold text-[var(--gp-text-muted)] uppercase tracking-wider">Members</p>
                            </div>
                            <div className="p-3 bg-black/5 rounded-2xl">
                                <FaComments className="text-[var(--gp-primary)] text-lg mx-auto mb-2" />
                                <p className="text-sm font-black text-[var(--theme-text)]">84</p>
                                <p className="text-[9px] font-bold text-[var(--gp-text-muted)] uppercase tracking-wider">Rooms</p>
                            </div>
                            <div className="p-3 bg-black/5 rounded-2xl">
                                <FaFileAlt className="text-[var(--gp-primary)] text-lg mx-auto mb-2" />
                                <p className="text-sm font-black text-[var(--theme-text)]">341</p>
                                <p className="text-[9px] font-bold text-[var(--gp-text-muted)] uppercase tracking-wider">Posts</p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default CommunitySection;
