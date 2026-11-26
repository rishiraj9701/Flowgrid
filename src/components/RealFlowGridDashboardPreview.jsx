import React from "react";
import {
    LayoutDashboard,
    CheckSquare,
    Calendar,
    BarChart3,
    FolderOpen,
    Users,
    Settings,
    HelpCircle,
    LogOut,
    Layers,
    SearchIcon,
    Mail,
    Bell,
    ChevronDown,
    Plus,
    UploadCloud,
    ArrowUpRight,
    Video,
} from "lucide-react";

/**
 * RealFlowGridDashboardPreview:
 * Embeds the exact real FlowGrid Dashboard UI (matching Ghostwriter style):
 * - Sharp-edged / square framed container (rounded-none).
 * - Real Left Sidebar: Flowgrid, Nexus Workspace, Dashboard, Tasks, Calendar, Analytics, Projects, Team, Settings, Help, Exit Demo.
 * - Top Search Bar: "Search projects & people" with mail, bell, user avatar.
 * - Dashboard Header: "Dashboard", "Everything your team is shipping, in one calm place", "Add Project", "Import Data".
 * - 4 Metric Cards: Total Projects (4), Ended Projects (1), Running Projects (3), Pending Projects (0).
 * - Middle Row:
 *    - Project Analytics with real pill bar chart and peak day 74%.
 *    - Reminders: "Nexus Analytics Sprint Review", "Time : 02.00 pm – 04.00 pm", "Start Meeting".
 *    - Project List: Nexus Analytics Dashboard, SaaS Platform Development, Portfolio Website Redesign, AI Interview Preparation.
 */
