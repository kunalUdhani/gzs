import React, { memo, useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
    FiGlobe, FiCode, FiCrosshair, FiVideo, FiBriefcase, FiPenTool, FiEdit3, 
    FiMusic, FiUsers, FiMessageCircle, FiCalendar, FiStar 
} from 'react-icons/fi';

import { CommunityPermissionsProvider } from '@context/CommunityPermissionsContext';
import Navbar from '@components/Navbar';
import Footer from '@components/Footer';

const BRANCHES = [
    { 
        id: 'dev', 
        label: 'Game Creation & Dev', 
        path: '/community/dev', 
        icon: FiCode, 
        members: '14.2k', 
        latestPost: 'Stuck on compute shaders integration. Anyone got tips?', 
        badge: 'Jam Active', 
        enrolled: true,
        color: 'border-blue-500'
    },
    { 
        id: 'esports', 
        label: 'Esports, Play & Perf', 
        path: '/community/esports', 
        icon: FiCrosshair, 
        members: '22.1k', 
        latestPost: 'Looking for a dedicated IGL for Tier 2 Scrims...', 
        badge: 'Weekly Cup', 
        enrolled: true,
        color: 'border-red-500'
    },
    { 
        id: 'content', 
        label: 'Content & Media', 
        path: '/community/content', 
        icon: FiVideo, 
        members: '18.4k', 
        latestPost: 'Next co-streaming proposal scheduled for Friday...', 
        badge: 'AMA Scheduled', 
        enrolled: false,
        color: 'border-purple-500'
    },
    { 
        id: 'business', 
        label: 'Business & Strategy', 
        path: '/community/business', 
        icon: FiBriefcase, 
        members: '4.2k', 
        latestPost: 'Steam Store visibility settings checklist added.', 
        badge: null, 
        enrolled: false,
        color: 'border-emerald-500'
    },
    { 
        id: 'art', 
        label: 'Art & Visuals', 
        path: '/community/art', 
        icon: FiPenTool, 
        members: '12.8k', 
        latestPost: 'Cyberpunk challenge entries close next week.', 
        badge: 'Challenge Active', 
        enrolled: true,
        color: 'border-pink-500'
    },
    { 
        id: 'writing', 
        label: 'Writing & Narrative', 
        path: '/community/writing', 
        icon: FiEdit3, 
        members: '6.5k', 
        latestPost: 'Lore guide draft updated for review in #feedback...', 
        badge: null, 
        enrolled: false,
        color: 'border-amber-500'
    },
    { 
        id: 'audio', 
        label: 'Music & Audio', 
        path: '/community/audio', 
        icon: FiMusic, 
        members: '5.1k', 
        latestPost: 'Ableton live mix tips shared in mixing-help.', 
        badge: 'Listening Party', 
        enrolled: false,
        color: 'border-cyan-500'
    },
    { 
        id: 'general', 
        label: 'General Discussion', 
        path: '/community/general', 
        icon: FiMessageCircle, 
        members: '45.2k', 
        latestPost: 'Casual gaming meetup this weekend in New York!', 
        badge: null, 
        enrolled: true,
        color: 'border-neutral-500'
    },
    { 
        id: 'newcomers', 
        label: 'Newcomers', 
        path: '/community/newcomers', 
        icon: FiUsers, 
        members: '8.4k', 
        latestPost: 'Read onboarding documentation for master profile creation.', 
        badge: 'Intro Session', 
        enrolled: true,
        color: 'border-indigo-500'
    },
];

