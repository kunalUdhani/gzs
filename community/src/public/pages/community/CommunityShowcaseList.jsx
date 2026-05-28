import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
    FiImage, FiVideo, FiMusic, FiAward, FiHeart, FiShare2, FiBookmark, 
    FiMessageCircle, FiSearch, FiSliders, FiPlus, FiX, FiCheck, FiArrowLeft, FiStar 
} from 'react-icons/fi';

const BRANCH_TAXONOMY = {
    dev: {
        title: 'Game Creation & Dev',
        color: 'from-blue-600 to-indigo-700',
        skills: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Godot', 'Level Design', 'VFX', '3D Modeling']
    },
    esports: {
        title: 'Esports & Performance',
        color: 'from-[#e53935] to-[#b71c1c]',
        skills: ['Valorant', 'Apex Legends', 'CS2', 'League of Legends', 'Dota 2', 'Aim Training', 'Callouts']
    },
    art: {
        title: 'Art & Visuals',
        color: 'from-pink-600 to-rose-800',
        skills: ['Concept Art', 'Blender', 'Photoshop', 'VFX', 'UI/UX Design', '3D Sculpting', 'Anatomy']
    },
    writing: {
        title: 'Writing & Narrative',
        color: 'from-amber-600 to-orange-800',
        skills: ['Lore Design', 'Quest Writing', 'Dialogue Design', 'Novel Writing', 'Worldbuilding']
    },
    audio: {
        title: 'Music & Audio',
        color: 'from-cyan-600 to-blue-800',
        skills: ['Foley', 'Sound FX', 'Orchestration', 'Ableton', 'Voice Acting', 'Synthesizers']
    },
    content: {
        title: 'Content & Media',
        color: 'from-purple-600 to-indigo-850',
        skills: ['OBS Studio', 'Video Editing', 'Premiere Pro', 'Thumbnail Art', 'Twitch Extensions']
    },
    business: {
        title: 'Business & Ops',
        color: 'from-emerald-600 to-teal-800',
        skills: ['Finance', 'Business Pitching', 'PR & Marketing', 'Publishing', 'Steam API']
    }
};

