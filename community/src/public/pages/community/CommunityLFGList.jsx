import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
    FiStar, FiSearch, FiPlus, FiClock, FiGlobe, FiMapPin, FiMail, 
    FiMessageSquare, FiTrendingUp, FiX, FiCheck, FiFilter, FiUser, FiArrowLeft 
} from 'react-icons/fi';

const BRANCH_TAXONOMY = {
    dev: {
        title: 'Game Creation & Dev',
        color: 'from-blue-600 to-indigo-700',
        intents: [
            'Find co-developers for projects',
            'Game jam teammate search',
            'Startup ideas / co-founder search',
            'Freelance/Contract help'
        ],
        skills: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Godot', 'Level Design', 'Git', '3D Modeling']
    },
    esports: {
        title: 'Esports & Performance',
        color: 'from-[#e53935] to-[#b71c1c]',
        intents: [
            'Find ranked teammates',
            'Tournament squads recruiting',
            'Scrimmage partners (Scrims)',
            'Seeking coaches or analysts'
        ],
        skills: ['Valorant', 'Apex Legends', 'CS2', 'League of Legends', 'Dota 2', 'Overwatch', 'Fighting Games']
    },
    art: {
        title: 'Art & Visuals',
        color: 'from-pink-600 to-rose-800',
        intents: [
            'Commission requests',
            'Collaboration offers',
            'Seeking feedback partners'
        ],
        skills: ['Concept Art', 'Blender', 'Photoshop', 'VFX', 'UI/UX Design', '3D Sculpting', 'Substance Painter']
    },
    writing: {
        title: 'Writing & Narrative',
        color: 'from-amber-600 to-orange-800',
        intents: [
            'Co-author requests',
            'Narrative feedback exchange',
            'Worldbuilding collaborators'
        ],
        skills: ['Lore Design', 'Quest Writing', 'Dialogue Design', 'Novel Writing', 'Proofreading']
    },
    audio: {
        title: 'Music & Audio',
        color: 'from-cyan-600 to-blue-800',
        intents: [
            'Seeking composers',
            'Seeking voice actors',
            'Seeking sound designers'
        ],
        skills: ['Foley', 'Sound FX', 'Orchestration', 'Ableton', 'Pro Tools', 'Voice Acting']
    },
    content: {
        title: 'Content & Media',
        color: 'from-purple-600 to-indigo-850',
        intents: [
            'Collab partner requests',
            'Co-streaming proposals',
            'Production help'
        ],
        skills: ['OBS Studio', 'Video Editing', 'Premiere Pro', 'DaVinci Resolve', 'Thumbnails', 'Twitch API']
    },
    business: {
        title: 'Business & Ops',
        color: 'from-emerald-600 to-teal-800',
        intents: [
            'Seeking co-founders',
            'Seeking advisors',
            'Seeking investors'
        ],
        skills: ['Finance', 'Business Pitching', 'PR & Marketing', 'Publishing', 'Steam Publishing']
    },
    general: {
        title: 'General Domain',
        color: 'from-neutral-700 to-neutral-900',
        intents: [
            'Friendly casual play session',
            'General learning buddy'
        ],
        skills: ['General', 'Hardware Help']
    },
    newcomers: {
        title: 'Newcomers Hub',
        color: 'from-indigo-600 to-violet-850',
        intents: [
            'Study partner / beginner guide',
            'Casual playing buddy'
        ],
        skills: ['General Onboarding']
    }
};

