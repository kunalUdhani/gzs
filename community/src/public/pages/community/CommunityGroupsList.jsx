import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiUsers, FiSearch, FiSliders, FiPlus, FiLock, FiGlobe, FiTag, FiClock, FiActivity, FiArrowLeft, FiX, FiCheck } from 'react-icons/fi';

const BRANCH_DATA = {
    dev: { title: 'Game Creation & Dev', color: 'from-blue-600 to-indigo-700', text: 'text-blue-600', tags: ['Unity', 'Unreal Engine', 'C++', 'C#', '3D Modeling', 'Pixel Art', 'Shaders', 'Level Design'] },
    esports: { title: 'Esports & Performance', color: 'from-[#e53935] to-[#b71c1c]', text: 'text-[#e53935]', tags: ['Valorant', 'Apex Legends', 'CS2', 'Tournaments', 'Coaching', 'Strategy', 'Scouting'] },
    content: { title: 'Content & Media', color: 'from-purple-600 to-indigo-800', text: 'text-purple-600', tags: ['Streaming', 'YouTube', 'Video Editing', 'Sponsorships', 'TikTok', 'Podcasting'] },
    business: { title: 'Business & Ops', color: 'from-emerald-600 to-teal-800', text: 'text-emerald-600', tags: ['Publishing', 'Funding', 'Contracts', 'Marketing', 'PR', 'Project Management'] },
    art: { title: 'Art & Visuals', color: 'from-pink-600 to-rose-800', text: 'text-pink-600', tags: ['Concept Art', 'Blender', 'Texturing', 'VFX', 'UI Design', 'Animation'] },
    writing: { title: 'Writing & Narrative', color: 'from-amber-600 to-orange-800', text: 'text-amber-600', tags: ['Lore Writing', 'Quest Design', 'Screenwriting', 'Blogging', 'Editing'] },
    audio: { title: 'Music & Audio', color: 'from-cyan-600 to-blue-800', text: 'text-cyan-600', tags: ['Sound Design', 'Foley', 'Voice Acting', 'DAW', 'Composition'] },
    general: { title: 'General Discussion', color: 'from-neutral-700 to-neutral-900', text: 'text-neutral-800', tags: ['Off-topic', 'Memes', 'Hardware', 'Industry News'] },
    newcomers: { title: 'Newcomers Hub', color: 'from-indigo-600 to-violet-800', text: 'text-indigo-600', tags: ['Onboarding', 'FAQ', 'Intro'] }
};

