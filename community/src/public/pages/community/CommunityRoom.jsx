import { useParams, Link } from 'react-router-dom';
import { useCommunityPermissions } from '@context/CommunityPermissionsContext';
import { FiArrowLeft, FiUsers, FiStar, FiMessageCircle, FiLock } from 'react-icons/fi';

// ── HOISTED STATIC DATA (Zero-Allocation Pattern) ──────────────────

const UI_TOKENS = {
    expertBadge: 'bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/20',
    masterBadge: 'bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/20',
    systemAlert: 'bg-purple-50 text-[#7C3AED] border-purple-100',
    secondaryBtn: 'bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] border-[var(--theme-border)]',
    inputBg: 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] text-[var(--theme-text)]',
};

const ROOM_INFO = {
    title: 'Gameplay Systems Breakdown',
    host: 'Master Dev',
    description: 'Discussion dedicated to logic, mechanics, and backend systems of game development. Strictly no general rendering talk here.',
    participants: 124,
};

const MOCK_MESSAGES = [
    {
        id: 'msg-1',
        author: 'Master Dev',
        initials: 'MD',
        role: 'Master',
        isHost: true,
        time: 'Today at 1:00 PM',
        content: `I wanted to open a discussion about managing collision networks dynamically. We've seen a massive performance hit when instantiating over 1,000 projectiles concurrently using legacy physics components. \n\nIs anyone currently leveraging Chaos Physics in production for this scale?`,
        avatarColor: 'bg-[#7C3AED] border-[#6D28D9]',
    },
    {
        id: 'msg-2',
        author: 'Alex_Senior',
        initials: 'A',
        role: 'Expert',
        isHost: false,
        time: 'Today at 1:15 PM',
        content: `Yes, we dropped legacy last month. The key is configuring the solver iterations per tick. If you leave them at default for 1k+ instances, you'll still hit a CPU bottleneck. We cap position iterations to 4 and velocity to 1.`,
        avatarColor: 'bg-blue-100 border-blue-200 text-blue-600',
        insightCount: 12,
    }
];

const PARTICIPANTS = [
    { name: 'Master Dev', role: 'Master', color: 'bg-[#7C3AED] border-[#6D28D9]', type: 'host' },
    { name: 'Alex_Senior', role: 'Expert', color: 'bg-blue-100 border-blue-200', type: 'expert' },
    { name: 'Junior_Code', role: 'Beginner', color: 'bg-neutral-200 border-neutral-300', type: 'beginner', opacity: 'opacity-60' },
];

/**
 * CommunityRoom Component
 * ───────────────────────
 * Optimized for Zero-Allocation and Premium UI Theme.
 */
