import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
    FiCalendar, FiClock, FiUsers, FiLink, FiBell, FiPlus, FiX, 
    FiCheck, FiDownload, FiExternalLink, FiUser, FiArrowLeft, FiGrid, FiList 
} from 'react-icons/fi';

const BRANCH_TAXONOMY = {
    dev: { title: 'Game Creation & Dev', color: 'from-blue-600 to-indigo-700' },
    esports: { title: 'Esports & Performance', color: 'from-[#e53935] to-[#b71c1c]' },
    art: { title: 'Art & Visuals', color: 'from-pink-600 to-rose-800' },
    writing: { title: 'Writing & Narrative', color: 'from-amber-600 to-orange-800' },
    audio: { title: 'Music & Audio', color: 'from-cyan-600 to-blue-800' },
    content: { title: 'Content & Media', color: 'from-purple-600 to-indigo-850' },
    business: { title: 'Business & Ops', color: 'from-emerald-600 to-teal-800' }
};

const INITIAL_EVENTS = [
    {
        id: 'event-1',
        branchId: 'dev',
        title: 'GZS Horror Game Jam 2026',
        eventType: 'Game jam',
        date: '2026-06-10',
        time: '18:00',
        description: 'Spend 72 hours building a horror game on a secret theme. Team registrations now open. Grand prize pools sponsored by Unity & Epic Games.',
        host: { name: 'Kunal Udhani', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kunal', topSkills: ['Organizer', 'Dev'] },
        registered: 84,
        maxCapacity: 200,
        linkedResources: [{ name: 'Rules Document', url: 'https://docs.google.com/horror-jam' }],
        reminderHours: 24,
        hasRsvped: false
    },
    {
        id: 'event-2',
        branchId: 'dev',
        title: 'Masterclass: Shaders in URP vs HDRP',
        eventType: 'Workshop / masterclass',
        date: '2026-06-02',
        time: '14:00',
        description: 'Deep dive into rendering pipelines, compute shaders, and memory budgets. Live code demo in Unity.',
        host: { name: 'Aravind K', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=aravind', topSkills: ['VFX Master', 'C# Engineer'] },
        registered: 45,
        maxCapacity: 50,
        linkedResources: [{ name: 'GitHub Repo', url: 'https://github.com/gzs/shader-demo' }],
        reminderHours: 1,
        hasRsvped: false
    },
    {
        id: 'event-3',
        branchId: 'esports',
        title: 'Valorant Community Clash: June Cup',
        eventType: 'Tournament',
        date: '2026-06-15',
        time: '16:00',
        description: 'GZS Esports branch weekly tournament cup. Bracket creation and registration verified. Check-in opens 1 hour before.',
        host: { name: 'ViperPro', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=viper', topSkills: ['Tournament admin', 'Pro player'] },
        registered: 112,
        maxCapacity: 128,
        linkedResources: [{ name: 'Rules & Bracket', url: 'https://tournaments.gzone.com/val-june' }],
        reminderHours: 2,
        hasRsvped: false
    },
    // Art Event
    {
        id: 'art-event-1',
        branchId: 'art',
        title: 'Art Showcase: Cyberpunk Re-imagined',
        eventType: 'Art showcase event',
        date: '2026-06-08',
        time: '17:00',
        description: 'Submissions open on the Showcase feed using the tag #cyberpunk2026. Top weekly features voted by the community win exclusive profile badges.',
        host: { name: 'ArtMod', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=artmod', topSkills: ['3D Artist', 'Curator'] },
        registered: 64,
        maxCapacity: 150,
        linkedResources: [{ name: 'Event Rules', url: 'https://rules.gzone.com/art-cyberpunk' }],
        reminderHours: 24,
        hasRsvped: false
    },
    // Writing Event
    {
        id: 'writing-event-1',
        branchId: 'writing',
        title: 'Writing Contest: Distant Worlds Lore Challenge',
        eventType: 'Writing contest',
        date: '2026-06-20',
        time: '12:00',
        description: 'Design a detailed backstory and faction profile for a stranded space cruiser crew. Submissions will be via GZS Blogs.',
        host: { name: 'LoreWeaver', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=lore', topSkills: ['Narrative director', 'Writer'] },
        registered: 35,
        maxCapacity: 100,
        linkedResources: [{ name: 'Submission Wiki', url: 'https://wiki.gzone.com/lore-challenge' }],
        reminderHours: 24,
        hasRsvped: false
    },
    // Audio Event
    {
        id: 'audio-event-1',
        branchId: 'audio',
        title: 'Foley Recording Session & Workshop',
        eventType: 'Workshop / masterclass',
        date: '2026-06-25',
        time: '15:00',
        description: 'Live voice room demonstration: capturing organic horror footstep textures, rustles, and creature squeals using household items.',
        host: { name: 'SoundMaster', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=sound', topSkills: ['Foley artist', 'Audio designer'] },
        registered: 48,
        maxCapacity: 75,
        linkedResources: [{ name: 'Resource Pack', url: 'https://sounds.gzone.com/foley-pack' }],
        reminderHours: 1,
        hasRsvped: false
    }
];

export default function CommunityEventsList({ hideHero }) {
    const { branchId } = useParams();
    const branch = BRANCH_TAXONOMY[branchId] || BRANCH_TAXONOMY.dev;

    const [events, setEvents] = useState(INITIAL_EVENTS);
    const [viewMode, setViewMode] = useState('list'); // list, calendar
    const [calendarView, setCalendarView] = useState('month'); // month, week
    const [selectedType, setSelectedType] = useState('all');
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Form states
    const [formTitle, setFormTitle] = useState('');
    const [formType, setFormType] = useState('Workshop / masterclass');
    const [formDate, setFormDate] = useState('2026-06-05');
    const [formTime, setFormTime] = useState('15:00');
    const [formDesc, setFormDesc] = useState('');
    const [formCapacity, setFormCapacity] = useState(100);
    const [formResourceName, setFormResourceName] = useState('');
    const [formResourceUrl, setFormResourceUrl] = useState('');

    const handleCreateEvent = (e) => {
        e.preventDefault();
        if (formDesc.length > 200) return alert("Description must be under 200 characters.");

        const resources = formResourceName && formResourceUrl ? [{ name: formResourceName, url: formResourceUrl }] : [];

        const newEvent = {
            id: 'event-' + Date.now(),
            branchId,
            title: formTitle,
            eventType: formType,
            date: formDate,
            time: formTime,
            description: formDesc,
            host: {
                name: 'You (Certified Member)',
                avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=you',
                topSkills: ['Creator', 'Host']
            },
            registered: 1,
            maxCapacity: parseInt(formCapacity) || 100,
            linkedResources: resources,
            reminderHours: 1,
            hasRsvped: true
        };

        setEvents([newEvent, ...events]);
        setShowCreateModal(false);
        setFormTitle('');
        setFormDesc('');
        setFormResourceName('');
        setFormResourceUrl('');
    };

    const handleRsvp = (id) => {
        setEvents(events.map(ev => {
            if (ev.id === id) {
                const going = ev.hasRsvped;
                return {
                    ...ev,
                    registered: going ? ev.registered - 1 : ev.registered + 1,
                    hasRsvped: !going
                };
            }
            return ev;
        }));
    };

    const handleSetReminder = (id, hours) => {
        setEvents(events.map(ev => {
            if (ev.id === id) {
                return { ...ev, reminderHours: parseInt(hours) };
            }
            return ev;
        }));
        alert(`Reminder configured! We'll send you a push notification ${hours} hour(s) before the event.`);
    };

    const exportICal = (event) => {
        alert(`iCalendar file generated for: "${event.title}". Export complete!`);
    };

    const googleCalendarUrl = (event) => {
        return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.date.replace(/-/g, '')}T${event.time.replace(/:/g, '')}00Z/&details=${encodeURIComponent(event.description)}`;
    };

    // Filter Logic
    const branchEvents = events.filter(e => e.branchId === branchId);
    const filteredEvents = branchEvents.filter(e => {
        if (selectedType === 'all') return true;
        return e.eventType === selectedType;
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
                            <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">EVENTS & CALENDAR</h1>
                            <p className="text-white/80 font-medium text-sm md:text-base">
                                Tournaments, Game Jams, Writing Contests, AMAs, Masterclasses, and Community Calls for {branch.title}.
                            </p>
                        </div>
                        <button 
                            onClick={() => setShowCreateModal(true)}
                            className="bg-white text-neutral-900 shadow-lg font-black uppercase tracking-widest text-xs px-6 py-3 rounded-xl hover:scale-105 transition-transform flex items-center gap-2"
                        >
                            <FiPlus className="w-4 h-4" /> Host Event
                        </button>
                    </div>
                </div>
            ) : (
                <div className="px-6 md:px-8 pt-6 flex justify-between items-center max-w-6xl w-full mx-auto">
                    <div>
                        <h2 className="text-base font-black text-neutral-900 tracking-tight uppercase">BRANCH EVENTS ({filteredEvents.length})</h2>
                        <p className="text-[10px] text-neutral-450 font-black uppercase tracking-wider mt-0.5">Tournaments, game jams & live workshops</p>
                    </div>
                    <button 
                        onClick={() => setShowCreateModal(true)}
                        className="bg-neutral-900 text-white shadow-sm font-black uppercase tracking-widest text-[9px] px-4 py-2.5 rounded-xl hover:bg-neutral-850 transition-colors flex items-center gap-1.5"
                    >
                        <FiPlus className="w-3.5 h-3.5" /> Host Event
                    </button>
                </div>
            )}

            {/* Filter and View Toggle Controls */}
            <div className="p-6 md:p-8 max-w-6xl w-full mx-auto space-y-6">
                
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-neutral-200/80 shadow-sm">
                    {/* Event Type Filter */}
                    <div className="relative w-full sm:w-64">
                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                            className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-xs font-black uppercase tracking-wider appearance-none cursor-pointer"
                        >
                            <option value="all">All Event Types</option>
                            <option value="Tournament">🏆 Tournament</option>
                            <option value="Game jam">🕹️ Game Jam</option>
                            <option value="Writing contest">✍️ Writing Contest</option>
                            <option value="Art showcase event">🎨 Art Showcase Challenge</option>
                            <option value="AMA session">🗣️ AMA Session</option>
                            <option value="Workshop / masterclass">🎓 Masterclass</option>
                            <option value="Listening party">🎵 Listening Party</option>
                            <option value="Community call">📞 Community Call</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400 text-xs">▼</div>
                    </div>

                    {/* View mode toggle */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setViewMode('list')}
                            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all border ${
                                viewMode === 'list'
                                ? 'bg-neutral-900 border-neutral-900 text-white'
                                : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-450'
                            }`}
                        >
                            <FiList className="w-4 h-4" /> List View
                        </button>
                        <button
                            onClick={() => setViewMode('calendar')}
                            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all border ${
                                viewMode === 'calendar'
                                ? 'bg-neutral-900 border-neutral-900 text-white'
                                : 'bg-white border-neutral-200 text-neutral-500 hover:border-neutral-450'
                            }`}
                        >
                            <FiGrid className="w-4 h-4" /> Calendar Grid
                        </button>
                    </div>
                </div>

                {/* Main View rendering */}
                {viewMode === 'list' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredEvents.length > 0 ? (
                            filteredEvents.map(ev => (
                                <div 
                                    key={ev.id}
                                    className="bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
                                >
                                    <div className="space-y-4">
                                        {/* Event Header Info */}
                                        <div className="flex justify-between items-start gap-4">
                                            <div>
                                                <span className="bg-[#16a085]/10 text-[#16a085] text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border border-[#16a085]/20">
                                                    {ev.eventType}
                                                </span>
                                                <h3 className="font-black text-neutral-900 text-base mt-2 tracking-tight">{ev.title}</h3>
                                            </div>
                                            
                                            {/* RSVP state indicator */}
                                            {ev.hasRsvped && (
                                                <span className="bg-emerald-100 text-emerald-700 text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                                                    <FiCheck className="w-3 h-3" /> Going
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-xs text-neutral-600 font-semibold leading-relaxed">
                                            {ev.description}
                                        </p>

                                        {/* Date and Host sub-profile */}
                                        <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-neutral-500 border-t border-neutral-100 pt-4">
                                            <div>
                                                <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest">Date / Local Time</span>
                                                <span className="text-neutral-800 font-bold">📅 {ev.date} at 🕒 {ev.time}</span>
                                            </div>
                                            <div>
                                                <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest">Capacity (Registered)</span>
                                                <span className="text-neutral-800 font-bold flex items-center gap-1.5">
                                                    <FiUsers className="w-3.5 h-3.5" /> {ev.registered} / {ev.maxCapacity} seats
                                                </span>
                                            </div>
                                        </div>

                                        {/* Host Info */}
                                        <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-200/50 flex items-center gap-3">
                                            <img src={ev.host.avatar} alt="host" className="w-8 h-8 rounded-full border border-neutral-200" />
                                            <div>
                                                <div className="text-[9px] font-black text-neutral-400 uppercase tracking-widest leading-none">Event Host</div>
                                                <span className="text-xs font-bold text-neutral-800 leading-tight">{ev.host.name}</span>
                                            </div>
                                        </div>

                                        {/* Linked Resources */}
                                        {ev.linkedResources.length > 0 && (
                                            <div className="space-y-1.5">
                                                <span className="block text-[8px] font-black text-neutral-400 uppercase tracking-widest">Linked Resources</span>
                                                {ev.linkedResources.map((res, i) => (
                                                    <a 
                                                        key={i} 
                                                        href={res.url} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1.5"
                                                    >
                                                        <FiLink className="w-3 h-3" /> {res.name} <FiExternalLink className="w-3 h-3" />
                                                    </a>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Action Row */}
                                    <div className="border-t border-neutral-100 pt-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                                        {/* Reminder hours */}
                                        <div className="flex items-center gap-2">
                                            <FiBell className="text-neutral-400 w-4 h-4" />
                                            <select
                                                value={ev.reminderHours}
                                                onChange={(e) => handleSetReminder(ev.id, e.target.value)}
                                                className="bg-neutral-50 border border-neutral-250 rounded-lg px-2 py-1 text-[10px] font-black uppercase"
                                            >
                                                <option value="1">1 hour before</option>
                                                <option value="2">2 hours before</option>
                                                <option value="24">24 hours before</option>
                                            </select>
                                        </div>

                                        <div className="flex gap-2">
                                            <button 
                                                onClick={() => exportICal(ev)}
                                                className="w-10 h-10 border border-neutral-200 hover:border-neutral-400 rounded-xl flex items-center justify-center text-neutral-600 transition-colors bg-white"
                                                title="Export iCal"
                                            >
                                                <FiDownload className="w-4 h-4" />
                                            </button>
                                            <a 
                                                href={googleCalendarUrl(ev)}
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="px-4 bg-neutral-900 hover:bg-neutral-800 text-white text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center justify-center transition-colors shadow-sm"
                                            >
                                                + Google Calendar
                                            </a>
                                            <button
                                                onClick={() => handleRsvp(ev.id)}
                                                className={`px-4 text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center justify-center transition-all border shadow-sm ${
                                                    ev.hasRsvped 
                                                    ? 'bg-emerald-500 border-emerald-500 text-white' 
                                                    : 'bg-white border-neutral-200 hover:border-neutral-400 text-neutral-700'
                                                }`}
                                            >
                                                {ev.hasRsvped ? 'Going' : 'RSVP'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-2 py-20 text-center bg-white border border-dashed border-neutral-200 rounded-3xl">
                                <FiCalendar className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                                <h4 className="text-neutral-500 font-black uppercase tracking-wider text-sm">No events found</h4>
                                <p className="text-neutral-400 text-xs mt-1">Host an upcoming workshop, tournament, or jam today.</p>
                            </div>
                        )}
                    </div>
                ) : (
                    // Calendar view grid mockup
                    <div className="bg-white border border-neutral-200/85 rounded-3xl p-6 shadow-sm">
                        <div className="flex justify-between items-center border-b border-neutral-100 pb-4 mb-4">
                            <h3 className="text-base font-black text-neutral-900 uppercase tracking-wider">June 2026</h3>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => setCalendarView('month')}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                                        calendarView === 'month' ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:bg-neutral-100'
                                    }`}
                                >
                                    Month view
                                </button>
                                <button 
                                    onClick={() => setCalendarView('week')}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all ${
                                        calendarView === 'week' ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:bg-neutral-100'
                                    }`}
                                >
                                    Week view
                                </button>
                            </div>
                        </div>

                        {calendarView === 'month' ? (
                            <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-neutral-500">
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                                    <div key={d} className="font-black uppercase tracking-wider text-neutral-400 py-2 border-b border-neutral-100">{d}</div>
                                ))}
                                {Array.from({ length: 30 }, (_, i) => {
                                    const dayNum = i + 1;
                                    const dayString = `2026-06-${dayNum < 10 ? '0' + dayNum : dayNum}`;
                                    const dayEvents = filteredEvents.filter(e => e.date === dayString);

                                    return (
                                        <div key={i} className="min-h-[85px] border border-neutral-100 p-2 text-left rounded-lg bg-[#fcfdfe] hover:bg-neutral-50 transition-colors flex flex-col justify-between">
                                            <span className="font-black text-neutral-400 text-[10px]">{dayNum}</span>
                                            <div className="space-y-1 mt-1">
                                                {dayEvents.map(ev => (
                                                    <div 
                                                        key={ev.id} 
                                                        className="bg-[#16a085] text-white text-[8px] font-black uppercase tracking-wide py-0.5 px-1.5 rounded truncate"
                                                        title={ev.title}
                                                    >
                                                        {ev.title}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-neutral-500">
                                {['Mon 1st', 'Tue 2nd', 'Wed 3rd', 'Thu 4th', 'Fri 5th', 'Sat 6th', 'Sun 7th'].map(d => (
                                    <div key={d} className="font-black uppercase tracking-wider text-neutral-400 py-2 border-b border-neutral-100">{d}</div>
                                ))}
                                {Array.from({ length: 7 }, (_, i) => {
                                    const dayNum = i + 1;
                                    const dayString = `2026-06-0${dayNum}`;
                                    const dayEvents = filteredEvents.filter(e => e.date === dayString);

                                    return (
                                        <div key={i} className="min-h-[220px] border border-neutral-100 p-3 text-left rounded-lg bg-[#fcfdfe] hover:bg-neutral-50 transition-colors flex flex-col gap-2">
                                            <span className="font-black text-neutral-400 text-[10px]">{dayString}</span>
                                            {dayEvents.map(ev => (
                                                <div 
                                                    key={ev.id} 
                                                    className="bg-neutral-900 text-white text-[9px] font-bold py-1.5 px-2 rounded-lg leading-tight space-y-1 shadow-sm"
                                                >
                                                    <div className="font-black uppercase text-[8px] text-[#16a085]">{ev.eventType}</div>
                                                    <div className="font-black uppercase tracking-tight">{ev.title}</div>
                                                    <div className="text-[8px] text-neutral-400 font-semibold">🕒 {ev.time}</div>
                                                </div>
                                            ))}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Create Event Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50">
                            <h2 className="text-lg font-black text-neutral-950 uppercase tracking-wide flex items-center gap-2">
                                <FiPlus className="text-[#16a085] w-5 h-5" /> HOST BRANCH EVENT
                            </h2>
                            <button onClick={() => setShowCreateModal(false)} className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors">
                                <FiX className="w-4 h-4 text-neutral-600" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateEvent} className="p-6 overflow-y-auto space-y-4 flex-1">
                            {/* Title (80 max) */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Event Title (Max 80 chars)</label>
                                <input
                                    type="text"
                                    maxLength={80}
                                    required
                                    value={formTitle}
                                    onChange={(e) => setFormTitle(e.target.value)}
                                    placeholder="e.g. Asset Optimization Workshop"
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all"
                                />
                            </div>

                            {/* Event Type selection */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Event Type</label>
                                    <select
                                        value={formType}
                                        onChange={(e) => setFormType(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer"
                                    >
                                        <option value="Tournament">🏆 Tournament</option>
                                        <option value="Game jam">🕹️ Game Jam</option>
                                        <option value="Writing contest">✍️ Writing Contest</option>
                                        <option value="Art showcase event">🎨 Art Showcase Challenge</option>
                                        <option value="AMA session">🗣️ AMA Session</option>
                                        <option value="Workshop / masterclass">🎓 Masterclass</option>
                                        <option value="Listening party">🎵 Listening Party</option>
                                        <option value="Community call">📞 Community Call</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Max Seat Capacity</label>
                                    <input
                                        type="number"
                                        min={10}
                                        max={1000}
                                        required
                                        value={formCapacity}
                                        onChange={(e) => setFormCapacity(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-bold"
                                    />
                                </div>
                            </div>

                            {/* Date & Time selection */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Event Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={formDate}
                                        onChange={(e) => setFormDate(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-bold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Start Time (Local)</label>
                                    <input
                                        type="time"
                                        required
                                        value={formTime}
                                        onChange={(e) => setFormTime(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-bold"
                                    />
                                </div>
                            </div>

                            {/* Description (200 max) */}
                            <div>
                                <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Description Summary (Max 200 chars)</label>
                                <textarea
                                    required
                                    maxLength={200}
                                    rows={3}
                                    value={formDesc}
                                    onChange={(e) => setFormDesc(e.target.value)}
                                    placeholder="Write a clear event outline for attendees..."
                                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 focus:border-[#16a085] focus:bg-white outline-none rounded-xl text-sm font-semibold transition-all resize-none"
                                />
                            </div>

                            {/* Linked Resource */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Resource Name (Optional)</label>
                                    <input
                                        type="text"
                                        value={formResourceName}
                                        onChange={(e) => setFormResourceName(e.target.value)}
                                        placeholder="e.g. Design Rules PDF"
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-semibold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Resource URL (Optional)</label>
                                    <input
                                        type="url"
                                        value={formResourceUrl}
                                        onChange={(e) => setFormResourceUrl(e.target.value)}
                                        placeholder="https://docs.google.com/..."
                                        className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 outline-none rounded-xl text-xs font-semibold"
                                    />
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
                                    Host Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
