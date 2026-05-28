import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
    FiGlobe, FiSearch, FiSliders, FiAward, FiCalendar, FiThumbsUp, 
    FiMessageSquare, FiTrendingUp, FiActivity, FiX, FiCheck, FiStar, FiVolume2 
} from 'react-icons/fi';

const EVENTS_DATA = [
    { id: '1', title: 'GZS Horror Game Jam 2026', type: 'Game Jam', date: 'June 10', host: 'Kunal Udhani', rsvps: 184, joined: false },
    { id: '2', title: 'Valorant Community Clash: June Cup', type: 'Tournament', date: 'June 15', host: 'ViperPro', rsvps: 212, joined: false },
    { id: '3', title: 'AMA: Systems Performance w/ Carmel', type: 'AMA Session', date: 'June 20', host: 'Carmel Systems', rsvps: 349, joined: false }
];

const TRENDING_POSTS = [
    {
        id: 'post-1',
        branch: 'dev',
        title: 'How to optimize compute shaders in large open-world UE5 levels?',
        desc: 'I have been working on a 16km x 16km terrain and the directional light is causing massive shadow cascades drops. Any tips for Nanite + Lumen outdoors?',
        author: { name: 'John.Dev', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=john', verified: true, skill: 'Senior developer' },
        likes: 242,
        comments: 42,
        time: '2 hours ago'
    },
    {
        id: 'post-2',
        branch: 'esports',
        title: 'Valorant Sentinel Setups (Bind Map Meta Guide)',
        desc: 'Spend 20+ hours tracking setups. Cyber Cage offsets and trapwire placement guidelines for holding A-short corridors.',
        author: { name: 'ViperPro', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=viper', verified: true, skill: 'Challenger' },
        likes: 189,
        comments: 29,
        time: '5 hours ago'
    },
    {
        id: 'post-3',
        branch: 'art',
        title: 'Voxel Blockout to Unreal Engine 5 Scene workflow',
        desc: 'Detailed breakdown of concept blockouts inside Blender, texture baking in Painter, and dynamic fog layering in UE5.',
        author: { name: 'NikoArt', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=niko', verified: false, skill: '3D Sculptor' },
        likes: 154,
        comments: 18,
        time: '7 hours ago'
    },
    {
        id: 'post-4',
        branch: 'writing',
        title: 'Worldbuilding: Structuring quest-driven dialogue nodes',
        desc: 'Discussing logic flows when branching character dialogue nodes. How to keep writers aligned with programmers.',
        author: { name: 'Lorekeeper', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=lore', verified: true, skill: 'Narrative Lead' },
        likes: 98,
        comments: 11,
        time: '12 hours ago'
    },
    {
        id: 'post-5',
        branch: 'business',
        title: 'Optimizing Steam visibility parameters for launch week',
        desc: 'A checklist of parameters that directly impact Steam visibility algorithms. Covers updates, demo drops, and localization.',
        author: { name: 'StartupAdviser', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=adviser', verified: true, skill: 'Publisher' },
        likes: 85,
        comments: 9,
        time: '18 hours ago'
    }
];

export default function CommunityGlobalNews() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBranch, setSelectedBranch] = useState('all');
    const [selectedType, setSelectedType] = useState('all');
    const [verifiedOnly, setVerifiedOnly] = useState(false);
    const [showFilters, setShowFilters] = useState(false);

    const [events, setEvents] = useState(EVENTS_DATA);
    const [trending, setTrending] = useState(TRENDING_POSTS);

    const handleRsvp = (id) => {
        setEvents(events.map(ev => {
            if (ev.id === id) {
                const joined = ev.joined;
                return {
                    ...ev,
                    rsvps: joined ? ev.rsvps - 1 : ev.rsvps + 1,
                    joined: !joined
                };
            }
            return ev;
        }));
    };

    const handleLikePost = (id) => {
        setTrending(trending.map(p => {
            if (p.id === id) {
                const liked = p.isLiked;
                return {
                    ...p,
                    likes: liked ? p.likes - 1 : p.likes + 1,
                    isLiked: !liked
                };
            }
            return p;
        }));
    };

    // Filter Logic
    const filteredPosts = trending.filter(p => {
        const matchesQuery = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             p.desc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesBranch = selectedBranch === 'all' ? true : p.branch === selectedBranch;
        const matchesVerified = verifiedOnly ? p.author.verified : true;

        return matchesQuery && matchesBranch && matchesVerified;
    });

    return (
        <div className="flex flex-col min-h-full bg-[#f7f9fc] pb-16">
            
            {/* Rolling Activity Pulse Ticker */}
            <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-white py-3 overflow-hidden flex items-center shrink-0 border-b border-neutral-950">
                <div className="flex items-center gap-6 px-4 whitespace-nowrap animate-[marquee_35s_linear_infinite] text-[10px] font-black uppercase tracking-widest text-neutral-300">
                    <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-white">14,242 Users Online Across Branches</span>
                    </div>
                    <span>•</span>
                    <span>devkumar posted in Dev branch (12 seconds ago)</span>
                    <span>•</span>
                    <span>ViperPro created Sentinel setups in Esports branch (3 mins ago)</span>
                    <span>•</span>
                    <span>Sarah.esports registered for community cup tournament</span>
                    <span>•</span>
                    <span>NikoArt shared art draft in Art branch (10 mins ago)</span>
                </div>
            </div>

            {/* Hub Core */}
            <div className="max-w-4xl mx-auto w-full p-6 md:p-8 space-y-8">

                {/* Unified Search & Filters */}
                <div className="bg-white border border-neutral-250/70 p-4 rounded-3xl shadow-sm space-y-4">
                    <div className="flex gap-2">
                        <div className="relative flex-1 group">
                            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-[#16a085] transition-colors" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search branches, posts, people, and events..."
                                className="w-full pl-11 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-semibold focus:border-[#16a085] focus:bg-white transition-all"
                            />
                        </div>
                        <button 
                            onClick={() => setShowFilters(!showFilters)}
                            className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors ${showFilters ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-450'}`}
                        >
                            <FiSliders className="w-4 h-4" />
                        </button>
                    </div>

                    {showFilters && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-neutral-100 text-xs font-black uppercase text-neutral-500">
                            <div>
                                <label className="block text-[8px] font-black text-neutral-450 tracking-widest mb-1">Filter Branch</label>
                                <select 
                                    value={selectedBranch}
                                    onChange={(e) => setSelectedBranch(e.target.value)}
                                    className="w-full px-2 py-2 bg-neutral-50 border border-neutral-200 rounded-lg outline-none cursor-pointer"
                                >
                                    <option value="all">All Branches</option>
                                    <option value="dev">Dev</option>
                                    <option value="esports">Esports</option>
                                    <option value="art">Art</option>
                                    <option value="writing">Writing</option>
                                    <option value="business">Business</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[8px] font-black text-neutral-450 tracking-widest mb-1">Recency</label>
                                <select 
                                    className="w-full px-2 py-2 bg-neutral-50 border border-neutral-200 rounded-lg outline-none cursor-pointer"
                                >
                                    <option>Last 24 Hours</option>
                                    <option>This Week</option>
                                </select>
                            </div>
                            <div className="flex flex-col justify-end">
                                <button
                                    onClick={() => setVerifiedOnly(!verifiedOnly)}
                                    className={`w-full py-2 border rounded-lg text-[9px] transition-all ${verifiedOnly ? 'bg-[#16a085] border-[#16a085] text-white' : 'bg-neutral-50 border-neutral-200 hover:border-neutral-400'}`}
                                >
                                    Verified creators only
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Featured Content Banner Grid */}
                <section className="space-y-4">
                    <h2 className="text-[10px] font-black tracking-widest text-[#e53935] uppercase flex items-center gap-1.5">
                        📢 FEATURED PLATFORM CONTENT
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        
                        {/* Featured Post of the day */}
                        <div className="bg-white border border-neutral-200/80 rounded-3xl p-5 shadow-sm space-y-3 col-span-2 relative overflow-hidden">
                            <span className="bg-purple-100 text-purple-700 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-purple-200">
                                Featured Post
                            </span>
                            <h3 className="text-base font-black text-neutral-900 leading-tight">Unreal Engine 6 Technical Showcase Details</h3>
                            <p className="text-xs text-neutral-600 font-semibold leading-relaxed">
                                Highlighting real-time rendering logic bridges for game developers and content media artists. Read our developer notes.
                            </p>
                            <Link to="/community/dev" className="text-[10px] font-black text-[#16a085] uppercase tracking-wider block hover:underline">
                                Go to Dev Branch →
                            </Link>
                        </div>

                        {/* Weekly Showcase winner */}
                        <div className="bg-white border border-neutral-200/80 rounded-3xl p-5 shadow-sm space-y-3 relative overflow-hidden flex flex-col justify-between">
                            <div>
                                <span className="bg-amber-100 text-amber-800 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-amber-250 flex items-center gap-1 w-max">
                                    <FiAward className="w-3.5 h-3.5" /> Weekly Winner
                                </span>
                                <h4 className="text-xs font-black text-neutral-900 mt-3 leading-tight">Procedural Ruin tool (URP)</h4>
                                <p className="text-[11px] text-neutral-500 font-medium">Published by Kunal Udhani</p>
                            </div>
                            <Link to="/community/dev/showcase" className="text-[9px] font-black text-[#16a085] uppercase tracking-widest hover:underline">
                                View Showcase →
                            </Link>
                        </div>

                    </div>
                </section>

                {/* Upcoming Events strip */}
                <section className="space-y-4">
                    <h2 className="text-[10px] font-black tracking-widest text-neutral-400 uppercase flex items-center gap-1.5">
                        📅 UPCOMING EVENTS STRIP
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {events.map(ev => (
                            <div key={ev.id} className="bg-white border border-neutral-200/85 p-5 rounded-3xl shadow-sm flex flex-col justify-between space-y-4 hover:border-neutral-350 transition-colors">
                                <div>
                                    <span className="text-[9px] font-black text-[#16a085] uppercase tracking-wider">{ev.type}</span>
                                    <h4 className="font-black text-neutral-900 text-sm mt-1.5 leading-tight">{ev.title}</h4>
                                    <p className="text-[10px] text-neutral-450 font-bold uppercase tracking-widest mt-1">🕒 {ev.date} • Host: {ev.host}</p>
                                </div>
                                <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
                                    <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">👤 {ev.rsvps} RSVPs</span>
                                    <button 
                                        onClick={() => handleRsvp(ev.id)}
                                        className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded-xl transition-all border ${
                                            ev.joined 
                                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                                            : 'bg-white border-neutral-250 text-neutral-700 hover:border-neutral-400'
                                        }`}
                                    >
                                        {ev.joined ? 'Going' : 'RSVP'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Trending Posts Feed */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between border-b border-neutral-200/80 pb-2">
                        <h2 className="text-[10px] font-black tracking-widest text-neutral-900 uppercase flex items-center gap-1.5">
                            <FiTrendingUp className="w-4 h-4 text-purple-500" /> TRENDING ACROSS BRANCHES (LAST 24H)
                        </h2>
                        <span className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">Sort: Trending</span>
                    </div>

                    <div className="space-y-4">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map(p => (
                                <article key={p.id} className="bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm hover:border-neutral-300 transition-colors space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-2.5">
                                            <img src={p.author.avatar} alt="avatar" className="w-8 h-8 rounded-full border border-neutral-200" />
                                            <div>
                                                <div className="flex items-center gap-1">
                                                    <span className="text-xs font-bold text-neutral-800">{p.author.name}</span>
                                                    {p.author.verified && (
                                                        <span className="bg-blue-500 text-white text-[7px] font-black uppercase tracking-widest px-1 py-0.5 rounded">✓ Verified</span>
                                                    )}
                                                </div>
                                                <span className="block text-[8px] font-black text-neutral-450 uppercase tracking-wider">{p.author.skill}</span>
                                            </div>
                                        </div>
                                        <span className="bg-neutral-100 text-neutral-600 text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border border-neutral-200">
                                            /{p.branch}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="font-black text-neutral-900 text-base leading-tight hover:text-[#16a085] cursor-pointer transition-colors">
                                            {p.title}
                                        </h3>
                                        <p className="text-xs text-neutral-500 font-semibold leading-relaxed mt-2 line-clamp-2">
                                            {p.desc}
                                        </p>
                                    </div>

                                    <div className="flex justify-between items-center border-t border-neutral-100 pt-3 text-[10px] font-black uppercase tracking-widest text-neutral-450">
                                        <span>🕒 {p.time}</span>
                                        <div className="flex items-center gap-4">
                                            <button 
                                                onClick={() => handleLikePost(p.id)}
                                                className={`flex items-center gap-1.5 transition-colors ${p.isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
                                            >
                                                <FiThumbsUp className="w-3.5 h-3.5" /> {p.likes}
                                            </button>
                                            <span className="flex items-center gap-1.5"><FiMessageSquare className="w-3.5 h-3.5" /> {p.comments}</span>
                                        </div>
                                    </div>

                                </article>
                            ))
                        ) : (
                            <div className="py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                                <FiActivity className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                                <h4 className="text-neutral-500 font-black uppercase tracking-wider text-sm">No trending posts match search filters</h4>
                                <p className="text-neutral-400 text-xs mt-1">Adjust search queries or change branch selection filters.</p>
                            </div>
                        )}
                    </div>
                </section>

            </div>

            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(-100%); }
                }
            `}</style>
        </div>
    );
}