const CommunityLayout = memo(() => {
    const location = useLocation();
    const [friends, setFriends] = useState([
        { name: 'Alexios_Dev', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=alexios', branch: 'Game Creation & Dev', online: true },
        { name: 'Sarah.esports', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=sarah', branch: 'Esports, Play & Perf', online: true },
        { name: 'ConceptKai', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=kai', branch: 'Art & Visuals', online: true }
    ]);

    return (
        <CommunityPermissionsProvider>
            <div className="theme-community flex flex-col h-screen bg-[#f7f9fc] text-neutral-800 font-body overflow-hidden">
                {/* Navbar */}
                <div className="shrink-0 bg-white border-b border-neutral-200/80 shadow-sm">
                    <Navbar />
                </div>

                {/* 3 Column Layout */}
                <div className="flex-1 flex overflow-hidden w-full mx-auto max-w-[1600px]">
                    {/* Left Sidebar: Detailed Branch Navigation Cards */}
                    <aside className="w-80 flex-shrink-0 bg-white border-r border-neutral-200/85 overflow-y-auto hidden lg:block p-4 space-y-4">
                        <div>
                            <div className="flex items-center justify-between mb-4 px-2">
                                <h3 className="text-[10px] font-black tracking-widest uppercase text-neutral-400">Platform Branches</h3>
                                <NavLink 
                                    to="/community" 
                                    end
                                    className={({ isActive }) => `text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded transition-colors ${isActive ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:bg-neutral-100'}`}
                                >
                                    Global Hub
                                </NavLink>
                            </div>
                            
                            <div className="space-y-3">
                                {BRANCHES.map(branch => {
                                    const isActive = location.pathname.startsWith(branch.path);
                                    const Icon = branch.icon;
                                    return (
                                        <NavLink
                                            key={branch.id}
                                            to={branch.path}
                                            className={`block p-3 rounded-2xl border transition-all duration-205 text-left relative ${
                                                isActive 
                                                ? 'bg-neutral-900 border-neutral-950 text-white shadow-md scale-98' 
                                                : branch.enrolled 
                                                ? `bg-white border-l-4 ${branch.color} border-neutral-200/80 hover:border-neutral-350 hover:shadow-sm`
                                                : 'bg-white border-neutral-200/60 hover:border-neutral-300 opacity-85 hover:opacity-100 hover:shadow-xs'
                                            }`}
                                        >
                                            <div className="flex items-start gap-2.5">
                                                <div className={`p-2 rounded-xl border shrink-0 ${isActive ? 'bg-white/10 border-white/20 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-500'}`}>
                                                    <Icon className="w-4 h-4" />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex justify-between items-center gap-1.5">
                                                        <h4 className="font-bold text-xs truncate leading-tight">{branch.label}</h4>
                                                        {branch.badge && (
                                                            <span className="bg-[#16a085] text-white text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0">
                                                                {branch.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className={`text-[9px] font-semibold mt-0.5 ${isActive ? 'text-white/60' : 'text-neutral-400'}`}>
                                                        👤 {branch.members} active
                                                    </p>
                                                    <p className={`text-[10px] font-medium truncate mt-1.5 leading-tight ${isActive ? 'text-white/80' : 'text-neutral-500'}`}>
                                                        {branch.latestPost}
                                                    </p>
                                                </div>
                                            </div>
                                        </NavLink>
                                    );
                                })}
                            </div>
                        </div>
                    </aside>

                    {/* Center Feed */}
                    <main className="flex-1 overflow-y-auto relative bg-[#f7f9fc] border-r border-neutral-250/20">
                        <Outlet />
                    </main>

                    {/* Right Sidebar: Connections, Online friends, Recommended connections */}
                    <aside className="w-72 flex-shrink-0 bg-white border-l border-neutral-200/85 overflow-y-auto hidden xl:block p-6 space-y-6">
                        {/* Friends Online */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black tracking-widest uppercase text-neutral-400 flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white shadow-sm animate-pulse"></span> 
                                Friends Online ({friends.length})
                            </h3>
                            <div className="space-y-3">
                                {friends.map((friend, idx) => (
                                    <div key={idx} className="flex items-center gap-3 cursor-pointer hover:bg-neutral-50 p-1 rounded-lg transition-colors">
                                        <div className="relative">
                                            <img src={friend.avatar} alt={friend.name} className="w-9 h-9 rounded-full border border-neutral-200" />
                                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-neutral-800 leading-tight">{friend.name}</p>
                                            <p className="text-[8px] font-black text-[#16a085] uppercase tracking-widest mt-0.5">{friend.branch}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="h-px bg-neutral-100"></div>

                        {/* Who is New */}
                        <div className="space-y-3">
                            <h3 className="text-[10px] font-black tracking-widest uppercase text-neutral-400">Who is New</h3>
                            <div className="flex -space-x-2 items-center">
                                <img className="w-8 h-8 rounded-full border-2 border-white bg-blue-100" src="https://api.dicebear.com/7.x/adventurer/svg?seed=user1" alt="avatar" />
                                <img className="w-8 h-8 rounded-full border-2 border-white bg-purple-100" src="https://api.dicebear.com/7.x/adventurer/svg?seed=user2" alt="avatar" />
                                <img className="w-8 h-8 rounded-full border-2 border-white bg-pink-100" src="https://api.dicebear.com/7.x/adventurer/svg?seed=user3" alt="avatar" />
                                <div className="w-8 h-8 rounded-full border-2 border-white bg-neutral-100 flex items-center justify-center text-[9px] font-black text-neutral-500">+12</div>
                            </div>
                        </div>

                        <div className="h-px bg-neutral-100"></div>

                        {/* Recommended connections */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black tracking-widest uppercase text-neutral-400">Recommended Connections</h3>
                            <div className="bg-neutral-50 border border-neutral-200/80 p-4 rounded-2xl space-y-3">
                                <div className="flex items-center gap-2">
                                    <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=rec" alt="avatar" className="w-7 h-7 rounded-full border border-neutral-200" />
                                    <div>
                                        <p className="text-xs font-bold text-neutral-800">David G</p>
                                        <p className="text-[8px] font-black text-neutral-400 uppercase tracking-widest">Skill Match: Unreal Engine</p>
                                    </div>
                                </div>
                                <button className="w-full py-2 border border-neutral-200 text-neutral-700 bg-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:border-neutral-400 transition-all">
                                    Connect
                                </button>
                            </div>
                        </div>

                    </aside>
                </div>
            </div>
        </CommunityPermissionsProvider>
    );
});

export default CommunityLayout;