const INITIAL_SHOWCASES = [
    {
        id: 'showcase-1',
        branchId: 'dev',
        title: 'Procedural Ruin Generator (Unity URP)',
        description: 'A tool built inside Unity URP using C# and compute shaders to dynamically generate customizable ancient ruins based on terrain slopes. Exportable to static meshes.',
        mediaType: 'image',
        mediaUrls: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600'],
        skills: ['Unity', 'C#', '3D Modeling'],
        author: {
            name: 'Kunal Udhani',
            avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kunal',
            verified: true,
            topSkills: ['Unity', 'Compute Shaders']
        },
        likes: 124,
        comments: [
            { author: 'Aravind K', text: 'This looks incredibly clean! Any plans to release this on the asset store?' }
        ],
        shares: 12,
        savesCount: 45,
        isSaved: false,
        featured: true,
        createdAt: '2026-05-27',
        timeRange: 'this week'
    },
    {
        id: 'showcase-2',
        branchId: 'dev',
        title: 'Cyberpunk Alleyway - Blender Blockout to Unreal Engine 5',
        description: 'Voxel blockout done in Blender, imported into Unreal Engine 5. Spent 12 hours dialing in the volumetric lighting, Nanite meshes, and local mist emitters.',
        mediaType: 'video',
        mediaUrls: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'],
        skills: ['Unreal Engine', '3D Modeling', 'VFX'],
        author: {
            name: 'Elena Rostova',
            avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=elena',
            verified: true,
            topSkills: ['UE5 Lighting', 'Environment Art']
        },
        likes: 89,
        comments: [],
        shares: 6,
        savesCount: 19,
        isSaved: false,
        featured: false,
        createdAt: '2026-05-26',
        timeRange: 'this week'
    },
    // Esports Showcase
    {
        id: 'esports-showcase-1',
        branchId: 'esports',
        title: 'Immortal Rank Rank-Up Ace & Strategy Clutch',
        description: 'VOD of my 1v5 clutch on Valorant during the immortal rank qualifiers. Used strategic sound cues, wallbang alignments, and high headshot percentage.',
        mediaType: 'video',
        mediaUrls: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'],
        skills: ['Valorant', 'Aim Training'],
        author: {
            name: 'ViperPro',
            avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=viper',
            verified: true,
            topSkills: ['Valorant', 'Clutch plays']
        },
        likes: 215,
        comments: [
            { author: 'Kunal Udhani', text: 'Insane mechanical control on the third kill!' }
        ],
        shares: 24,
        savesCount: 68,
        isSaved: false,
        featured: true,
        createdAt: '2026-05-28',
        timeRange: 'today'
    },
    // Art Showcase
    {
        id: 'art-showcase-1',
        branchId: 'art',
        title: 'Sci-Fi Hoverbike Concept Model',
        description: 'Voxel texturing & subdivision surfacing on a heavy cyberpunk hoverbike concept model. Completed in Blender and Substance Painter.',
        mediaType: 'image',
        mediaUrls: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600'],
        skills: ['Concept Art', 'Blender', '3D Sculpting'],
        author: {
            name: 'VoxelArtist',
            avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=voxel',
            verified: true,
            topSkills: ['3D Hard Surface', 'Texturing']
        },
        likes: 143,
        comments: [],
        shares: 8,
        savesCount: 37,
        isSaved: false,
        featured: false,
        createdAt: '2026-05-27',
        timeRange: 'this week'
    },
    // Writing Showcase
    {
        id: 'writing-showcase-1',
        branchId: 'writing',
        title: 'Project Phobos: Interactive Lore Wiki & Narrative Bible',
        description: 'Complete narrative bible breakdown for GZS Horror Jam team. Contains timeline, dialogues scripts, player choices branches, and detailed character bios.',
        mediaType: 'image',
        mediaUrls: ['https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600'],
        skills: ['Lore Design', 'Worldbuilding', 'Dialogue Design'],
        author: {
            name: 'LoreWeaver',
            avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=lore',
            verified: true,
            topSkills: ['Worldbuilding', 'Screenwriting']
        },
        likes: 92,
        comments: [
            { author: 'Sarah Miller', text: 'This lore is incredibly deep. Faction profiles are outstanding!' }
        ],
        shares: 11,
        savesCount: 42,
        isSaved: false,
        featured: true,
        createdAt: '2026-05-28',
        timeRange: 'today'
    },
    // Audio Showcase
    {
        id: 'audio-showcase-1',
        branchId: 'audio',
        title: 'Retro Synthwave Cinematic Soundtrack (Ableton)',
        description: 'A 3-minute original synthwave ambient theme designed for futuristic racing game menus. Built with hardware modular synthesizers and mixed in Ableton.',
        mediaType: 'audio',
        mediaUrls: ['https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=600'],
        skills: ['Orchestration', 'Ableton', 'Synthesizers'],
        author: {
            name: 'SynthHobbyist',
            avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=synth',
            verified: true,
            topSkills: ['Ableton Live', 'Sound Design']
        },
        likes: 67,
        comments: [],
        shares: 5,
        savesCount: 18,
        isSaved: false,
        featured: false,
        createdAt: '2026-05-26',
        timeRange: 'this week'
    }
];