const CommunityRoom = () => {
    const { branchId, roomId } = useParams();
    const { persona, can } = useCommunityPermissions();

    const meetsRoomLevel = ['Expert', 'Master', 'Grandmaster'].includes(persona.level);
    const canChatInThisRoom = can('chat') && meetsRoomLevel;

    return (
        <div className="flex flex-col h-full bg-[var(--theme-bg)] font-body">
            {/* ── Room Header ── */}
            <header className="sticky top-0 z-40 bg-[var(--theme-card)]/95 backdrop-blur-md border-b border-[var(--theme-border)] px-6 py-4 flex items-center justify-between shadow-sm shrink-0">
                <div className="flex items-center gap-4">
                    <Link 
                        to={`/community/${branchId}`} 
                        className="w-9 h-9 flex items-center justify-center bg-[var(--theme-bg-alt)] hover:bg-[var(--theme-border)] text-[var(--theme-text-muted)] rounded-xl transition-all border border-[var(--theme-border)]"
                    >
                        <FiArrowLeft size={18} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className={`text-[9px] px-2 py-0.5 rounded font-black tracking-widest uppercase border ${UI_TOKENS.expertBadge}`}>Expert+ Gated</span>
                            <h1 className="text-xl font-black text-[var(--theme-text)] tracking-tight">{ROOM_INFO.title}</h1>
                        </div>
                        <p className="text-[var(--theme-text-muted)] text-[11px] font-semibold tracking-wide mt-1 flex items-center gap-2 uppercase">
                            <span>Host: <span className="text-[var(--theme-primary)]">{ROOM_INFO.host}</span></span>
                            <span className="opacity-30">•</span>
                            <span className="flex items-center gap-1.5"><FiUsers className="w-3.5 h-3.5" /> {ROOM_INFO.participants} Participants</span>
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className={`hidden md:flex px-4 py-2 rounded-lg text-[10px] font-black tracking-widest transition-all shadow-sm items-center gap-2 border ${UI_TOKENS.secondaryBtn}`}>
                        <FiStar className="w-4 h-4" /> WATCH TOPIC
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden max-w-7xl mx-auto w-full">
                {/* ── Main Chat Area ── */}
                <main className="flex-1 bg-[var(--theme-card)] flex flex-col border-x border-[var(--theme-border)] shadow-sm">
                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                        <div className="text-center">
                            <span className={`text-[10px] font-black px-4 py-1.5 rounded-full border uppercase tracking-widest shadow-sm ${UI_TOKENS.systemAlert}`}>
                                Expert-level room • Metadata Integrity enforced
                            </span>
                        </div>

                        {MOCK_MESSAGES.map((msg) => (
                            <div key={msg.id} className="flex gap-5 group">
                                <div className={`w-11 h-11 rounded-2xl ${msg.avatarColor} flex items-center justify-center text-white font-black shrink-0 shadow-md text-sm`}>
                                    {msg.initials}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-baseline gap-3 mb-1.5">
                                        <h4 className="font-black text-[var(--theme-text)] text-sm flex items-center gap-1 uppercase tracking-tight">
                                            {msg.author} 
                                            {msg.isHost && <span className="text-amber-500 text-xs" title="Room Host">👑</span>}
                                        </h4>
                                        <span className={`text-[8px] border px-1.5 py-0.5 rounded font-black tracking-widest uppercase ${UI_TOKENS.expertBadge}`}>
                                            {msg.role}
                                        </span>
                                        <span className="text-[10px] text-[var(--theme-text-muted)] font-bold opacity-60 ml-1">{msg.time}</span>
                                    </div>
                                    <div className="text-[var(--theme-text)] text-sm leading-relaxed p-5 bg-[var(--theme-bg-alt)] rounded-2xl border border-[var(--theme-border)] shadow-sm">
                                        {msg.isHost && <p className="text-[10px] font-black text-[var(--theme-primary)] uppercase tracking-[0.2em] mb-2">Topic Narrative:</p>}
                                        <p className="font-medium whitespace-pre-wrap">{msg.content}</p>
                                    </div>
                                    
                                    {msg.insightCount && (
                                        <div className="flex items-center gap-2 mt-3">
                                            <button 
                                                disabled={!can('engage')}
                                                className={`px-3 py-1 rounded-lg text-[10px] font-black tracking-widest transition-all flex items-center gap-2 border shadow-sm
                                                    ${can('engage') ? 'bg-[var(--theme-card)] border-[var(--theme-border)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:shadow-md' : 'opacity-40 cursor-not-allowed text-[var(--theme-text-muted)] border-transparent'}`}
                                            >
                                                <FiStar className={`w-3.5 h-3.5 ${can('engage') ? 'text-amber-500 fill-amber-500' : ''}`} /> 
                                                INSIGHTFUL ({msg.insightCount})
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Chat Input */}
                    <footer className="p-5 bg-[var(--theme-card)] border-t border-[var(--theme-border)] shrink-0">
                        {canChatInThisRoom ? (
                            <div className={`flex flex-col border rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-[var(--theme-primary)]/20 transition-all shadow-lg ${UI_TOKENS.inputBg}`}>
                                <textarea
                                    className="w-full bg-transparent p-4 text-sm font-medium outline-none resize-none max-h-32 placeholder:text-[var(--theme-text-muted)] opacity-80"
                                    rows="2"
                                    placeholder="Contribute high-signal documentation..."
                                ></textarea>
                                <div className="bg-[var(--theme-card)] px-4 py-3 border-t border-[var(--theme-border)] flex justify-between items-center">
                                    <div className="flex gap-3">
                                        <button className="text-[var(--theme-text-muted)] hover:text-[var(--theme-primary)] transition-colors p-1.5 rounded-lg hover:bg-[var(--theme-bg-alt)]" title="Attach Engineering Schematics">
                                            <FiMessageCircle size={18} />
                                        </button>
                                    </div>
                                    <button className="gzs-btn-primary !px-8 !py-2 !text-[10px]">
                                        POST SUBMISSION
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center p-8 bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] border-dashed rounded-[2rem] text-center">
                                <div className="w-12 h-12 rounded-2xl bg-[var(--theme-card)] flex items-center justify-center border border-[var(--theme-border)] mb-4 shadow-sm text-[var(--theme-text-muted)]">
                                    <FiLock size={20} />
                                </div>
                                <h4 className="text-sm font-black text-[var(--theme-text)] uppercase tracking-widest">
                                    {!can('chat') ? 'Read-Only Environment' : 'Merit Requirement Not Met'}
                                </h4>
                                <p className="text-[11px] text-[var(--theme-text-muted)] mt-2 max-w-sm font-medium leading-relaxed">
                                    {!can('chat')
                                        ? 'Passive observation active. Cross-branch credentials required for interaction.'
                                        : 'Internal merit check failed. Expert level mandatory for this technical branch.'}
                                </p>
                            </div>
                        )}
                    </footer>
                </main>

                {/* ── Room Information Sidebar ── */}
                <aside className="w-72 bg-[var(--theme-bg-alt)] border-r border-[var(--theme-border)] hidden lg:flex flex-col shrink-0 overflow-y-auto">
                    <div className="p-8">
                        <h3 className="text-[10px] font-black tracking-[0.3em] text-[var(--theme-text-muted)] uppercase mb-6">Branch Protocols</h3>
                        <p className="text-[12px] text-[var(--theme-text)] font-semibold leading-relaxed mb-8 opacity-80">
                            {ROOM_INFO.description}
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 bg-[var(--theme-card)] border border-[var(--theme-border)] p-4 rounded-2xl shadow-sm">
                                <div className="w-10 h-10 rounded-xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] flex items-center justify-center border border-[var(--theme-primary)]/20">
                                    <FiLock size={18} />
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black text-[var(--theme-text)] uppercase tracking-widest">Expert Tier</h4>
                                    <p className="text-[9px] text-[var(--theme-text-muted)] font-bold uppercase mt-1">Write Access</p>
                                </div>
                            </div>
                        </div>

                        <h3 className="text-[10px] font-black tracking-[0.3em] text-[var(--theme-text-muted)] uppercase mt-12 mb-6">Active Scribes — {ROOM_INFO.participants}</h3>
                        <div className="space-y-5">
                            {PARTICIPANTS.map((user) => (
                                <div key={user.name} className={`flex items-center gap-4 transition-opacity ${user.opacity || ''}`}>
                                    <div className={`w-9 h-9 rounded-xl ${user.color} shrink-0 shadow-sm border`}></div>
                                    <div>
                                        <p className="text-[12px] font-black text-[var(--theme-text)] leading-none uppercase tracking-tight">{user.name}</p>
                                        <span className={`text-[9px] uppercase tracking-[0.15em] font-black mt-1.5 inline-block ${user.type === 'host' ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-text-muted)]'}`}>
                                            {user.role}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default CommunityRoom;

