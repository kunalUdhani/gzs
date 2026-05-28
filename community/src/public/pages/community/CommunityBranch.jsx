import { useState } from 'react';
import { useParams, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { useCommunityPermissions } from '@context/CommunityPermissionsContext';
import { 
    FiCheckCircle, FiEye, FiLock, FiMessageSquare, FiUsers, FiStar, FiCalendar, 
    FiImage, FiArrowLeft, FiSend, FiPaperclip, FiSmile, FiVolume2, FiAlertCircle,
    FiMic, FiExternalLink, FiAward, FiTag, FiBookOpen, FiBookmark, FiActivity
} from 'react-icons/fi';
import CommunityGroupsList from './CommunityGroupsList';
import CommunityLFGList from './CommunityLFGList';
import CommunityShowcaseList from './CommunityShowcaseList';
import CommunityEventsList from './CommunityEventsList';

const BRANCH_DATA = {
    dev: {
        title: 'Game Creation & Development',
        tagline: 'Game developers, programmers, designers, engineers',
        description: 'For creators building games with Unity, Unreal, custom engines, and asset design workflows.',
        color: 'bg-blue-600',
        textColor: 'text-blue-600',
        borderColor: 'border-blue-500',
        accentColor: '#2563eb',
        stats: { members: '14.2k', posts: '342', groups: '12', events: '3' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'code-review', 'job-board', 'project-collab', 'tools-engines'],
        contributors: [
            { name: 'Kunal Udhani', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kunal', skill: 'Lead Systems Eng', xp: 'Level 42' },
            { name: 'Sarah Miller', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=sarah', skill: 'Unreal Tech Artist', xp: 'Level 38' },
            { name: 'Aravind K', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=aravind', skill: 'URP Optimization', xp: 'Level 31' }
        ],
        showcases: [
            { id: '1', title: 'Procedural Building Builder', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300' },
            { id: '2', title: 'URP Lightmapping Blueprint', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300' },
            { id: '3', title: 'Atmospheric Fog shaders', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300' },
            { id: '4', title: 'Multiplayer Tick rate helper', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=300' }
        ],
        announcements: [
            { title: 'Global Spooky Horror Jam Announced!', date: 'Oct 28', desc: 'Rules & signup links are live. Theme will be revealed at kickoff.' },
            { title: 'Code of Conduct & Review Rules', date: 'Oct 20', desc: 'Ensure all peer code-reviews follow formatting benchmarks.' }
        ]
    },
    esports: {
        title: 'Esports, Play & Performance',
        tagline: 'Competitive players, coaches, analysts, casters',
        description: 'Where competitive gaming lives. Teams recruiting, tournament lobbies, and meta guides.',
        color: 'bg-[#e53935]',
        textColor: 'text-[#e53935]',
        borderColor: 'border-red-500',
        accentColor: '#e53935',
        stats: { members: '22.1k', posts: '890', groups: '45', events: '12' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'lfg-ranked', 'tournament-discuss', 'coaching', 'highlights'],
        contributors: [
            { name: 'ViperPro', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=viper', skill: 'Immortal Coach', xp: 'Level 50' },
            { name: 'Astraea', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=astraea', skill: 'Scrim Coordinator', xp: 'Level 29' }
        ],
        showcases: [
            { id: '1', title: 'Immortal Sentinel Setup (Bind)', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300' },
            { id: '2', title: '1v5 Clutch Clip - GZS Cup', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300' },
            { id: '3', title: 'Aim Lab Tracking Routine V3', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=300' },
            { id: '4', title: 'Double Bind Lineups Guide', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300' }
        ],
        announcements: [
            { title: 'Community Cup registrations close soon!', date: 'Oct 29', desc: 'Secure your seed in the bracket before brackets lock.' },
            { title: 'Scrim rules & check-in guidelines', date: 'Oct 22', desc: 'All tournament teams must join check-in lobby 45 mins early.' }
        ]
    },
    content: {
        title: 'Content, Media & Community',
        tagline: 'Streamers, YouTubers, journalists, community managers',
        description: 'For content creators, co-streaming, overlay development, and brand growth strategies.',
        color: 'bg-purple-600',
        textColor: 'text-purple-600',
        borderColor: 'border-purple-500',
        accentColor: '#9333ea',
        stats: { members: '18.4k', posts: '512', groups: '21', events: '8' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'stream-live', 'collab-request', 'clip-share'],
        contributors: [
            { name: 'BroadcasterZ', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=broad', skill: 'OBS Config Specialist', xp: 'Level 35' }
        ],
        showcases: [
            { id: '1', title: 'Custom Stream Overlays', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300' },
            { id: '2', title: 'Co-Stream Promo Reels', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300' }
        ],
        announcements: [
            { title: 'GZS Streamer Network is active!', date: 'Nov 01', desc: 'Apply to get featured in the community dashboard carousel.' }
        ]
    },
    business: {
        title: 'Business, Strategy & Ops',
        tagline: 'Producers, publishers, managers, investors',
        description: 'For publishing deals, pitch decks, Steam optimizations, PR pipelines, and advisory.',
        color: 'bg-emerald-600',
        textColor: 'text-emerald-600',
        borderColor: 'border-emerald-500',
        accentColor: '#059669',
        stats: { members: '4.2k', posts: '112', groups: '8', events: '2' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'industry-news', 'networking'],
        contributors: [
            { name: 'Kunal Udhani', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kunal', skill: 'Startup Advisory', xp: 'Level 42' }
        ],
        showcases: [
            { id: '1', title: 'Pitch Deck V4 Blueprint', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=300' }
        ],
        announcements: [
            { title: 'PR outreach guidelines updated', date: 'Nov 03', desc: 'Steam Store visibility settings checklist added.' }
        ]
    },
    art: {
        title: 'Art, Visual & Character Design',
        tagline: 'Concept artists, 3D artists, animators, VFX artists',
        description: 'For environment blocks, custom shading networks, texturing pipelines, and portfolio feedback.',
        color: 'bg-pink-600',
        textColor: 'text-pink-600',
        borderColor: 'border-pink-500',
        accentColor: '#db2777',
        stats: { members: '12.8k', posts: '678', groups: '34', events: '5' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'portfolio-share', 'critique-request', 'commission-open', 'wip'],
        contributors: [
            { name: 'NikoArt', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=niko', skill: 'Blender Sculpting', xp: 'Level 41' }
        ],
        showcases: [
            { id: '1', title: 'Cyberpunk Alleyblock V2', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300' }
        ],
        announcements: [
            { title: 'November theme challenge: Cyberpunk', date: 'Nov 02', desc: 'Submit WIP drafts inside #wip to receive peer ratings.' }
        ]
    },
    writing: {
        title: 'Writing, Narrative & Editorial',
        tagline: 'Game writers, bloggers, narrative designers',
        description: 'For worldbuilders, dialog trees, quest structuring, and editorial reviews.',
        color: 'bg-amber-600',
        textColor: 'text-amber-600',
        borderColor: 'border-amber-500',
        accentColor: '#d97706',
        stats: { members: '6.5k', posts: '234', groups: '14', events: '4' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'story-wip', 'feedback-request', 'blog-posts'],
        contributors: [
            { name: 'Lorekeeper', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=lore', skill: 'Quest Design Lead', xp: 'Level 33' }
        ],
        showcases: [
            { id: '1', title: 'Dialogue tree node mockup', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300' }
        ],
        announcements: [
            { title: 'Narrative Feedback session', date: 'Nov 04', desc: 'Send dialogue snippets in advance to #feedback-request.' }
        ]
    },
    audio: {
        title: 'Music, Audio & Sound Design',
        tagline: 'Composers, sound designers, voice actors',
        description: 'For foley artists, mixers, vocal reels, and synthesizer patch optimization.',
        color: 'bg-cyan-600',
        textColor: 'text-cyan-600',
        borderColor: 'border-cyan-500',
        accentColor: '#0891b2',
        stats: { members: '5.1k', posts: '189', groups: '11', events: '2' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'track-share', 'mixing-help', 'voice-acting'],
        contributors: [
            { name: 'FoleyPro', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=foley', skill: 'Voice & Foley expert', xp: 'Level 39' }
        ],
        showcases: [
            { id: '1', title: 'Dynamic Synth patches demo', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300' }
        ],
        announcements: [
            { title: 'Voice acting casting calls active', date: 'Nov 01', desc: 'Read casting script guidelines inside #voice-acting channel.' }
        ]
    },
    general: {
        title: 'General — Cross-Domain',
        tagline: 'Open to all. No domain restriction. Platform-wide discussion.',
        description: 'Cross-industry discussion lobby for general gaming, technology, and casual threads.',
        color: 'bg-neutral-800',
        textColor: 'text-[#2c3e50]',
        borderColor: 'border-neutral-500',
        accentColor: '#1f2937',
        stats: { members: '45.2k', posts: '1.2k', groups: '56', events: '15' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources'],
        contributors: [
            { name: 'Kunal Udhani', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kunal', skill: 'Community Guide', xp: 'Level 42' }
        ],
        showcases: [],
        announcements: []
    },
    newcomers: {
        title: 'Newcomers Hub',
        tagline: 'Onboarding hub for new users. Beginner-friendly. Strict moderation.',
        description: 'Get oriented on GzoneSphere community capabilities and build your first profile details.',
        color: 'bg-indigo-600',
        textColor: 'text-indigo-600',
        borderColor: 'border-indigo-500',
        accentColor: '#4f46e5',
        stats: { members: '8.4k', posts: '452', groups: '0', events: '1' },
        channels: ['general', 'help', 'news', 'off-topic', 'resources', 'introductions', 'first-steps'],
        contributors: [
            { name: 'GuideBot', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=guide', skill: 'Moderator Bot', xp: 'Level 99' }
        ],
        showcases: [],
        announcements: []
    }
};

const MODULE_TABS = [
    { id: 'channels', label: 'Channels', icon: FiMessageSquare },
    { id: 'groups', label: 'Groups', icon: FiUsers },
    { id: 'lfg', label: 'LFG Board', icon: FiStar },
    { id: 'showcase', label: 'Showcase', icon: FiImage },
    { id: 'events', label: 'Events', icon: FiCalendar },
];

export default function CommunityBranch() {
    const { branchId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Determine activeTab from path
    const pathParts = location.pathname.split('/');
    const lastPart = pathParts[pathParts.length - 1];

    let activeTab = 'channels';
    if (lastPart === 'groups') activeTab = 'groups';
    else if (lastPart === 'lfg') activeTab = 'lfg';
    else if (lastPart === 'showcase') activeTab = 'showcase';
    else if (lastPart === 'events') activeTab = 'events';

    const { persona, can } = useCommunityPermissions();

    // Chat room active states
    const [selectedChannel, setSelectedChannel] = useState(null);
    const [chatMessages, setChatMessages] = useState([
        { sender: 'ViperPro', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=viper', text: 'Hey everyone! Welcome to the branch. Submit any new build issues here.', time: '12:00 PM', role: 'Moderator' },
        { sender: 'Aravind K', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=aravind', text: 'Stuck on compute shaders URP integration. Anyone got tips?', time: '12:05 PM', role: 'Member' }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [showSubProfile, setShowSubProfile] = useState(null);

    // Limit tracker for non-friends (5 messages threshold limit)
    const [messageCount, setMessageCount] = useState(0);

    if (!BRANCH_DATA[branchId]) {
        return <Navigate to="/community" replace />;
    }

    const data = BRANCH_DATA[branchId];

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputMessage.trim()) return;

        if (messageCount >= 5) {
            alert("Non-friends message threshold reached! Please connect with a recipient or await moderator whitelist.");
            return;
        }

        const newMsg = {
            sender: 'You',
            avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=you',
            text: inputMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            role: 'Member'
        };

        setChatMessages([...chatMessages, newMsg]);
        setInputMessage('');
        setMessageCount(prev => prev + 1);
    };

    return (
        <div className="flex flex-col h-full bg-[#f7f9fc]">
            
            {/* Branch Hero */}
            <div className={`relative px-8 py-10 shrink-0 overflow-hidden ${data.color}`}>
                <div className="absolute inset-0 bg-black/10 mix-blend-multiply"></div>
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div className="text-white">
                        <span className="bg-white/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded mb-3 inline-block backdrop-blur-sm">
                            {data.stats.members} Active Members
                        </span>
                        <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">{data.title}</h1>
                        <p className="text-white/80 font-medium text-sm md:text-base max-w-2xl">{data.tagline}</p>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                        <button className="bg-white text-neutral-900 shadow-md font-black uppercase tracking-widest text-[10px] px-6 py-2.5 rounded-xl hover:scale-105 transition-transform">
                            Joined Branch
                        </button>
                    </div>
                </div>
            </div>

            {/* Read-Only Banner status */}
            {!can('chat') && (
                <div className="bg-neutral-800 text-white px-6 py-2 flex items-center justify-center gap-2 text-[10px] font-black tracking-widest uppercase">
                    <FiEye className="w-4 h-4 text-yellow-400" /> Tourist mode active. Chat features are restricted.
                </div>
            )}

            {/* Stats Bar */}
            <div className="bg-white border-b border-neutral-200/80 px-8 py-3 flex items-center gap-8 overflow-x-auto text-[10px]">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-neutral-400 uppercase tracking-widest">Total Members</span>
                    <span className="font-black text-neutral-800">{data.stats.members}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="font-bold text-neutral-400 uppercase tracking-widest">Posts This Week</span>
                    <span className="font-black text-neutral-800">{data.stats.posts}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="font-bold text-neutral-400 uppercase tracking-widest">Active Groups</span>
                    <span className="font-black text-neutral-800">{data.stats.groups}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="font-bold text-neutral-400 uppercase tracking-widest">Upcoming Events</span>
                    <span className="font-black text-neutral-800">{data.stats.events}</span>
                </div>
            </div>

            {/* Module Navigation Row */}
            <div className="bg-white border-b border-neutral-200/80 px-6 sticky top-0 z-30">
                <ul className="flex space-x-2 overflow-x-auto max-w-6xl mx-auto">
                    {MODULE_TABS.map(tab => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <li key={tab.id}>
                                <button
                                    onClick={() => {
                                        if (tab.id === 'groups') {
                                            navigate(`/community/${branchId}/groups`);
                                        } else if (tab.id === 'lfg') {
                                            navigate(`/community/${branchId}/lfg`);
                                        } else if (tab.id === 'showcase') {
                                            navigate(`/community/${branchId}/showcase`);
                                        } else if (tab.id === 'events') {
                                            navigate(`/community/${branchId}/events`);
                                        } else {
                                            navigate(`/community/${branchId}`);
                                            setSelectedChannel(null); // return to landing
                                        }
                                    }}
                                    className={`py-4 px-4 flex items-center gap-2 text-xs font-black tracking-widest uppercase transition-all border-b-2 ${
                                        isActive
                                        ? `border-neutral-900 text-neutral-900`
                                        : 'border-transparent text-neutral-400 hover:text-neutral-800'
                                    }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    <span>{tab.label}</span>
                                    {/* Mock activity badges */}
                                    {tab.id === 'channels' && <span className="bg-[#16a085] text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">5</span>}
                                    {tab.id === 'events' && <span className="bg-[#e53935] text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">New</span>}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto">
                {activeTab === 'groups' ? (
                    <CommunityGroupsList hideHero />
                ) : activeTab === 'lfg' ? (
                    <CommunityLFGList hideHero />
                ) : activeTab === 'showcase' ? (
                    <CommunityShowcaseList hideHero />
                ) : activeTab === 'events' ? (
                    <CommunityEventsList hideHero />
                ) : selectedChannel ? (
                    /* ── CHANNELS CHAT ROOM UI SCREEN ── */
                    <div className="h-full grid grid-cols-1 lg:grid-cols-[1fr_260px] max-w-6xl w-full mx-auto">
                        
                        {/* Chat Core */}
                        <div className="flex flex-col h-[600px] lg:h-full bg-white border-r border-neutral-200/80">
                            {/* Chat Header */}
                            <div className="p-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => setSelectedChannel(null)}
                                        className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors"
                                    >
                                        <FiArrowLeft className="w-4 h-4" />
                                    </button>
                                    <div>
                                        <h2 className="text-sm font-black text-neutral-900 uppercase tracking-wider">#{selectedChannel}</h2>
                                        <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Active Discussion Room</p>
                                    </div>
                                </div>
                                <div className="text-[9px] font-black text-neutral-500 uppercase tracking-widest bg-neutral-100 px-3 py-1 rounded">
                                    💬 {chatMessages.length} Messages
                                </div>
                            </div>

                            {/* Message Feed list */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-neutral-50/20">
                                {chatMessages.map((msg, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <img 
                                            src={msg.avatar} 
                                            alt={msg.sender} 
                                            className="w-9 h-9 rounded-full border border-neutral-200 shrink-0 bg-neutral-50 cursor-pointer"
                                            onMouseEnter={() => setShowSubProfile(msg)}
                                            onMouseLeave={() => setShowSubProfile(null)}
                                        />
                                        <div className="space-y-1 relative">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[11px] font-black text-neutral-800 hover:underline cursor-pointer">{msg.sender}</span>
                                                <span className="bg-neutral-100 text-neutral-600 text-[8px] font-black uppercase px-1.5 py-0.5 rounded">{msg.role}</span>
                                                <span className="text-[9px] text-neutral-400 font-semibold">{msg.time}</span>
                                            </div>
                                            <p className="text-xs text-neutral-650 font-semibold leading-relaxed bg-white border border-neutral-200 p-3 rounded-2xl rounded-tl-none shadow-sm">
                                                {msg.text}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Limits warnings (5 limits check) */}
                            {messageCount >= 4 && (
                                <div className="bg-amber-50 border-t border-amber-200 text-amber-800 text-[9px] font-bold tracking-wider px-6 py-2 flex items-center gap-2">
                                    <FiAlertCircle className="w-4 h-4 text-amber-500 shrink-0" /> Note: Message limit warning. Non-friend threshold is approaching (5 post caps).
                                </div>
                            )}

                            {/* Input Form */}
                            <form onSubmit={handleSendMessage} className="p-4 border-t border-neutral-200/80 bg-white flex items-center gap-3">
                                <button type="button" className="w-10 h-10 border border-neutral-200 hover:border-neutral-400 rounded-xl flex items-center justify-center text-neutral-500">
                                    <FiPaperclip className="w-4 h-4" />
                                </button>
                                <input
                                    type="text"
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    placeholder={`Message #${selectedChannel}...`}
                                    className="flex-1 px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-semibold focus:border-neutral-900 focus:bg-white transition-all"
                                />
                                <button type="button" className="w-10 h-10 border border-neutral-200 hover:border-neutral-400 rounded-xl flex items-center justify-center text-neutral-500">
                                    <FiSmile className="w-4 h-4" />
                                </button>
                                <button type="submit" className="w-10 h-10 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl flex items-center justify-center transition-colors shadow-sm">
                                    <FiSend className="w-4 h-4" />
                                </button>
                            </form>
                        </div>

                        {/* Right Sidebar */}
                        <div className="bg-white p-6 space-y-6 overflow-y-auto border-b lg:border-b-0 border-neutral-200/80">
                            {/* Voice Room */}
                            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-3">
                                <h4 className="text-[10px] font-black text-emerald-800 uppercase tracking-widest flex items-center gap-1.5">
                                    <FiVolume2 className="w-3.5 h-3.5" /> VOICE ROOM ACTIVE
                                </h4>
                                <p className="text-[11px] text-emerald-600 font-semibold leading-relaxed">Join the live discussion voice session.</p>
                                <button className="w-full py-2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center gap-1">
                                    <FiMic className="w-3.5 h-3.5" /> Join Voice
                                </button>
                            </div>

                            {/* Channel Rules */}
                            <div className="space-y-2">
                                <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Channel Rules</h4>
                                <p className="text-xs text-neutral-600 font-semibold leading-relaxed bg-neutral-50 p-3 rounded-xl border border-neutral-200/50">
                                    Be constructive. Keep self-promo inside `#resources`.
                                </p>
                            </div>

                            {/* Online members directory */}
                            <div className="space-y-3">
                                <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Active Members</h4>
                                <div className="space-y-3">
                                    {data.contributors.map((c, idx) => (
                                        <div key={idx} className="flex items-center gap-2.5">
                                            <div className="relative">
                                                <img src={c.avatar} alt={c.name} className="w-8 h-8 rounded-full border border-neutral-200 bg-neutral-50 shrink-0" />
                                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                                            </div>
                                            <div>
                                                <h5 className="text-xs font-bold text-neutral-800 leading-none">{c.name}</h5>
                                                <span className="text-[8px] font-black text-[#16a085] uppercase tracking-wider">{c.skill}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                ) : (
                    /* ── BRANCH LANDING SCREEN ── */
                    <div className="p-6 md:p-8 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
                        
                        {/* Left Primary Content */}
                        <div className="space-y-8">
                            
                            {/* Pinned Announcements */}
                            <section className="space-y-3">
                                <h2 className="text-[11px] font-black tracking-widest text-[#e53935] uppercase flex items-center gap-1.5">
                                    📌 Pinned Announcements
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {data.announcements.map((ann, idx) => (
                                        <div key={idx} className="bg-white border border-neutral-200/80 p-5 rounded-2xl border-l-4 border-l-[#e53935] shadow-sm relative group cursor-pointer hover:border-neutral-350 transition-colors">
                                            <div className="flex justify-between items-center mb-1">
                                                <h3 className="font-bold text-neutral-900 text-sm">{ann.title}</h3>
                                                <span className="text-[9px] text-neutral-400 font-semibold">{ann.date}</span>
                                            </div>
                                            <p className="text-xs text-neutral-500 font-semibold leading-relaxed line-clamp-2">
                                                {ann.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Active Channels List */}
                            <section className="space-y-3">
                                <h2 className="text-lg font-black text-neutral-900 uppercase tracking-wider">ACTIVE CHANNELS</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {data.channels.map(chan => (
                                        <div 
                                            key={chan} 
                                            onClick={() => setSelectedChannel(chan)}
                                            className="bg-white border border-neutral-200/80 p-4 rounded-2xl flex items-center justify-between hover:border-neutral-400 transition-colors cursor-pointer shadow-sm group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-500 font-black group-hover:bg-neutral-900 group-hover:text-white transition-colors">#</div>
                                                <div>
                                                    <h3 className="font-bold text-neutral-800 text-sm">#{chan}</h3>
                                                    <p className="text-[9px] text-[#16a085] font-black uppercase tracking-widest mt-0.5">Enter Chat Room</p>
                                                </div>
                                            </div>
                                            <span className="w-2.5 h-2.5 rounded-full bg-green-500 border border-white shadow-sm"></span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Showcase Masonry Mini-grid */}
                            {data.showcases.length > 0 && (
                                <section className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <h2 className="text-lg font-black text-neutral-900 uppercase tracking-wider">SHOWCASE HIGHLIGHTS</h2>
                                        <Link to={`/community/${branchId}/showcase`} className="text-xs font-black text-[#16a085] hover:underline uppercase tracking-wider">View Full Feed →</Link>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                        {data.showcases.map(sh => (
                                            <div key={sh.id} className="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-sm hover:scale-102 transition-transform cursor-pointer">
                                                <div className="h-32 bg-neutral-100">
                                                    <img src={sh.img} alt={sh.title} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="p-3">
                                                    <h4 className="font-bold text-neutral-900 text-xs truncate">{sh.title}</h4>
                                                    <span className="text-[8px] font-black text-neutral-400 uppercase tracking-widest">Featured</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                        </div>

                        {/* Right Widget Panel */}
                        <div className="space-y-6">
                            
                            {/* Top Contributors */}
                            <div className="bg-white border border-neutral-200/80 p-5 rounded-3xl shadow-sm space-y-4">
                                <h3 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                                    <FiAward className="w-4 h-4 text-yellow-500" /> WEEKLY TOP CONTRIBUTORS
                                </h3>

                                <div className="space-y-3">
                                    {data.contributors.map((c, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <img src={c.avatar} alt={c.name} className="w-9 h-9 rounded-full border border-neutral-200 bg-neutral-50 shrink-0" />
                                            <div>
                                                <h4 className="text-xs font-bold text-neutral-850 leading-tight">{c.name}</h4>
                                                <span className="block text-[8px] font-black text-[#16a085] uppercase tracking-wider mt-0.5">{c.skill} ({c.xp})</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Active Events preview card */}
                            <div className="bg-white border border-neutral-200/80 p-5 rounded-3xl shadow-sm space-y-4">
                                <h3 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
                                    <FiCalendar className="w-4 h-4 text-[#e53935]" /> UPCOMING EVENTS
                                </h3>

                                <div className="space-y-3">
                                    <div className="p-3 bg-neutral-50 border border-neutral-200/60 rounded-xl space-y-1">
                                        <h4 className="font-bold text-neutral-800 text-xs">GZS Game Jam 2026</h4>
                                        <p className="text-[10px] text-neutral-500 font-semibold">📅 June 10, 6:00 PM</p>
                                        <Link to={`/community/${branchId}/events`} className="text-[9px] font-black text-[#16a085] hover:underline uppercase block pt-1">RSVP Event →</Link>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                )}
            </div>

            {/* Hover Sub Profile Card Tooltip popup simulation */}
            {showSubProfile && (
                <div className="fixed bottom-20 left-10 bg-white border border-neutral-200/90 shadow-2xl p-4 rounded-2xl z-50 flex items-center gap-3 animate-fade-in">
                    <img src={showSubProfile.avatar} alt="avatar" className="w-10 h-10 rounded-full border border-neutral-200 bg-neutral-50" />
                    <div>
                        <h4 className="font-bold text-neutral-900 text-xs">{showSubProfile.sender}</h4>
                        <p className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">{showSubProfile.role} • Active</p>
                        <span className="text-[9px] font-black text-[#16a085] uppercase tracking-widest block mt-0.5">Top Skill: Senior developer</span>
                    </div>
                </div>
            )}

        </div>
    );
}