export default function CommunityShowcaseList({ hideHero }) {
    const { branchId } = useParams();
    const branch = BRANCH_TAXONOMY[branchId] || BRANCH_TAXONOMY.dev;

    const [showcases, setShowcases] = useState(INITIAL_SHOWCASES);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('trending'); // trending, latest, saved
    const [filterMediaType, setFilterMediaType] = useState('all'); // all, image, video, audio
    const [filterSkill, setFilterSkill] = useState('');
    const [verifiedOnly, setVerifiedOnly] = useState(false);
    const [timeRange, setTimeRange] = useState('all'); // today, this week, this month, all

    // Expand comment states
    const [activeCommentPostId, setActiveCommentPostId] = useState(null);
    const [commentInput, setCommentInput] = useState('');

    // Modal creation states
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [formTitle, setFormTitle] = useState('');
    const [formDesc, setFormDesc] = useState('');
    const [formMediaType, setFormMediaType] = useState('image');
    const [formMediaUrl, setFormMediaUrl] = useState('');
    const [formSkills, setFormSkills] = useState([]);

    const handleCreateShowcase = (e) => {
        e.preventDefault();
        if (formTitle.length > 80) return alert("Title must be under 80 characters.");
        if (formDesc.length > 500) return alert("Description must be under 500 characters.");

        const newPost = {
            id: 'showcase-' + Date.now(),
            branchId,
            title: formTitle,
            description: formDesc,
            mediaType: formMediaType,
            mediaUrls: formMediaUrl ? [formMediaUrl] : ['https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600'],
            skills: formSkills,
            author: {
                name: 'You (Certified Member)',
                avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=you',
                verified: true,
                topSkills: formSkills.slice(0, 2)
            },
            likes: 1,
            comments: [],
            shares: 0,
            savesCount: 0,
            isSaved: false,
            featured: false,
            createdAt: new Date().toISOString().split('T')[0],
            timeRange: 'today'
        };

        setShowcases([newPost, ...showcases]);
        setShowCreateModal(false);
        setFormTitle('');
        setFormDesc('');
        setFormMediaUrl('');
        setFormSkills([]);
    };

    const handleLike = (id) => {
        setShowcases(showcases.map(s => {
            if (s.id === id) {
                const liked = s.isLiked;
                return {
                    ...s,
                    likes: liked ? s.likes - 1 : s.likes + 1,
                    isLiked: !liked
                };
            }
            return s;
        }));
    };

    const handleSavePortfolio = (id) => {
        setShowcases(showcases.map(s => {
            if (s.id === id) {
                const saved = s.isSaved;
                return {
                    ...s,
                    savesCount: saved ? s.savesCount - 1 : s.savesCount + 1,
                    isSaved: !saved
                };
            }
            return s;
        }));
    };

    const handleAddComment = (e, id) => {
        e.preventDefault();
        if (!commentInput.trim()) return;

        setShowcases(showcases.map(s => {
            if (s.id === id) {
                return {
                    ...s,
                    comments: [...s.comments, { author: 'You', text: commentInput }]
                };
            }
            return s;
        }));
        setCommentInput('');
    };

    const toggleFormSkill = (skill) => {
        if (formSkills.includes(skill)) {
            setFormSkills(formSkills.filter(s => s !== skill));
        } else {
            setFormSkills([...formSkills, skill]);
        }
    };

    // Filter Logic
    const branchPosts = showcases.filter(s => s.branchId === branchId);

    const filteredShowcases = branchPosts.filter(s => {
        const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) || 
                              s.description.toLowerCase().includes(search.toLowerCase());
        const matchesMediaType = filterMediaType === 'all' ? true : s.mediaType === filterMediaType;
        const matchesSkill = filterSkill ? s.skills.includes(filterSkill) : true;
        const matchesVerified = verifiedOnly ? s.author.verified : true;
        const matchesTime = timeRange === 'all' ? true : s.timeRange === timeRange;

        return matchesSearch && matchesMediaType && matchesSkill && matchesVerified && matchesTime;
    });

    // Sort Logic
    const sortedShowcases = [...filteredShowcases].sort((a, b) => {
        if (sortBy === 'trending') return (b.likes + b.savesCount) - (a.likes + a.savesCount);
        if (sortBy === 'saved') return b.savesCount - a.savesCount;
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return (
        <div className={hideHero ? "w-full" : "flex flex-col h-full bg-[#f7f9fc] overflow-y-auto"}>
            {/* Header */}
            {!hideHero ? (
                <div className={`relative px-8 py-10 shrink-0 bg-gradient-to-r ${branch.color} text-white`}>
                    <div className="absolute inset-0 bg-black/10 mix-blend-multiply"></div>
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div>
                            <Link to={`/community/${branchId}`} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white/80 hover:text-white mb-4 transition-colors">
                                <FiArrowLeft className="w-4 h-4" /> Back to Branch
                            </Link>
                            <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">SHOWCASE GALLERY</h1>
                            <p className="text-white/80 font-medium text-sm md:text-base">
                                The creative heartbeat of {branch.title}. Curated professional accomplishments and art showcase posts.
                            </p>
                        </div>
                        <button 
                            onClick={() => setShowCreateModal(true)}
                            className="bg-white text-neutral-900 shadow-lg font-black uppercase tracking-widest text-xs px-6 py-3 rounded-xl hover:scale-105 transition-transform flex items-center gap-2"
                        >
                            <FiPlus className="w-4 h-4" /> Post Work
                        </button>
                    </div>
                </div>
            ) : (
                <div className="px-6 md:px-8 pt-6 flex justify-between items-center max-w-4xl w-full mx-auto">
                    <div>
                        <h2 className="text-base font-black text-neutral-900 tracking-tight uppercase">SHOWCASE GALLERY ({sortedShowcases.length})</h2>
                        <p className="text-[10px] text-neutral-450 font-black uppercase tracking-wider mt-0.5">Verified member portfolio & work showcases</p>
                    </div>
                    <button 
                        onClick={() => setShowCreateModal(true)}
                        className="bg-neutral-900 text-white shadow-sm font-black uppercase tracking-widest text-[9px] px-4 py-2.5 rounded-xl hover:bg-neutral-850 transition-colors flex items-center gap-1.5"
                    >
                        <FiPlus className="w-3.5 h-3.5" /> Post Work
                    </button>
                </div>
            )}

            {/* Filter controls */}
            <div className="p-6 md:p-8 max-w-4xl w-full mx-auto space-y-6">
                
                {/* Search & Basic Filters */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded-2xl border border-neutral-200/80 shadow-sm">
                    {/* Search */}
                    <div className="relative group">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-[#16a085] transition-colors" />
                        <input
                            type="text"
                            placeholder="Search showcase feed..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all"
                        />
                    </div>

                    {/* Quick Sort Tabs */}
                    <div className="flex items-center gap-2 overflow-x-auto py-1 justify-end">
                        {[
                            { id: 'trending', label: 'Trending' },
                            { id: 'latest', label: 'Latest' },
                            { id: 'saved', label: 'Saved' }
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setSortBy(tab.id)}
                                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${
                                    sortBy === tab.id
                                    ? 'bg-neutral-900 border-neutral-900 text-white shadow-md'
                                    : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-400 hover:text-neutral-800'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Advanced Filters */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-neutral-200/80 shadow-sm text-xs font-bold text-neutral-500">
                    {/* Media Type */}
                    <div>
                        <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest mb-1">Media Type</span>
                        <select
                            value={filterMediaType}
                            onChange={(e) => setFilterMediaType(e.target.value)}
                            className="w-full px-2.5 py-2 bg-neutral-50 border border-neutral-200 outline-none rounded-lg cursor-pointer text-[10px] font-black uppercase tracking-wider"
                        >
                            <option value="all">All Media</option>
                            <option value="image">Images</option>
                            <option value="video">Videos</option>
                            <option value="audio">Audio Tracks</option>
                        </select>
                    </div>

                    {/* Skill filter */}
                    <div>
                        <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest mb-1">Skill Filter</span>
                        <select
                            value={filterSkill}
                            onChange={(e) => setFilterSkill(e.target.value)}
                            className="w-full px-2.5 py-2 bg-neutral-50 border border-neutral-200 outline-none rounded-lg cursor-pointer text-[10px] font-black uppercase tracking-wider"
                        >
                            <option value="">All Skills</option>
                            {branch.skills.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>

                    {/* Time Range */}
                    <div>
                        <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest mb-1">Time Range</span>
                        <select
                            value={timeRange}
                            onChange={(e) => setTimeRange(e.target.value)}
                            className="w-full px-2.5 py-2 bg-neutral-50 border border-neutral-200 outline-none rounded-lg cursor-pointer text-[10px] font-black uppercase tracking-wider"
                        >
                            <option value="all">All Time</option>
                            <option value="today">Today</option>
                            <option value="this week">This Week</option>
                        </select>
                    </div>

                    {/* Verified Toggle */}
                    <div className="flex flex-col justify-end pt-1">
                        <button
                            onClick={() => setVerifiedOnly(!verifiedOnly)}
                            className={`w-full py-2 border rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                                verifiedOnly
                                ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                                : 'bg-neutral-50 border-neutral-200 hover:border-neutral-450 hover:bg-neutral-100 text-neutral-600'
                            }`}
                        >
                            Verified Creators Only
                        </button>
                    </div>
                </div>

                {/* Showcases Feed Feed */}
                <div className="space-y-6">
                    {sortedShowcases.length > 0 ? (
                        sortedShowcases.map(s => (
                            <div 
                                key={s.id}
                                className="bg-white border border-neutral-200/80 rounded-3xl overflow-hidden shadow-sm hover:border-neutral-300 transition-colors relative"
                            >
                                {/* Featured Gold Badge */}
                                {s.featured && (
                                    <div className="bg-amber-400 text-neutral-950 text-[9px] font-black uppercase tracking-widest px-4 py-1.5 flex items-center justify-center gap-1">
                                        <FiAward className="w-3.5 h-3.5" /> Curated Weekly Showcase Highlight (+250 XP)
                                    </div>
                                )}

                                {/* Author Card Header */}
                                <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
                                    <div className="flex items-center gap-3">
                                        <img src={s.author.avatar} alt="avatar" className="w-10 h-10 rounded-full border border-neutral-200 shrink-0 bg-neutral-100" />
                                        <div>
                                            <div className="flex items-center gap-1.5">
                                                <h3 className="font-bold text-neutral-900 text-sm">{s.author.name}</h3>
                                                {s.author.verified && (
                                                    <span className="bg-blue-500 text-white text-[7px] font-black uppercase tracking-widest px-1 py-0.5 rounded shadow-sm">
                                                        ✓ Verified
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">
                                                Top Skills: <span className="text-neutral-600 font-bold">{s.author.topSkills.join(' • ')}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="text-[10px] text-neutral-400 font-semibold">{s.createdAt}</div>
                                </div>

                                {/* Media Canvas */}
                                <div className="aspect-video w-full bg-neutral-950 overflow-hidden relative group">
                                    <img src={s.mediaUrls[0]} alt={s.title} className="w-full h-full object-cover group-hover:scale-101 transition-all duration-300" />
                                    {s.mediaType === 'video' && (
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                                            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 shadow-xl">
                                                <FiVideo className="w-6 h-6 text-white" />
                                            </div>
                                        </div>
                                    )}
                                    {s.mediaType === 'audio' && (
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                                            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 shadow-xl">
                                                <FiMusic className="w-6 h-6 text-white" />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Post details */}
                                <div className="p-6 space-y-4">
                                    <div>
                                        <h2 className="text-lg font-black text-neutral-900 tracking-tight">{s.title}</h2>
                                        <p className="text-xs text-neutral-600 font-medium leading-relaxed mt-2">
                                            {s.description}
                                        </p>
                                    </div>

                                    {/* Skills taxonomy mapping */}
                                    <div className="flex flex-wrap gap-1.5 border-t border-neutral-100 pt-4">
                                        {s.skills.map(tag => (
                                            <span key={tag} className="bg-neutral-100 text-neutral-600 text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border border-neutral-200">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Interaction Row */}
                                    <div className="flex justify-between items-center border-t border-neutral-100 pt-4 mt-2">
                                        <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-neutral-500">
                                            <button 
                                                onClick={() => handleLike(s.id)}
                                                className={`flex items-center gap-1.5 transition-colors ${s.isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
                                            >
                                                <FiHeart className={`w-4 h-4 ${s.isLiked ? 'fill-red-500' : ''}`} /> {s.likes}
                                            </button>

                                            <button 
                                                onClick={() => setActiveCommentPostId(activeCommentPostId === s.id ? null : s.id)}
                                                className="flex items-center gap-1.5 hover:text-blue-600 transition-colors"
                                            >
                                                <FiMessageCircle className="w-4 h-4" /> {s.comments.length}
                                            </button>

                                            <button className="flex items-center gap-1.5 hover:text-green-600 transition-colors">
                                                <FiShare2 className="w-4 h-4" /> {s.shares}
                                            </button>
                                        </div>

                                        <button 
                                            onClick={() => handleSavePortfolio(s.id)}
                                            className={`text-[9px] font-black uppercase tracking-widest px-3.5 py-2 rounded-xl transition-all border flex items-center gap-1.5 ${
                                                s.isSaved 
                                                ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                                                : 'bg-white border-neutral-200 hover:border-neutral-400 text-neutral-700'
                                            }`}
                                        >
                                            <FiBookmark className="w-3.5 h-3.5" /> 
                                            {s.isSaved ? 'Saved to Portfolio' : 'Save to Portfolio'}
                                        </button>
                                    </div>
                                </div>

                                {/* Comments Section */}
                                {activeCommentPostId === s.id && (
                                    <div className="bg-neutral-50 p-6 border-t border-neutral-100 space-y-4">
                                        <h4 className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Feed Discussion</h4>
                                        <div className="space-y-3">
                                            {s.comments.map((com, index) => (
                                                <div key={index} className="text-xs bg-white border border-neutral-200 p-3 rounded-xl shadow-sm">
                                                    <span className="font-bold text-neutral-800">{com.author}:</span>
                                                    <span className="text-neutral-600 ml-1.5 font-medium leading-relaxed">{com.text}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <form onSubmit={(e) => handleAddComment(e, s.id)} className="flex gap-2">
                                            <input
                                                type="text"
                                                required
                                                value={commentInput}
                                                onChange={(e) => setCommentInput(e.target.value)}
                                                placeholder="Write a comment..."
                                                className="flex-1 px-4 py-2 bg-white border border-neutral-200 outline-none rounded-xl text-xs font-semibold"
                                            />
                                            <button type="submit" className="bg-neutral-900 hover:bg-neutral-800 text-white text-[10px] font-black uppercase tracking-widest px-4 rounded-xl shadow-sm">Post</button>
                                        </form>
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                            <FiImage className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                            <h4 className="text-neutral-500 font-black uppercase tracking-wider text-sm">No showcase work found</h4>
                            <p className="text-neutral-400 text-xs mt-1">Be the first to share your project or portfolio work!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Post Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
                            <h2 className="text-lg font-black text-neutral-950 uppercase tracking-wide flex items-center gap-2">
                                <FiPlus className="text-[#16a085] w-5 h-5" /> POST SHOWCASE WORK
                            </h2>
                            <button onClick={() => setShowCreateModal(false)} className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                                <FiX className="w-4 h-4 text-neutral-600" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateShowcase} className="p-6 overflow-y-auto space-y-4 flex-1">
                            {/* Title (80 max) */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Showcase Title (Max 80 chars)</label>
                                <input
                                    type="text"
                                    maxLength={80}
                                    required
                                    value={formTitle}
                                    onChange={(e) => setFormTitle(e.target.value)}
                                    placeholder="e.g. Procedural Terrain Generator"
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all"
                                />
                            </div>

                            {/* Description (500 max) */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Description (Max 500 chars)</label>
                                <textarea
                                    required
                                    maxLength={500}
                                    rows={4}
                                    value={formDesc}
                                    onChange={(e) => setFormDesc(e.target.value)}
                                    placeholder="Provide detailed project overview, techniques, and tool stack used..."
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all resize-none"
                                />
                            </div>

                            {/* Media Type & URL */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Media Format</label>
                                    <select
                                        value={formMediaType}
                                        onChange={(e) => setFormMediaType(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                                    >
                                        <option value="image">🖼️ Image Upload Link</option>
                                        <option value="video">🎥 YouTube / Video Link</option>
                                        <option value="audio">🎵 SoundCloud / Audio Link</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Media URL</label>
                                    <input
                                        type="url"
                                        required
                                        value={formMediaUrl}
                                        onChange={(e) => setFormMediaUrl(e.target.value)}
                                        placeholder="https://images.unsplash.com/..."
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] outline-none rounded-xl text-xs font-bold transition-all"
                                    />
                                </div>
                            </div>

                            {/* Skills taxonomy tags */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-2">Linked Skill Tags</label>
                                <div className="flex flex-wrap gap-1.5">
                                    {branch.skills.map(skill => {
                                        const isSelected = formSkills.includes(skill);
                                        return (
                                            <button
                                                key={skill}
                                                type="button"
                                                onClick={() => toggleFormSkill(skill)}
                                                className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${
                                                    isSelected
                                                    ? 'bg-neutral-900 border-neutral-900 text-white'
                                                    : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-400'
                                                }`}
                                            >
                                                {skill}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Submit */}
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
                                    Share Showcase
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