const INITIAL_POSTS = [
    // Dev LFG
    {
        id: 'dev-post-1',
        branchId: 'dev',
        user: { name: 'Kunal Udhani', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kunal' },
        goalType: 'Game jam teammate search',
        skills: ['Unreal Engine', 'C++', 'Level Design'],
        description: 'Seeking a seasoned level designer and C++ programmer for the upcoming Epic Spooky Jam. Let’s build something atmospheric and optimized.',
        availability: 'This weekend',
        platformTimezone: 'PC / IST (GMT+5:30)',
        autoExpire: true,
        contactPreference: 'DM on platform',
        createdAt: '2026-05-27'
    },
    {
        id: 'dev-post-2',
        branchId: 'dev',
        user: { name: 'Sarah Miller', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=sarah' },
        goalType: 'Find co-developers for projects',
        skills: ['Unity', 'C#'],
        description: 'Working on a retro 2D pixel platformer. Need a gameplay programmer to assist with enemy AI behaviors and grid-based level editor.',
        availability: 'Ongoing',
        platformTimezone: 'PC / EST (GMT-5)',
        autoExpire: false,
        contactPreference: 'External contact',
        createdAt: '2026-05-26'
    },
    // Esports LFG
    {
        id: 'esports-post-1',
        branchId: 'esports',
        user: { name: 'ViperPro', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=viper' },
        goalType: 'Find ranked teammates',
        skills: ['Valorant'],
        description: 'Need a solid Sentinel to complete our Immortal tier team for tonight’s premier match queue. Comm-heavy, positive vibes only.',
        availability: 'This weekend',
        platformTimezone: 'PC / CET (GMT+1)',
        autoExpire: true,
        contactPreference: 'DM on platform',
        esportsSpecific: {
            rankRequirement: 'Immortal 1+',
            gameTitle: 'Valorant',
            platform: 'PC',
            voiceChatRequired: 'yes',
            scrimType: 'tournament prep'
        },
        createdAt: '2026-05-28'
    },
    // Art LFG
    {
        id: 'art-post-1',
        branchId: 'art',
        user: { name: 'VoxelArtist', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=voxel' },
        goalType: 'Collaboration offers',
        skills: ['Blender', '3D Sculpting'],
        description: 'Looking to collaborate with a game programmer or animator. I build 3D sci-fi vehicle and weapon models. Check out my GZS portfolio!',
        availability: 'Ongoing',
        platformTimezone: 'PC / GMT+0',
        autoExpire: false,
        contactPreference: 'DM on platform',
        createdAt: '2026-05-27'
    },
    // Writing LFG
    {
        id: 'writing-post-1',
        branchId: 'writing',
        user: { name: 'LoreWeaver', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=lore' },
        goalType: 'Worldbuilding collaborators',
        skills: ['Lore Design', 'Worldbuilding'],
        description: 'Building a dark fantasy interactive fiction world. Need a partner to help flesh out faction hierarchies, magical systems, and timeline lore.',
        availability: 'This week',
        platformTimezone: 'PC / EST (GMT-5)',
        autoExpire: true,
        contactPreference: 'DM on platform',
        createdAt: '2026-05-28'
    },
    // Audio LFG
    {
        id: 'audio-post-1',
        branchId: 'audio',
        user: { name: 'FoleyMaster', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=foley' },
        goalType: 'Seeking sound designers',
        skills: ['Foley', 'Sound FX'],
        description: 'Creating a horror shooter demo. Need a sound designer skilled in recording realistic organic squishes, footsteps, and gun reloads.',
        availability: 'Ongoing',
        platformTimezone: 'PC / IST (GMT+5:30)',
        autoExpire: false,
        contactPreference: 'DM on platform',
        createdAt: '2026-05-26'
    },
    // Content LFG
    {
        id: 'content-post-1',
        branchId: 'content',
        user: { name: 'TwitchQueen', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=queen' },
        goalType: 'Co-streaming proposals',
        skills: ['OBS Studio', 'Twitch API'],
        description: 'Collab request: Hosting a joint stream of the GZS community indie game playtest session this Friday. Looking for 2 active co-streamers.',
        availability: 'This week',
        platformTimezone: 'PC / PST (GMT-8)',
        autoExpire: true,
        contactPreference: 'External contact',
        createdAt: '2026-05-27'
    },
    // Business LFG
    {
        id: 'business-post-1',
        branchId: 'business',
        user: { name: 'IncubatorGuy', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=incubator' },
        goalType: 'Seeking co-founders',
        skills: ['Finance', 'Business Pitching'],
        description: 'Building a new indie publishing agency focused on the South Asian gaming market. Seeking a co-founder with a legal or operations background.',
        availability: 'Ongoing',
        platformTimezone: 'PC / IST (GMT+5:30)',
        autoExpire: false,
        contactPreference: 'DM on platform',
        createdAt: '2026-05-25'
    }
];

export default function CommunityLFGList({ hideHero }) {
    const { branchId } = useParams();
    const branch = BRANCH_TAXONOMY[branchId] || BRANCH_TAXONOMY.dev;

    const [posts, setPosts] = useState(INITIAL_POSTS);
    const [search, setSearch] = useState('');
    const [selectedGoal, setSelectedGoal] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Form states
    const [formGoal, setFormGoal] = useState(branch.intents[0] || '');
    const [formSkills, setFormSkills] = useState([]);
    const [formDesc, setFormDesc] = useState('');
    const [formAvailability, setFormAvailability] = useState('This week');
    const [formPlatformTimezone, setFormPlatformTimezone] = useState('PC / IST (GMT+5:30)');
    const [formAutoExpire, setFormAutoExpire] = useState(true);
    const [formContact, setFormContact] = useState('DM on platform');

    // Esports-specific form states
    const [formRank, setFormRank] = useState('Diamond+');
    const [formGame, setFormGame] = useState('Valorant');
    const [formEsportsPlatform, setFormEsportsPlatform] = useState('PC');
    const [formVoice, setFormVoice] = useState('yes');
    const [formScrim, setFormScrim] = useState('tournament prep');

    const handleCreatePost = (e) => {
        e.preventDefault();
        if (formDesc.length > 300) return alert("Description must be under 300 characters.");

        const isEsports = branchId === 'esports';
        const newPost = {
            id: 'post-' + Date.now(),
            branchId,
            user: { name: 'You (Certified Member)', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=you' },
            goalType: formGoal,
            skills: formSkills,
            description: formDesc,
            availability: formAvailability,
            platformTimezone: formPlatformTimezone,
            autoExpire: formAutoExpire,
            contactPreference: formContact,
            createdAt: new Date().toISOString().split('T')[0],
            ...(isEsports && {
                esportsSpecific: {
                    rankRequirement: formRank,
                    gameTitle: formGame,
                    platform: formEsportsPlatform,
                    voiceChatRequired: formVoice,
                    scrimType: formScrim
                }
            })
        };

        setPosts([newPost, ...posts]);
        setShowCreateModal(false);

        // Reset
        setFormSkills([]);
        setFormDesc('');
    };

    const toggleFormSkill = (skill) => {
        if (formSkills.includes(skill)) {
            setFormSkills(formSkills.filter(s => s !== skill));
        } else {
            setFormSkills([...formSkills, skill]);
        }
    };

    // Filter current branch posts
    const branchPosts = posts.filter(p => p.branchId === branchId);

    const filteredPosts = branchPosts.filter(p => {
        const matchesSearch = p.description.toLowerCase().includes(search.toLowerCase()) ||
                              p.goalType.toLowerCase().includes(search.toLowerCase());
        const matchesGoal = selectedGoal ? p.goalType === selectedGoal : true;
        return matchesSearch && matchesGoal;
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
                            <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">LFG COLLAB BOARD</h1>
                            <p className="text-white/80 font-medium text-sm md:text-base">
                                Looking-for-group, squad recruiting, and professional collaboration matching for {branch.title}.
                            </p>
                        </div>
                        <button 
                            onClick={() => setShowCreateModal(true)}
                            className="bg-white text-neutral-900 shadow-lg font-black uppercase tracking-widest text-xs px-6 py-3 rounded-xl hover:scale-105 transition-transform flex items-center gap-2"
                        >
                            <FiPlus className="w-4 h-4" /> Create LFG Post
                        </button>
                    </div>
                </div>
            ) : (
                <div className="px-6 md:px-8 pt-6 flex justify-between items-center max-w-6xl w-full mx-auto">
                    <div>
                        <h2 className="text-base font-black text-neutral-900 tracking-tight uppercase">LFG COLLAB BOARD ({filteredPosts.length})</h2>
                        <p className="text-[10px] text-neutral-450 font-black uppercase tracking-wider mt-0.5">Teammates & collaborator matching</p>
                    </div>
                    <button 
                        onClick={() => setShowCreateModal(true)}
                        className="bg-neutral-900 text-white shadow-sm font-black uppercase tracking-widest text-[9px] px-4 py-2.5 rounded-xl hover:bg-neutral-850 transition-colors flex items-center gap-1.5"
                    >
                        <FiPlus className="w-3.5 h-3.5" /> Create LFG Post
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
                            placeholder="Search board requests..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all"
                        />
                    </div>

                    {/* Intent Filter */}
                    <div className="relative w-full md:w-64">
                        <select
                            value={selectedGoal}
                            onChange={(e) => setSelectedGoal(e.target.value)}
                            className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-xs font-black uppercase tracking-wider appearance-none cursor-pointer"
                        >
                            <option value="">All Collab Intents</option>
                            {branch.intents.map(i => (
                                <option key={i} value={i}>{i}</option>
                            ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400 text-xs">▼</div>
                    </div>
                </div>

                {/* Posts List */}
                <div className="space-y-4">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map(post => (
                            <div 
                                key={post.id}
                                className="bg-white border border-neutral-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-start md:items-stretch gap-6"
                            >
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center gap-3">
                                        <img src={post.user.avatar} alt="avatar" className="w-10 h-10 rounded-full border border-neutral-200 bg-neutral-50 shrink-0" />
                                        <div>
                                            <h3 className="font-bold text-neutral-900 text-sm leading-tight">{post.user.name}</h3>
                                            <div className="flex flex-wrap items-center gap-2 mt-0.5">
                                                <span className="bg-neutral-100 text-neutral-600 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border border-neutral-200">
                                                    🎯 {post.goalType}
                                                </span>
                                                <span className="text-[10px] text-neutral-400 font-semibold">Posted {post.createdAt}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-xs text-neutral-600 font-semibold leading-relaxed max-w-3xl">
                                        {post.description}
                                    </p>

                                    {/* Skills Row */}
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        {post.skills.map(skill => (
                                            <span key={skill} className="bg-neutral-900 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Esports Specific Meta */}
                                    {post.esportsSpecific && (
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-neutral-50 p-4 rounded-xl border border-neutral-200/60">
                                            <div>
                                                <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest">Rank Required</span>
                                                <span className="text-xs font-bold text-neutral-800">{post.esportsSpecific.rankRequirement}</span>
                                            </div>
                                            <div>
                                                <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest">Game Title</span>
                                                <span className="text-xs font-bold text-neutral-800">{post.esportsSpecific.gameTitle}</span>
                                            </div>
                                            <div>
                                                <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest">Platform / Voice</span>
                                                <span className="text-xs font-bold text-neutral-800">{post.esportsSpecific.platform} / VC: {post.esportsSpecific.voiceChatRequired}</span>
                                            </div>
                                            <div>
                                                <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest">Scrim Type</span>
                                                <span className="text-xs font-bold text-neutral-800 uppercase">{post.esportsSpecific.scrimType}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="w-full md:w-60 border-t md:border-t-0 md:border-l border-neutral-100 pt-4 md:pt-0 md:pl-6 flex flex-col justify-between space-y-4 shrink-0 text-xs font-semibold text-neutral-500">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Availability</span>
                                            <span className="text-neutral-800 font-bold">{post.availability}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Platform / TZ</span>
                                            <span className="text-neutral-800 font-bold truncate max-w-[120px]">{post.platformTimezone}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Expire Action</span>
                                            <span className="text-neutral-800 font-bold">{post.autoExpire ? '7-Day Auto Expire' : 'Persistent'}</span>
                                        </div>
                                    </div>

                                    <button 
                                        className="w-full py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white font-black uppercase tracking-widest text-[10px] rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                                        onClick={() => alert(`Connect via: ${post.contactPreference}`)}
                                    >
                                        <FiMessageSquare className="w-3.5 h-3.5" /> Contact ({post.contactPreference})
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                            <FiStar className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                            <h4 className="text-neutral-500 font-black uppercase tracking-wider text-sm">No LFG posts found</h4>
                            <p className="text-neutral-400 text-xs mt-1">Be the first to post a team or collaborator search!</p>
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
                                <FiPlus className="text-[#16a085] w-5 h-5" /> CREATE LFG POST
                            </h2>
                            <button onClick={() => setShowCreateModal(false)} className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                                <FiX className="w-4 h-4 text-neutral-600" />
                            </button>
                        </div>

                        <form onSubmit={handleCreatePost} className="p-6 overflow-y-auto space-y-4 flex-1">
                            {/* Intent / Goal Type */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">LFG Intent / Goal Type</label>
                                <select
                                    value={formGoal}
                                    onChange={(e) => setFormGoal(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                                >
                                    {branch.intents.map(i => (
                                        <option key={i} value={i}>{i}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Required Skills Taxonomy */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-2">Required Skills / Game Tags</label>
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

                            {/* Description (max 300) */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Description (Max 300 chars)</label>
                                <textarea
                                    required
                                    maxLength={300}
                                    rows={3}
                                    value={formDesc}
                                    onChange={(e) => setFormDesc(e.target.value)}
                                    placeholder="Describe your project, jam role, or teammate specifications..."
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all resize-none"
                                />
                            </div>

                            {/* Availability & Platform / TZ */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Availability Window</label>
                                    <select
                                        value={formAvailability}
                                        onChange={(e) => setFormAvailability(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                                    >
                                        <option value="This weekend">This weekend</option>
                                        <option value="This week">This week</option>
                                        <option value="Ongoing">Ongoing</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Platform & Timezone</label>
                                    <input
                                        type="text"
                                        required
                                        value={formPlatformTimezone}
                                        onChange={(e) => setFormPlatformTimezone(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] outline-none rounded-xl text-xs font-bold transition-all"
                                    />
                                </div>
                            </div>

                            {/* Contact Preference & Auto Expire */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Contact Preference</label>
                                    <select
                                        value={formContact}
                                        onChange={(e) => setFormContact(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                                    >
                                        <option value="DM on platform">DM on platform</option>
                                        <option value="Listed in comments">Listed in comments</option>
                                        <option value="External contact">External contact</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Auto Expire (7 days)</label>
                                    <div className="flex items-center gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setFormAutoExpire(!formAutoExpire)}
                                            className={`w-12 h-6 rounded-full transition-all relative ${
                                                formAutoExpire ? 'bg-neutral-900' : 'bg-neutral-200'
                                            }`}
                                        >
                                            <span className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-sm ${
                                                formAutoExpire ? 'left-6.5' : 'left-0.5'
                                            }`} />
                                        </button>
                                        <span className="text-xs font-bold text-neutral-600">{formAutoExpire ? 'Enabled' : 'Disabled'}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Esports Specific Fields */}
                            {branchId === 'esports' && (
                                <div className="border-t border-neutral-100 pt-4 space-y-4">
                                    <h3 className="text-[11px] font-black text-[#e53935] uppercase tracking-wider">Esports-Specific Fields</h3>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Rank Requirement</label>
                                            <input
                                                type="text"
                                                value={formRank}
                                                onChange={(e) => setFormRank(e.target.value)}
                                                placeholder="e.g. Immortal 1+"
                                                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-bold"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Game Title</label>
                                            <input
                                                type="text"
                                                value={formGame}
                                                onChange={(e) => setFormGame(e.target.value)}
                                                className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-bold"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3">
                                        <div>
                                            <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Platform</label>
                                            <select
                                                value={formEsportsPlatform}
                                                onChange={(e) => setFormEsportsPlatform(e.target.value)}
                                                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-[10px] font-black uppercase"
                                            >
                                                <option value="PC">PC</option>
                                                <option value="Console">Console</option>
                                                <option value="Mobile">Mobile</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Voice Chat</label>
                                            <select
                                                value={formVoice}
                                                onChange={(e) => setFormVoice(e.target.value)}
                                                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-[10px] font-black uppercase"
                                            >
                                                <option value="yes">Yes</option>
                                                <option value="no">No</option>
                                                <option value="optional">Optional</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Scrim Type</label>
                                            <select
                                                value={formScrim}
                                                onChange={(e) => setFormScrim(e.target.value)}
                                                className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-[10px] font-black uppercase"
                                            >
                                                <option value="casual">Casual</option>
                                                <option value="ranked">Ranked</option>
                                                <option value="tournament prep">Prep</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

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
                                    className="flex-1 py-3 bg-gradient-to-br from-neutral-800 to-neutral-950 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-neutral-800 transition-colors shadow-md"
                                >
                                    Publish Post
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