export const RealFlowGridDashboardPreview = ({ onTryDemo }) => {
    const days = [
        { day: "S", height: "48%", type: "striped" },
        { day: "M", height: "84%", type: "solid-dark" },
        { day: "T", height: "74%", type: "active-peak" },
        { day: "W", height: "94%", type: "solid-dark" },
        { day: "T", height: "88%", type: "striped" },
        { day: "F", height: "64%", type: "striped" },
        { day: "S", height: "78%", type: "striped" },
    ];

    const projects = [
        { name: "Nexus Analytics Dashboard", due: "Nov 20, 2026", color: "bg-blue-50 text-blue-600 border-blue-200" },
        { name: "SaaS Platform Development", due: "Dec 20, 2026", color: "bg-teal-50 text-teal-600 border-teal-200" },
        { name: "Portfolio Website Redesign", due: "Sep 30, 2026", color: "bg-amber-50 text-amber-600 border-amber-200" },
        { name: "AI Interview Preparation", due: "Jan 30, 2027", color: "bg-orange-50 text-orange-600 border-orange-200" },
    ];

    return (
        <div className="relative w-full mx-auto max-w-6xl">
            {/* Ambient soft background halo behind the square frame */}
            <div className="absolute -inset-3 bg-gradient-to-b from-sky-400/30 via-blue-500/20 to-sky-300/10 blur-2xl -z-10" />

            {/* Square sharp-edged Ghostwriter framing with crisp double-border & deep shadow */}
            <div className="relative rounded-none border-2 border-white/90 bg-[#eff1f5] shadow-[0_25px_60px_-15px_rgba(15,23,42,0.25),0_0_0_1px_rgba(203,213,225,0.8)] overflow-hidden text-slate-800 text-left select-none">
                {/* Browser Title Strip */}
                <div className="h-11 border-b border-slate-200/90 bg-white/95 px-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                            <span className="size-2.5 rounded-full bg-red-400" />
                            <span className="size-2.5 rounded-full bg-amber-400" />
                            <span className="size-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="ml-3 text-xs font-semibold text-slate-500 tracking-tight hidden sm:inline-flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            flowgrid.app/dashboard • Nexus Workspace
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onTryDemo}
                            className="text-[11px] font-bold text-blue-600 hover:text-blue-700 bg-white px-2.5 py-1 border border-slate-200 shadow-2xs hover:shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                        >
                            <span>Open Live Dashboard</span>
                            <ArrowUpRight className="size-3" />
                        </button>
                    </div>
                </div>

                {/* Main App Layout Grid */}
                <div className="flex flex-row min-h-[580px] sm:min-h-[640px] bg-[#eff1f5] p-2 sm:p-3 gap-2 sm:gap-3 overflow-hidden">
                    {/* Left Sidebar (Real FlowGrid Sidebar) */}
                    <aside className="w-56 shrink-0 bg-white border border-slate-200/90 rounded-[22px] p-3.5 flex flex-col justify-between hidden md:flex shadow-2xs">
                        <div className="space-y-4">
                            {/* Logo */}
                            <div className="flex items-center gap-2.5 px-2 py-1">
                                <div className="size-7 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-500 text-white flex items-center justify-center shadow-xs">
                                    <Layers className="size-4" />
                                </div>
                                <span className="font-extrabold text-slate-900 tracking-tight text-sm">Flowgrid</span>
                            </div>

                            {/* Workspace Selector */}
                            <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="size-6 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-[11px]">
                                        N
                                    </div>
                                    <div className="truncate">
                                        <div className="text-xs font-bold text-slate-900 truncate">Nexus Workspace</div>
                                        <div className="text-[10px] text-slate-400">Default Space</div>
                                    </div>
                                </div>
                                <ChevronDown className="size-3 text-slate-400" />
                            </div>

                            {/* Nav Links */}
                            <div className="space-y-1">
                                {[
                                    { icon: LayoutDashboard, label: "Dashboard", active: true },
                                    { icon: CheckSquare, label: "Tasks", badge: "10" },
                                    { icon: Calendar, label: "Calendar" },
                                    { icon: BarChart3, label: "Analytics" },
                                    { icon: FolderOpen, label: "Projects" },
                                    { icon: Users, label: "Team" },
                                ].map((item, idx) => (
                                    <div
                                        key={idx}
                                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                                            item.active
                                                ? "bg-slate-900 text-white shadow-2xs"
                                                : "text-slate-600 hover:bg-slate-100/70"
                                        }`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <item.icon className="size-4" />
                                            <span>{item.label}</span>
                                        </div>
                                        {item.badge && (
                                            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-700 font-bold">
                                                {item.badge}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar Footer Menu */}
                        <div className="space-y-1 pt-3 border-t border-slate-100 text-xs">
                            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-slate-600 hover:bg-slate-50 font-medium">
                                <Settings className="size-4 text-slate-400" />
                                <span>Settings</span>
                            </div>
                            <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-slate-600 hover:bg-slate-50 font-medium">
                                <HelpCircle className="size-4 text-slate-400" />
                                <span>Help</span>
                            </div>
                            <div
                                onClick={onTryDemo}
                                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-rose-600 hover:bg-rose-50 font-semibold cursor-pointer"
                            >
                                <LogOut className="size-4 text-rose-500" />
                                <span>Exit Demo</span>
                            </div>
                        </div>
                    </aside>

                    {/* Main Canvas Area */}
                    <div className="flex-1 flex flex-col min-w-0 overflow-hidden space-y-2.5">
                        {/* Top Navbar */}
                        <header className="h-14 bg-white/95 border border-slate-200/90 rounded-[20px] px-4 flex items-center justify-between shadow-2xs">
                            <div className="flex items-center gap-2 max-w-md w-full">
                                <SearchIcon className="size-4 text-slate-400" />
                                <span className="text-xs text-slate-400 font-medium truncate">
                                    Search projects &amp; people... (Ctrl + K)
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 relative">
                                    <Mail className="size-3.5" />
                                    <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rose-500" />
                                </div>
                                <div className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 relative">
                                    <Bell className="size-3.5" />
                                    <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rose-500" />
                                </div>
                                <div className="flex items-center gap-2 pl-2">
                                    <div className="size-8 rounded-full bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center">
                                        RR
                                    </div>
                                    <div className="hidden sm:block text-left">
                                        <div className="text-xs font-bold text-slate-900 leading-tight">Rishi Raj</div>
                                        <div className="text-[10px] text-slate-400 leading-tight">Workspace Lead</div>
                                    </div>
                                </div>
                            </div>
                        </header>

                        {/* Real Dashboard Body */}
                        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
                            {/* Dashboard Header */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-white/70 border border-slate-200/70 rounded-[20px] p-4 shadow-2xs">
                                <div>
                                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 leading-tight">
                                        Dashboard
                                    </h2>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Everything your team is shipping, in one calm place.
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={onTryDemo}
                                        className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
                                    >
                                        <Plus className="size-3.5" />
                                        <span>Add Project</span>
                                    </button>
                                    <button
                                        type="button"
                                        className="px-3.5 py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 shadow-2xs"
                                    >
                                        <UploadCloud className="size-3.5 text-slate-500" />
                                        <span>Import Data</span>
                                    </button>
                                </div>
                            </div>

                            {/* 4 Summary Metric Cards */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                                {[
                                    { title: "Total Projects", count: "4", change: "5 ^ Increased from last month" },
                                    { title: "Ended Projects", count: "1", change: "4 ^ Increased from last month" },
                                    { title: "Running Projects", count: "3", change: "1 ^ Increased from last month" },
                                    { title: "Pending Projects", count: "0", change: "0 v Decreased from last month" },
                                ].map((stat, i) => (
                                    <div
                                        key={i}
                                        className="bg-white border border-slate-200/90 rounded-[20px] p-4 shadow-2xs flex flex-col justify-between min-h-[125px]"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-medium text-slate-700">{stat.title}</span>
                                            <div className="size-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                                                <ArrowUpRight className="size-3" />
                                            </div>
                                        </div>
                                        <div className="text-3xl font-extrabold text-slate-900 my-1">{stat.count}</div>
                                        <div className="text-[10px] text-slate-500 font-medium truncate">{stat.change}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Middle Row: Analytics Summary, Reminders, Project List */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
                                {/* Project Analytics */}
                                <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-[22px] p-4 shadow-2xs flex flex-col justify-between">
                                    <h3 className="text-sm font-bold text-slate-900">Project Analytics</h3>
                                    <div className="pt-4 pb-1">
                                        <div className="flex items-end justify-between gap-2 h-32 px-1">
                                            {days.map((item, idx) => {
                                                const isPeak = item.type === "active-peak";
                                                const isSolid = item.type === "solid-dark";
                                                return (
                                                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end">
                                                        {isPeak && (
                                                            <div className="mb-1 px-1.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-900 shadow-2xs">
                                                                74%
                                                            </div>
                                                        )}
                                                        <div
                                                            className={`w-full max-w-[28px] rounded-full ${
                                                                isPeak
                                                                    ? "bg-gradient-to-b from-blue-400 to-indigo-600"
                                                                    : isSolid
                                                                    ? "bg-slate-900"
                                                                    : "bg-slate-200"
                                                            }`}
                                                            style={{ height: item.height }}
                                                        />
                                                        <span className="text-[10px] font-semibold text-slate-400 mt-2">
                                                            {item.day}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>

                                {/* Reminders */}
                                <div className="lg:col-span-3 bg-white border border-slate-200/90 rounded-[22px] p-4 shadow-2xs flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-900">Reminders</h3>
                                        <div className="mt-3">
                                            <h4 className="text-base font-bold text-blue-900 tracking-tight leading-snug">
                                                Nexus Analytics Sprint Review
                                            </h4>
                                            <p className="text-[11px] font-medium text-slate-500 mt-1">
                                                Time : 02.00 pm – 04.00 pm
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <button
                                            type="button"
                                            onClick={onTryDemo}
                                            className="w-full py-2.5 px-3 rounded-full bg-slate-900 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-2xs"
                                        >
                                            <Video className="size-3.5" />
                                            <span>Start Meeting</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Projects List */}
                                <div className="lg:col-span-4 bg-white border border-slate-200/90 rounded-[22px] p-4 shadow-2xs flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-sm font-bold text-slate-900">Project</h3>
                                            <span className="text-[11px] font-bold text-slate-700 px-2 py-0.5 rounded-full border border-slate-200">
                                                4 Active
                                            </span>
                                        </div>
                                        <div className="space-y-2 mt-2">
                                            {projects.map((p, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100"
                                                >
                                                    <div className="truncate">
                                                        <div className="text-xs font-bold text-slate-900 truncate">
                                                            {p.name}
                                                        </div>
                                                        <div className="text-[10px] text-slate-400">Due date: {p.due}</div>
                                                    </div>
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${p.color}`}>
                                                        Active
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RealFlowGridDashboardPreview;