const INITIAL_GROUPS = [
    {
        id: 'unity-ind',
        branchId: 'dev',
        name: 'Unity developers India',
        description: 'Persistent discussion room for Unity developers based in India. Sharing tips, job links, and asset recommendations.',
        tags: ['Unity', '3D Modeling', 'C#'],
        isPublic: true,
        currentMembers: 142,
        maxMembers: 200,
        activity: 'High',
        createdAt: '2026-03-10',
        coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'indie-jam-team',
        branchId: 'dev',
        name: 'Indie game jam team — March 2026',
        description: 'Private workspace for the upcoming GZS Horror Jam team. Code name: Project Phobos.',
        tags: ['Level Design', 'Shaders'],
        isPublic: false,
        currentMembers: 8,
        maxMembers: 12,
        activity: 'Medium',
        createdAt: '2026-03-24',
        coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'unreal-masters',
        branchId: 'dev',
        name: 'Unreal Engine 5 Masters',
        description: 'Deep discussions on Nanite, Lumen, Niagara VFX, and building extreme scalability systems in C++.',
        tags: ['Unreal Engine', 'C++', 'Shaders'],
        isPublic: true,
        currentMembers: 320,
        maxMembers: 500,
        activity: 'High',
        createdAt: '2026-01-15',
        coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'pixel-art',
        branchId: 'dev',
        name: 'Pixel Art Club',
        description: 'Weekly sprite swaps, palette challenges, and workflow discussions for 2D platformers and roguelikes.',
        tags: ['Pixel Art'],
        isPublic: true,
        currentMembers: 45,
        maxMembers: 50,
        activity: 'Low',
        createdAt: '2026-02-01',
        coverImage: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=400'
    },
    // esports
    {
        id: 'val-ranked-india',
        branchId: 'esports',
        name: 'Valorant Ranked Hub India',
        description: 'Find players to stack ranks, coordinate roles, and review match VODs.',
        tags: ['Valorant', 'Strategy', 'Coaching'],
        isPublic: true,
        currentMembers: 88,
        maxMembers: 150,
        activity: 'High',
        createdAt: '2026-04-12',
        coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'scrim-finders',
        branchId: 'esports',
        name: 'GZS Esports Scrim Finder',
        description: 'Organize scrimmage matches between registered GZS teams. Professional lobbies only.',
        tags: ['CS2', 'Apex Legends', 'Tournaments'],
        isPublic: true,
        currentMembers: 42,
        maxMembers: 100,
        activity: 'High',
        createdAt: '2026-05-01',
        coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400'
    },
    // content
    {
        id: 'twitch-streamers',
        branchId: 'content',
        name: 'Twitch Streamers Support Network',
        description: 'Tips on OBS overlays, stream optimization, Twitch extensions, and co-streaming.',
        tags: ['Streaming', 'Sponsorships'],
        isPublic: true,
        currentMembers: 110,
        maxMembers: 200,
        activity: 'High',
        createdAt: '2026-02-18',
        coverImage: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=400'
    },
    // business
    {
        id: 'indie-publishers',
        branchId: 'business',
        name: 'Indie Game Publishers Roundtable',
        description: 'Discussing PR agencies, Steam Store visibility, game trailer cuts, and investor pitches.',
        tags: ['Publishing', 'Funding', 'PR & Marketing'],
        isPublic: true,
        currentMembers: 35,
        maxMembers: 75,
        activity: 'Medium',
        createdAt: '2026-01-20',
        coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400'
    },
    // art
    {
        id: 'character-sculpting',
        branchId: 'art',
        name: '3D Character Sculptors Alliance',
        description: 'Daily modeling updates, texture reviews, and anatomical breakdowns inside ZBrush and Blender.',
        tags: ['Blender', '3D Sculpting', 'Concept Art'],
        isPublic: true,
        currentMembers: 95,
        maxMembers: 120,
        activity: 'High',
        createdAt: '2026-03-05',
        coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400'
    },
    // writing
    {
        id: 'worldbuilders-guild',
        branchId: 'writing',
        name: 'Worldbuilders & Lore Guild',
        description: 'Fictional worlds, timeline design, faction descriptions, and character profile breakdowns.',
        tags: ['Lore Writing', 'Worldbuilding'],
        isPublic: true,
        currentMembers: 74,
        maxMembers: 100,
        activity: 'High',
        createdAt: '2026-04-10',
        coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400'
    },
    {
        id: 'dialogue-designers',
        branchId: 'writing',
        name: 'Dialogue & Quest Designers Circle',
        description: 'Dialogue scripts review, decision branching systems, and interactive lore design tools.',
        tags: ['Dialogue Design', 'Quest Writing'],
        isPublic: true,
        currentMembers: 48,
        maxMembers: 80,
        activity: 'High',
        createdAt: '2026-05-14',
        coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400'
    },
    // audio
    {
        id: 'sound-designers',
        branchId: 'audio',
        name: 'Sound Designers & Foley Artists',
        description: 'Foley recording sessions, game engine audio integration (FMOD/Wwise), and synth reviews.',
        tags: ['Sound FX', 'Foley', 'Voice Acting'],
        isPublic: true,
        currentMembers: 52,
        maxMembers: 100,
        activity: 'High',
        createdAt: '2026-02-28',
        coverImage: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=400'
    },
    // general
    {
        id: 'general-chat-hub',
        branchId: 'general',
        name: 'Casual Chat & Coffee',
        description: 'GZS platform-wide casual discussion lobby. Hangouts, hardware talk, and daily news.',
        tags: ['Off-topic', 'Industry News'],
        isPublic: true,
        currentMembers: 550,
        maxMembers: 1000,
        activity: 'High',
        createdAt: '2026-01-01',
        coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400'
    },
    // newcomers
    {
        id: 'newcomers-guild',
        branchId: 'newcomers',
        name: 'GZS Beginner Hub & Onboarding',
        description: 'Strictly beginner-friendly group for learning profile capabilities, XP mechanics, and rules.',
        tags: ['Onboarding', 'Intro'],
        isPublic: true,
        currentMembers: 320,
        maxMembers: 500,
        activity: 'High',
        createdAt: '2026-01-05',
        coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400'
    }
];

