import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
    FiMessageSquare, FiPaperclip, FiUser, FiCalendar, FiImage, FiBookmark, 
    FiArrowLeft, FiSend, FiGlobe, FiLock, FiPlus, FiTrash2, FiPlusCircle, FiX
} from 'react-icons/fi';

const GROUPS_DATABASE = {
    'unity-ind': {
        name: 'Unity developers India',
        description: 'Persistent discussion room for Unity developers based in India. Sharing tips, job links, and asset recommendations.',
        isPublic: true,
        tags: ['Unity', '3D Modeling', 'C#'],
        members: [
            { name: 'Kunal Udhani', role: 'Owner', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kunal' },
            { name: 'Aravind K', role: 'Moderator', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=aravind' },
            { name: 'Rohan Sharma', role: 'Member', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=rohan' }
        ],
        chat: [
            { sender: 'Aravind K', text: 'Hey guys, Unity is launching their India meetup series next month!', time: '10:30 AM' },
            { sender: 'Rohan Sharma', text: 'Awesome, does anyone have a link to register?', time: '11:15 AM' }
        ],
        pinboard: [
            { id: 1, title: 'Unity India Meetup Registration', type: 'link', content: 'https://unity.com/meetups/india', addedBy: 'Aravind K', pinned: true },
            { id: 2, title: 'Recommended Shader Toolkit', type: 'note', content: 'Use the Amplify Shader Editor package for lightweight mobile pipelines.', addedBy: 'Kunal Udhani', pinned: false }
        ],
        events: [
            { title: 'Asset Optimization Workshop', date: 'June 5, 2026', time: '6:00 PM (IST)', description: 'Practical session on optimizing meshes and textures for mobile.' }
        ],
        showcase: [
            { title: 'Procedural Terrain Generator', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400', author: 'Rohan Sharma' }
        ]
    },
    'indie-jam-team': {
        name: 'Indie game jam team — March 2026',
        description: 'Private workspace for the upcoming GZS Horror Jam team. Code name: Project Phobos.',
        isPublic: false,
        tags: ['Level Design', 'Shaders'],
        members: [
            { name: 'Developer Raj', role: 'Owner', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=raj' },
            { name: 'Srinath M', role: 'Member', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=srinath' }
        ],
        chat: [
            { sender: 'Developer Raj', text: 'Has anyone started the level blockout?', time: 'Yesterday' }
        ],
        pinboard: [
            { id: 1, title: 'Project Phobos Pitch Doc', type: 'link', content: 'https://docs.google.com/phobos', addedBy: 'Developer Raj', pinned: true }
        ],
        events: [],
        showcase: []
    }
};

const DEFAULT_GROUP = {
    name: 'GzoneSphere Sub-Group',
    description: 'A topic-specific group for persistent collaboration.',
    isPublic: true,
    tags: ['Gaming', 'General'],
    members: [
        { name: 'System Moderator', role: 'Owner', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=mod' }
    ],
    chat: [],
    pinboard: [],
    events: [],
    showcase: []
};

export default function CommunityGroupView() {
    const { branchId, groupId } = useParams();
    const navigate = useNavigate();
    
    const groupData = GROUPS_DATABASE[groupId] || DEFAULT_GROUP;

    // Local state for interactive features
    const [activeTab, setActiveTab] = useState('chat');
    const [messages, setMessages] = useState(groupData.chat);
    const [newMessage, setNewMessage] = useState('');
    const [pinboard, setPinboard] = useState(groupData.pinboard);
    const [events, setEvents] = useState(groupData.events);
    const [showcase, setShowcase] = useState(groupData.showcase);
    
    // Add Item Modals / Forms
    const [showPinModal, setShowPinModal] = useState(false);
    const [pinTitle, setPinTitle] = useState('');
    const [pinType, setPinType] = useState('link'); // link, note, file
    const [pinContent, setPinContent] = useState('');

    const [showEventModal, setShowEventModal] = useState(false);
    const [eventTitle, setEventTitle] = useState('');
    const [eventDate, setEventDate] = useState('');
    const [eventTime, setEventTime] = useState('');
    const [eventDesc, setEventDesc] = useState('');

    const [showShowcaseModal, setShowShowcaseModal] = useState(false);
    const [showcaseTitle, setShowcaseTitle] = useState('');
    const [showcaseUrl, setShowcaseUrl] = useState('');

    // Handlers
    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const msg = {
            sender: 'You (Certified Member)',
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([...messages, msg]);
        setNewMessage('');
    };

    const handleAddPin = (e) => {
        e.preventDefault();
        if (!pinTitle || !pinContent) return;

        const pin = {
            id: Date.now(),
            title: pinTitle,
            type: pinType,
            content: pinContent,
            addedBy: 'You',
            pinned: false
        };
        setPinboard([pin, ...pinboard]);
        setShowPinModal(false);
        setPinTitle('');
        setPinContent('');
    };

    const handleTogglePin = (id) => {
        setPinboard(pinboard.map(p => p.id === id ? { ...p, pinned: !p.pinned } : p));
    };

    const handleDeletePin = (id) => {
        setPinboard(pinboard.filter(p => p.id !== id));
    };

    const handleAddEvent = (e) => {
        e.preventDefault();
        if (!eventTitle || !eventDate || !eventTime) return;

        const newEvent = {
            title: eventTitle,
            date: eventDate,
            time: eventTime,
            description: eventDesc
        };
        setEvents([newEvent, ...events]);
        setShowEventModal(false);
        setEventTitle('');
        setEventDate('');
        setEventTime('');
        setEventDesc('');
    };

    const handleAddShowcase = (e) => {
        e.preventDefault();
        if (!showcaseTitle || !showcaseUrl) return;

        const newShowcase = {
            title: showcaseTitle,
            url: showcaseUrl,
            author: 'You'
        };
        setShowcase([newShowcase, ...showcase]);
        setShowShowcaseModal(false);
        setShowcaseTitle('');
        setShowcaseUrl('');
    };

    return (
        <div className="flex flex-col h-full bg-[#f7f9fc]">
            {/* Group Header */}
            <div className="bg-white border-b border-neutral-200/80 px-8 py-6 sticky top-0 z-20">
                <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <Link to={`/community/${branchId}/groups`} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#16a085] hover:underline mb-2 transition-all">
                            <FiArrowLeft className="w-3.5 h-3.5" /> Back to Groups
                        </Link>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-black text-neutral-900 tracking-tight">{groupData.name}</h1>
                            {groupData.isPublic ? (
                                <span className="bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 border border-emerald-200">
                                    <FiGlobe className="w-2.5 h-2.5" /> Public Group
                                </span>
                            ) : (
                                <span className="bg-amber-100 text-amber-700 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 border border-amber-200">
                                    <FiLock className="w-2.5 h-2.5" /> Private Group
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-neutral-500 font-semibold mt-1 max-w-2xl leading-relaxed">
                            {groupData.description}
                        </p>
                    </div>
                </div>

                {/* Tabs Nav */}
                <div className="max-w-6xl w-full mx-auto flex space-x-2 mt-6 border-t border-neutral-100 pt-4">
                    {[
                        { id: 'chat', label: 'Group Chat', icon: FiMessageSquare },
                        { id: 'pinboard', label: 'Resource Pinboard', icon: FiBookmark },
                        { id: 'members', label: 'Member List', icon: FiUser },
                        { id: 'events', label: 'Group Events', icon: FiCalendar },
                        { id: 'showcase', label: 'Showcase Gallery', icon: FiImage }
                    ].map(tab => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-2.5 px-4 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-all ${
                                    isActive
                                    ? 'bg-neutral-900 text-white shadow-sm'
                                    : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800'
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Interactive Screen */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 max-w-6xl w-full mx-auto">
                
                {/* ── TAB 1: GROUP CHAT ── */}
                {activeTab === 'chat' && (
                    <div className="bg-white border border-neutral-200/80 rounded-3xl shadow-sm h-[550px] flex flex-col overflow-hidden">
                        {/* Messages view */}
                        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-neutral-50/50">
                            {messages.length > 0 ? (
                                messages.map((m, i) => (
                                    <div key={i} className={`flex flex-col ${m.sender === 'You (Certified Member)' ? 'items-end' : 'items-start'}`}>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] font-black text-neutral-400 uppercase tracking-wider">{m.sender}</span>
                                            <span className="text-[9px] text-neutral-400 font-semibold">{m.time}</span>
                                        </div>
                                        <div className={`px-4 py-3 rounded-2xl text-xs font-semibold max-w-lg leading-relaxed shadow-sm ${
                                            m.sender === 'You (Certified Member)'
                                            ? 'bg-neutral-900 text-white rounded-tr-none'
                                            : 'bg-white border border-neutral-200 text-neutral-850 rounded-tl-none'
                                        }`}>
                                            {m.text}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center">
                                    <FiMessageSquare className="w-12 h-12 text-neutral-300 mb-3" />
                                    <h4 className="text-neutral-500 font-black uppercase tracking-wider text-xs">No chat messages yet</h4>
                                    <p className="text-neutral-400 text-[11px] mt-1">Start the conversation below.</p>
                                </div>
                            )}
                        </div>

                        {/* Input bar */}
                        <form onSubmit={handleSendMessage} className="p-4 border-t border-neutral-200/80 bg-white flex gap-3">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Type a message to the group..."
                                className="flex-1 px-4 py-3 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-semibold focus:border-neutral-900 focus:bg-white transition-all"
                            />
                            <button
                                type="submit"
                                className="w-12 h-12 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl flex items-center justify-center transition-colors shadow-sm"
                            >
                                <FiSend className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                )}

                {/* ── TAB 2: PINBOARD ── */}
                {activeTab === 'pinboard' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-black text-neutral-900 uppercase tracking-wider">RESOURCE PINBOARD</h2>
                            <button 
                                onClick={() => setShowPinModal(true)}
                                className="bg-neutral-900 text-white text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl hover:bg-neutral-800 flex items-center gap-2 shadow-sm"
                            >
                                <FiPlus className="w-4 h-4" /> Add Resource
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {pinboard.length > 0 ? (
                                pinboard.map(p => (
                                    <div 
                                        key={p.id} 
                                        className={`bg-white border p-6 rounded-2xl shadow-sm relative group/card flex flex-col justify-between space-y-4 hover:border-neutral-300 transition-all ${
                                            p.pinned ? 'border-amber-400 bg-amber-50/10' : 'border-neutral-200/80'
                                        }`}
                                    >
                                        <div>
                                            <div className="flex justify-between items-start gap-4">
                                                <h3 className="font-bold text-neutral-900 text-sm">{p.title}</h3>
                                                <div className="flex gap-2">
                                                    <button 
                                                        onClick={() => handleTogglePin(p.id)}
                                                        className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                                                            p.pinned 
                                                            ? 'bg-amber-400 border-amber-400 text-white' 
                                                            : 'bg-white border-neutral-200 text-neutral-400 hover:text-neutral-800'
                                                        }`}
                                                        title={p.pinned ? 'Unpin' : 'Pin resource'}
                                                    >
                                                        <FiBookmark className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDeletePin(p.id)}
                                                        className="w-7 h-7 rounded-full bg-white border border-neutral-200 text-neutral-400 hover:text-red-500 hover:border-red-200 flex items-center justify-center transition-all opacity-0 group-hover/card:opacity-100"
                                                    >
                                                        <FiTrash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            {p.type === 'link' ? (
                                                <a 
                                                    href={p.content} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="text-xs text-blue-600 font-bold hover:underline break-all mt-2 block"
                                                >
                                                    {p.content}
                                                </a>
                                            ) : (
                                                <p className="text-xs text-neutral-600 font-medium mt-2 leading-relaxed bg-neutral-50 p-3 rounded-xl border border-neutral-200/50">
                                                    {p.content}
                                                </p>
                                            )}
                                        </div>

                                        <div className="text-[9px] font-black uppercase tracking-wider text-neutral-400 border-t border-neutral-100 pt-3">
                                            Added by: <span className="text-[#16a085]">{p.addedBy}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-2 py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                                    <FiBookmark className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                                    <h4 className="text-neutral-500 font-black uppercase tracking-wider text-xs">No pinned resources</h4>
                                    <p className="text-neutral-400 text-[11px] mt-1">Pin helpful links, files, and blueprints.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* ── TAB 3: MEMBER LIST ── */}
                {activeTab === 'members' && (
                    <div className="space-y-6">
                        <h2 className="text-lg font-black text-neutral-900 uppercase tracking-wider">MEMBER DIRECTORY</h2>
                        <div className="bg-white border border-neutral-200/80 rounded-3xl overflow-hidden shadow-sm">
                            <div className="grid grid-cols-1 divide-y divide-neutral-100">
                                {groupData.members.map((m, i) => (
                                    <div key={i} className="p-4 flex items-center justify-between hover:bg-neutral-50/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full border border-neutral-200 shrink-0 bg-neutral-100" />
                                            <div>
                                                <h3 className="font-bold text-neutral-900 text-sm">{m.name}</h3>
                                                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Sub-Profile Active</p>
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                            m.role === 'Owner' 
                                            ? 'bg-red-50 text-red-600 border border-red-200' 
                                            : m.role === 'Moderator'
                                            ? 'bg-blue-50 text-blue-600 border border-blue-200'
                                            : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                                        }`}>
                                            {m.role}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── TAB 4: GROUP EVENTS ── */}
                {activeTab === 'events' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-black text-neutral-900 uppercase tracking-wider">GROUP SPECIFIC EVENTS</h2>
                            <button 
                                onClick={() => setShowEventModal(true)}
                                className="bg-neutral-900 text-white text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl hover:bg-neutral-800 flex items-center gap-2 shadow-sm"
                            >
                                <FiPlus className="w-4 h-4" /> Create Event
                            </button>
                        </div>

                        <div className="space-y-4">
                            {events.length > 0 ? (
                                events.map((ev, i) => (
                                    <div key={i} className="bg-white border border-neutral-200/80 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row gap-5 hover:border-neutral-300 transition-colors">
                                        <div className="flex flex-col items-center justify-center shrink-0 w-20 h-20 bg-neutral-50 border border-neutral-250 rounded-xl">
                                            <span className="text-[9px] font-black text-neutral-400 uppercase tracking-widest">GZS</span>
                                            <span className="text-xl font-black text-neutral-800 leading-none">EV</span>
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <h3 className="font-black text-neutral-900 text-base">{ev.title}</h3>
                                            <div className="flex gap-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                                                <span>📅 {ev.date}</span>
                                                <span>🕒 {ev.time}</span>
                                            </div>
                                            {ev.description && (
                                                <p className="text-xs text-neutral-650 leading-relaxed font-medium">
                                                    {ev.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                                    <FiCalendar className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                                    <h4 className="text-neutral-500 font-black uppercase tracking-wider text-xs">No group events</h4>
                                    <p className="text-neutral-400 text-[11px] mt-1">Schedule sub-group design jams, feedback reviews, or check-ins.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* ── TAB 5: SHOWCASE GALLERY ── */}
                {activeTab === 'showcase' && (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-black text-neutral-900 uppercase tracking-wider">SHOWCASE GALLERY</h2>
                            <button 
                                onClick={() => setShowShowcaseModal(true)}
                                className="bg-neutral-900 text-white text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl hover:bg-neutral-800 flex items-center gap-2 shadow-sm"
                            >
                                <FiPlus className="w-4 h-4" /> Share Work
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                            {showcase.length > 0 ? (
                                showcase.map((sh, i) => (
                                    <div key={i} className="bg-white border border-neutral-200/80 rounded-2xl overflow-hidden shadow-sm group hover:shadow-md transition-shadow">
                                        <div className="h-44 relative overflow-hidden bg-neutral-100">
                                            <img src={sh.url} alt={sh.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" />
                                        </div>
                                        <div className="p-4 space-y-1">
                                            <h3 className="font-bold text-neutral-900 text-sm line-clamp-1">{sh.title}</h3>
                                            <p className="text-[10px] text-neutral-400 font-black uppercase tracking-wider">By: <span className="text-[#16a085]">{sh.author}</span></p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-3 py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                                    <FiImage className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                                    <h4 className="text-neutral-500 font-black uppercase tracking-wider text-xs">No showcase items</h4>
                                    <p className="text-neutral-400 text-[11px] mt-1">Submit visual concepts, blockouts, or design sketches.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

            </div>

            {/* ── PINBOARD MODAL ── */}
            {showPinModal && (
                <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 flex flex-col">
                        <div className="p-5 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
                            <h2 className="text-sm font-black text-neutral-950 uppercase tracking-wider">ADD PINBOARD ITEM</h2>
                            <button onClick={() => setShowPinModal(false)} className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                                <FiX className="w-4 h-4 text-neutral-600" />
                            </button>
                        </div>
                        <form onSubmit={handleAddPin} className="p-6 space-y-4">
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Resource Title</label>
                                <input
                                    type="text"
                                    required
                                    value={pinTitle}
                                    onChange={(e) => setPinTitle(e.target.value)}
                                    placeholder="e.g. Amplify Shader Package"
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 focus:bg-white outline-none rounded-xl text-xs font-semibold transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Type</label>
                                <select
                                    value={pinType}
                                    onChange={(e) => setPinType(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                                >
                                    <option value="link">🌐 Web URL / Link</option>
                                    <option value="note">📝 Text Note / File Guideline</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Resource Content / URL</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={pinContent}
                                    onChange={(e) => setPinContent(e.target.value)}
                                    placeholder={pinType === 'link' ? 'https://example.com/asset' : 'Enter details here...'}
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 focus:bg-white outline-none rounded-xl text-xs font-semibold transition-all resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-colors shadow-md"
                            >
                                Pin Resource
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ── EVENT MODAL ── */}
            {showEventModal && (
                <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 flex flex-col">
                        <div className="p-5 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
                            <h2 className="text-sm font-black text-neutral-950 uppercase tracking-wider">CREATE GROUP EVENT</h2>
                            <button onClick={() => setShowEventModal(false)} className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                                <FiX className="w-4 h-4 text-neutral-600" />
                            </button>
                        </div>
                        <form onSubmit={handleAddEvent} className="p-6 space-y-4">
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Event Name</label>
                                <input
                                    type="text"
                                    required
                                    value={eventTitle}
                                    onChange={(e) => setEventTitle(e.target.value)}
                                    placeholder="e.g. Asset Optimization Workshop"
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 focus:bg-white outline-none rounded-xl text-xs font-semibold transition-all"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Date</label>
                                    <input
                                        type="text"
                                        required
                                        value={eventDate}
                                        onChange={(e) => setEventDate(e.target.value)}
                                        placeholder="June 5, 2026"
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-semibold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Time</label>
                                    <input
                                        type="text"
                                        required
                                        value={eventTime}
                                        onChange={(e) => setEventTime(e.target.value)}
                                        placeholder="6:00 PM (IST)"
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-semibold"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Description</label>
                                <textarea
                                    rows={2}
                                    value={eventDesc}
                                    onChange={(e) => setEventDesc(e.target.value)}
                                    placeholder="Workshop detail summary..."
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 focus:bg-white outline-none rounded-xl text-xs font-semibold transition-all resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-colors shadow-md"
                            >
                                Schedule Event
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ── SHOWCASE MODAL ── */}
            {showShowcaseModal && (
                <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 flex flex-col">
                        <div className="p-5 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
                            <h2 className="text-sm font-black text-neutral-950 uppercase tracking-wider">SHARE SHOWCASE WORK</h2>
                            <button onClick={() => setShowShowcaseModal(false)} className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                                <FiX className="w-4 h-4 text-neutral-600" />
                            </button>
                        </div>
                        <form onSubmit={handleAddShowcase} className="p-6 space-y-4">
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Showcase Title</label>
                                <input
                                    type="text"
                                    required
                                    value={showcaseTitle}
                                    onChange={(e) => setShowcaseTitle(e.target.value)}
                                    placeholder="e.g. Terrain Generator V1"
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 focus:bg-white outline-none rounded-xl text-xs font-semibold transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Media Image URL</label>
                                <input
                                    type="url"
                                    required
                                    value={showcaseUrl}
                                    onChange={(e) => setShowcaseUrl(e.target.value)}
                                    placeholder="https://images.unsplash.com/..."
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-neutral-900 focus:bg-white outline-none rounded-xl text-xs font-semibold transition-all"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-colors shadow-md"
                            >
                                Upload to Showcase
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