export default function CommunityGroupsList({ hideHero }) {
    const { branchId } = useParams();
    const navigate = useNavigate();
    const branch = BRANCH_DATA[branchId] || BRANCH_DATA.dev;

    const [groups, setGroups] = useState(INITIAL_GROUPS);
    const [search, setSearch] = useState('');
    const [filterActive, setFilterActive] = useState('all'); // all, high, open, public, private
    const [selectedTag, setSelectedTag] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Create Group Form State
    const [formName, setFormName] = useState('');
    const [formDesc, setFormDesc] = useState('');
    const [formTags, setFormTags] = useState([]);
    const [formPublic, setFormPublic] = useState(true);
    const [formMaxMembers, setFormMaxMembers] = useState(50);
    const [formCover, setFormCover] = useState('');

    const handleCreateGroup = (e) => {
        e.preventDefault();
        if (!formName || formName.length > 50) return alert("Name is required and must be max 50 characters.");
        if (formDesc.length > 200) return alert("Description must be max 200 characters.");

        const newGroup = {
            id: formName.toLowerCase().replace(/\s+/g, '-'),
            branchId,
            name: formName,
            description: formDesc || 'No description provided.',
            tags: formTags,
            isPublic: formPublic,
            currentMembers: 1,
            maxMembers: Number(formMaxMembers),
            activity: 'High',
            createdAt: new Date().toISOString().split('T')[0],
            coverImage: formCover || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400'
        };

        setGroups([newGroup, ...groups]);
        setShowCreateModal(false);
        // Reset fields
        setFormName('');
        setFormDesc('');
        setFormTags([]);
        setFormPublic(true);
        setFormMaxMembers(50);
        setFormCover('');
    };

    const toggleFormTag = (tag) => {
        if (formTags.includes(tag)) {
            setFormTags(formTags.filter(t => t !== tag));
        } else {
            setFormTags([...formTags, tag]);
        }
    };

    // Filter logic
    const branchGroups = groups.filter(g => g.branchId === branchId);
    const filteredGroups = branchGroups.filter(g => {
        const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase()) || 
                              g.description.toLowerCase().includes(search.toLowerCase());
        const matchesTag = selectedTag ? g.tags.includes(selectedTag) : true;
        
        if (!matchesSearch || !matchesTag) return false;

        if (filterActive === 'high') return g.activity === 'High';
        if (filterActive === 'open') return g.currentMembers < g.maxMembers;
        if (filterActive === 'public') return g.isPublic;
        if (filterActive === 'private') return !g.isPublic;
        return true;
    });

    return (
        <div className={hideHero ? "w-full" : "flex flex-col h-full bg-[#f7f9fc] overflow-y-auto"}>
            {/* Header / Hero */}
            {!hideHero ? (
                <div className={`relative px-8 py-10 shrink-0 bg-gradient-to-r ${branch.color} text-white`}>
                    <div className="absolute inset-0 bg-black/10 mix-blend-multiply"></div>
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <Link to={`/community/${branchId}`} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white/80 hover:text-white mb-4 transition-colors">
                                <FiArrowLeft className="w-4 h-4" /> Back to Branch
                            </Link>
                            <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">SUB-GROUPS</h1>
                            <p className="text-white/80 font-medium text-sm md:text-base">
                                Browse and join focused collaboration circles inside {branch.title}.
                            </p>
                        </div>
                        <button 
                            onClick={() => setShowCreateModal(true)}
                            className="bg-white text-neutral-900 shadow-lg font-black uppercase tracking-widest text-xs px-6 py-3 rounded-xl hover:scale-105 transition-transform flex items-center gap-2"
                        >
                            <FiPlus className="w-4 h-4" /> Create Sub-Group
                        </button>
                    </div>
                </div>
            ) : (
                <div className="px-6 md:px-8 pt-6 flex justify-between items-center max-w-6xl w-full mx-auto">
                    <div>
                        <h2 className="text-base font-black text-neutral-900 tracking-tight uppercase">SUB-GROUPS ({filteredGroups.length})</h2>
                        <p className="text-[10px] text-neutral-450 font-black uppercase tracking-wider mt-0.5">Focused collaboration groups</p>
                    </div>
                    <button 
                        onClick={() => setShowCreateModal(true)}
                        className="bg-neutral-900 text-white shadow-sm font-black uppercase tracking-widest text-[9px] px-4 py-2.5 rounded-xl hover:bg-neutral-850 transition-colors flex items-center gap-1.5"
                    >
                        <FiPlus className="w-3.5 h-3.5" /> Create Group
                    </button>
                </div>
            )}

            {/* Filter controls */}
            <div className="p-6 md:p-8 max-w-6xl w-full mx-auto space-y-6">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-neutral-200/80 shadow-sm">
                    {/* Search Input */}
                    <div className="relative w-full md:w-80 group">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-[#16a085] transition-colors" />
                        <input
                            type="text"
                            placeholder="Search sub-groups..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all"
                        />
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-hide py-1">
                        {[
                            { id: 'all', label: 'All Groups', icon: FiUsers },
                            { id: 'high', label: 'Most Active', icon: FiActivity },
                            { id: 'open', label: 'Open to Join', icon: FiGlobe },
                            { id: 'public', label: 'Public Only', icon: FiGlobe },
                            { id: 'private', label: 'Private Only', icon: FiLock }
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setFilterActive(tab.id)}
                                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border transition-all ${
                                    filterActive === tab.id
                                    ? 'bg-neutral-900 border-neutral-900 text-white shadow-md'
                                    : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-400 hover:text-neutral-800'
                                }`}
                            >
                                <tab.icon className="w-3.5 h-3.5" />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tag Filter */}
                    <div className="relative w-full md:w-48">
                        <select
                            value={selectedTag}
                            onChange={(e) => setSelectedTag(e.target.value)}
                            className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-xs font-black uppercase tracking-wider appearance-none cursor-pointer"
                        >
                            <option value="">All Topics</option>
                            {branch.tags.map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400 text-xs">▼</div>
                    </div>
                </div>

                {/* Groups Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredGroups.length > 0 ? (
                        filteredGroups.map(g => (
                            <div 
                                key={g.id}
                                className="bg-white border border-neutral-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
                            >
                                <div className="h-40 relative overflow-hidden">
                                    <img 
                                        src={g.coverImage} 
                                        alt={g.name} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
                                    <div className="absolute top-4 left-4 flex gap-2">
                                        {g.isPublic ? (
                                            <span className="bg-emerald-500/90 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 backdrop-blur-sm shadow-sm">
                                                <FiGlobe className="w-3 h-3" /> Public
                                            </span>
                                        ) : (
                                            <span className="bg-amber-500/90 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 backdrop-blur-sm shadow-sm">
                                                <FiLock className="w-3 h-3" /> Private
                                            </span>
                                        )}
                                        <span className="bg-white/20 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 backdrop-blur-sm shadow-sm">
                                            <FiActivity className="w-3 h-3" /> {g.activity} Active
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-white font-black text-lg tracking-tight line-clamp-1">{g.name}</h3>
                                    </div>
                                </div>

                                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                                    <p className="text-xs text-neutral-500 font-medium leading-relaxed line-clamp-3">
                                        {g.description}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5">
                                        {g.tags.map(t => (
                                            <span key={t} className="bg-neutral-100 text-neutral-600 text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border border-neutral-200">
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between border-t border-neutral-100 pt-4 mt-2">
                                        <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                                            <FiUsers className="w-4 h-4 text-[#16a085]" />
                                            <span className="font-black text-neutral-600">{g.currentMembers}</span>
                                            <span className="font-semibold">/ {g.maxMembers} Members</span>
                                        </div>

                                        <button 
                                            onClick={() => navigate(`/community/${branchId}/groups/${g.id}`)}
                                            className="bg-neutral-900 hover:bg-neutral-800 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all shadow-sm"
                                        >
                                            {g.isPublic ? 'Enter Group' : 'Request Join'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-2 py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                            <FiUsers className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                            <h3 className="text-neutral-600 font-black uppercase tracking-wider text-sm">No groups found</h3>
                            <p className="text-neutral-400 text-xs mt-1">Try modifying your search or filter tags.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Group Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
                            <h2 className="text-lg font-black text-neutral-950 uppercase tracking-wide flex items-center gap-2">
                                <FiPlus className="text-[#16a085] w-5 h-5" /> CREATE SUB-GROUP
                            </h2>
                            <button onClick={() => setShowCreateModal(false)} className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                                <FiX className="w-4 h-4 text-neutral-600" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateGroup} className="p-6 overflow-y-auto space-y-4 flex-1">
                            {/* Group Name */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Group Name (Max 50 chars)</label>
                                <input
                                    type="text"
                                    maxLength={50}
                                    required
                                    value={formName}
                                    onChange={(e) => setFormName(e.target.value)}
                                    placeholder="e.g. Unity developers India"
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Description (Max 200 chars)</label>
                                <textarea
                                    maxLength={200}
                                    rows={3}
                                    value={formDesc}
                                    onChange={(e) => setFormDesc(e.target.value)}
                                    placeholder="Provide a focused context for collaboration..."
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all resize-none"
                                />
                            </div>

                            {/* Cover Image URL */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Cover Image URL (Optional)</label>
                                <input
                                    type="url"
                                    value={formCover}
                                    onChange={(e) => setFormCover(e.target.value)}
                                    placeholder="https://images.unsplash.com/..."
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all"
                                />
                            </div>

                            {/* Multi-select Tag Taxonomy */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-2">Topic Tags</label>
                                <div className="flex flex-wrap gap-1.5">
                                    {branch.tags.map(tag => {
                                        const isSelected = formTags.includes(tag);
                                        return (
                                            <button
                                                key={tag}
                                                type="button"
                                                onClick={() => toggleFormTag(tag)}
                                                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${
                                                    isSelected
                                                    ? 'bg-neutral-900 border-neutral-900 text-white'
                                                    : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-400'
                                                }`}
                                            >
                                                {tag}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Public/Private Toggle & Max Members */}
                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Access Type</label>
                                    <select
                                        value={formPublic ? 'public' : 'private'}
                                        onChange={(e) => setFormPublic(e.target.value === 'public')}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                                    >
                                        <option value="public">🌐 Public (Join Instantly)</option>
                                        <option value="private">🔒 Private (Join Request)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Max Member Count (10-500)</label>
                                    <input
                                        type="number"
                                        min={10}
                                        max={500}
                                        value={formMaxMembers}
                                        onChange={(e) => setFormMaxMembers(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-sm font-semibold"
                                    />
                                </div>
                            </div>

                            {/* Form submit */}
                            <div className="pt-4 border-t border-neutral-100 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex-1 py-3 border border-neutral-200 text-neutral-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-neutral-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 bg-neutral-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-neutral-800 transition-colors shadow-md"
                                >
                                    Create Group
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
