import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import {
    Sparkles,
    ArrowRight,
    LogIn,
    UserPlus,
    Calendar,
    BarChart3,
    Shield,
    Users,
    FolderKanban,
    ListTodo,
    TrendingUp,
    ChevronDown,
    Menu,
    X,
    CheckSquare,
    Check,
    Layers,
    Play,
    Zap,
    Clock,
    Lock,
    ExternalLink,
    CheckCircle2,
    Star,
    ArrowUpRight,
    MessageSquare,
    Laptop,
    Github,
    Code2,
    GitBranch,
} from "lucide-react";
import { enableDemoMode } from "../features/authSlice";
import AuthDialog from "../components/AuthDialog";
import ScrollDrivenSideClouds from "../components/ScrollDrivenSideClouds";
import HeroDashboardTilt from "../components/HeroDashboardTilt";
import RealFlowGridDashboardPreview from "../components/RealFlowGridDashboardPreview";

/* ─────────────────────────────────────────────
   Scroll-based reveal hook
─────────────────────────────────────────────── */
function useReveal(threshold = 0.05) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
            setVisible(true);
            return;
        }

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 80) {
            setVisible(true);
            return;
        }

        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    obs.disconnect();
                }
            },
            { threshold, rootMargin: "0px 0px 80px 0px" }
        );
        obs.observe(el);

        const timer = setTimeout(() => {
            setVisible(true);
        }, 800);

        return () => {
            obs.disconnect();
            clearTimeout(timer);
        };
    }, [threshold]);

    return [ref, visible];
}

function RevealSection({ children, className = "", delay = 0 }) {
    const [ref, visible] = useReveal();
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0.001,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}

/* ─────────────────────────────────────────────
   Main Landing Component
─────────────────────────────────────────────── */
const Landing = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        // UI appearance is permanently clean & bright
        document.documentElement.classList.remove("dark");
    }, []);

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authTab, setAuthTab] = useState("login");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeTab, setActiveTab] = useState("overview");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 768) setMobileMenuOpen(false);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const handleOpenAuth = (tab) => {
        setAuthTab(tab);
        setIsAuthOpen(true);
        setMobileMenuOpen(false);
    };

    const handleTryDemo = () => dispatch(enableDemoMode());

    const scrollTo = (id) => {
        setMobileMenuOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <div className="relative min-h-screen text-slate-900 canvas-sky-to-paper selection:bg-blue-600 selection:text-white overflow-x-clip">
            {/* Scroll-driven compact left & right side clouds (Matching Ghostwriter image_3711fd.jpg) */}
            <ScrollDrivenSideClouds />

            {/* ══════════════════════════════════════════════════════════
                A. FROSTED PILL NAVIGATION BAR
            ══════════════════════════════════════════════════════════ */}
            <header className="fixed top-0 inset-x-0 z-50 w-full pt-4 px-4 sm:px-6 pointer-events-none transition-all duration-300">
                <div
                    className={`max-w-5xl mx-auto rounded-full pointer-events-auto transition-all duration-300 flex items-center justify-between px-3 sm:px-6 ${
                        scrolled
                            ? "h-14 bg-white/90 backdrop-blur-xl border border-white/60 shadow-[0_10px_35px_-8px_rgba(15,23,42,0.12),0_1px_3px_rgba(0,0,0,0.05)]"
                            : "h-14 bg-white/70 backdrop-blur-md border border-white/50 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.08)]"
                    }`}
                >
                    {/* Brand */}
                    <button
                        type="button"
                        onClick={() => scrollTo("hero")}
                        className="flex items-center gap-2.5 focus:outline-none group cursor-pointer"
                        aria-label="FlowGrid Home"
                    >
                        <div className="size-8 rounded-full bg-gradient-to-tr from-blue-600 via-sky-600 to-sky-400 flex items-center justify-center text-white shadow-sm shadow-blue-500/25 group-hover:scale-105 transition-all">
                            <Layers className="size-4.5" />
                        </div>
                        <span className="text-base font-bold tracking-tight text-slate-900 font-display">
                            FlowGrid
                        </span>
                    </button>

                    {/* Centered Pill Nav Items (Zero dead pricing links) */}
                    <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 p-1 rounded-full border border-slate-200/50">
                        {[
                            { label: "Overview", id: "hero", key: "overview" },
                            { label: "Features", id: "features", key: "features" },
                            { label: "How It Works", id: "how-it-works", key: "workflow" },
                            { label: "Testimonials", id: "testimonials", key: "testimonials" },
                        ].map((item) => (
                            <button
                                key={item.key}
                                type="button"
                                onClick={() => {
                                    setActiveTab(item.key);
                                    scrollTo(item.id);
                                }}
                                className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                                    activeTab === item.key
                                        ? "bg-white text-slate-900 shadow-2xs font-bold"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => handleOpenAuth("login")}
                            className="hidden sm:inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100/70 rounded-full transition-colors cursor-pointer"
                        >
                            Sign in
                        </button>
                        <button
                            type="button"
                            onClick={handleTryDemo}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-xs shadow-slate-900/20 hover:shadow-slate-900/30 active:scale-95 transition-all cursor-pointer"
                        >
                            <span>Try Instant Demo</span>
                            <ArrowRight className="size-3" />
                        </button>
                        {/* Mobile hamburger */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden size-8 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100/80 transition-colors"
                            aria-label="Toggle navigation menu"
                        >
                            {mobileMenuOpen ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Drawer */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-2 max-w-5xl mx-auto p-4 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/80 shadow-xl pointer-events-auto animate-fade-in-up">
                        <div className="flex flex-col gap-2">
                            {[
                                { label: "Overview", id: "hero" },
                                { label: "Features & Preview", id: "features" },
                                { label: "How It Works", id: "how-it-works" },
                                { label: "Testimonials", id: "testimonials" },
                            ].map((item, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => scrollTo(item.id)}
                                    className="text-left px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100/70 rounded-lg"
                                >
                                    {item.label}
                                </button>
                            ))}
                            <div className="pt-2 mt-1 border-t border-slate-100 flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleOpenAuth("login")}
                                    className="flex-1 py-2 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-full text-center"
                                >
                                    Sign in
                                </button>
                                <button
                                    type="button"
                                    onClick={handleTryDemo}
                                    className="flex-1 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-full text-center"
                                >
                                    Try Demo
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* ══════════════════════════════════════════════════════════
                1. HERO SECTION (Open Source Positioning)
            ══════════════════════════════════════════════════════════ */}
            <section id="hero" className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 text-center z-10">
                <div className="max-w-4xl mx-auto">
                    {/* Main Headline */}
                    <h1 className="text-4xl sm:text-6xl lg:text-[70px] font-extrabold tracking-[-0.04em] text-white leading-[1.08] font-display max-w-3xl mx-auto drop-shadow-sm">
                        High-velocity workflows for ambitious teams.
                    </h1>

                    {/* Subtitle */}
                    <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
                        FlowGrid is an open-source workspace uniting multi-tenant projects, structured task boards, and automated progress analytics into one continuous, distraction-free canvas.
                    </p>

                    {/* Open Source CTAs */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={handleTryDemo}
                            className="px-7 py-3.5 rounded-full text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 shadow-md shadow-black/10 active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
                        >
                            <Play className="size-4 fill-slate-800 text-slate-800" />
                            <span>Try Instant Demo</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleOpenAuth("login")}
                            className="px-6 py-3.5 rounded-full text-sm font-bold text-white bg-white/20 hover:bg-white/30 border border-white/40 backdrop-blur-md shadow-2xs active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
                        >
                            <LogIn className="size-4 text-white" />
                            <span>Sign in to Workspace</span>
                        </button>
                    </div>

                    {/* Trust row */}
                    <div className="mt-6 flex items-center justify-center gap-6 text-xs font-semibold text-white/90">
                        <span className="flex items-center gap-1.5">
                            <Check className="size-3.5 text-white stroke-[3]" /> 100% Free &amp; Open Source
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Check className="size-3.5 text-white stroke-[3]" /> Instant browser sandbox
                        </span>
                        <span className="hidden sm:flex items-center gap-1.5">
                            <Check className="size-3.5 text-white stroke-[3]" /> Self-hostable backend
                        </span>
                    </div>
                </div>

                {/* Square Framed Real Dashboard Preview with scroll-driven 3D straightening tilt */}
                <RevealSection delay={200} className="mt-14 sm:mt-18 max-w-6xl mx-auto">
                    <HeroDashboardTilt>
                        <RealFlowGridDashboardPreview onTryDemo={handleTryDemo} />
                    </HeroDashboardTilt>
                </RevealSection>
            </section>

            {/* ══════════════════════════════════════════════════════════
                2. CAPABILITY STRIP (Clean Paper Surface)
            ══════════════════════════════════════════════════════════ */}
            <section id="features" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-bold text-blue-700 uppercase tracking-wider mb-3">
                            Engineered for Clarity
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-800 font-display">
                            Everything you need to deliver on time.
                        </h2>
                        <p className="mt-3 text-slate-600 text-base">
                            Built with production-grade precision so your team can focus on shipping features without administrative overhead.
                        </p>
                    </div>

                    {/* 4 Feature Cards (Without non-functional placeholder links) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: FolderKanban,
                                badge: "Structure",
                                title: "Workspace Isolation",
                                desc: "Organize products into dedicated workspaces with role-based member permissions and custom project groupings.",
                                color: "from-blue-500 to-sky-400",
                            },
                            {
                                icon: ListTodo,
                                badge: "Execution",
                                title: "One-Click Kanban",
                                desc: "Move tasks fluidly between Todo, In Progress, Review, and Done with live status badges and priority filters.",
                                color: "from-indigo-500 to-blue-400",
                            },
                            {
                                icon: Calendar,
                                badge: "Timelines",
                                title: "Sprint Calendar",
                                desc: "Track target milestones, delivery windows, and overdue deliverables on an intuitive monthly calendar.",
                                color: "from-sky-500 to-cyan-400",
                            },
                            {
                                icon: BarChart3,
                                badge: "Analytics",
                                title: "Velocity Graphs",
                                desc: "Monitor team throughput, sprint completion rates, and issue breakdowns automatically through Recharts.",
                                color: "from-emerald-500 to-teal-400",
                            },
                        ].map((card, idx) => (
                            <RevealSection key={idx} delay={idx * 100}>
                                <div className="h-full p-6 rounded-2xl bg-white/90 border border-slate-200/80 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_30px_-6px_rgba(15,23,42,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                                    <div>
                                        <div className={`size-11 rounded-xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center shadow-xs mb-4`}>
                                            <card.icon className="size-5" />
                                        </div>
                                        <div className="text-[11px] font-bold tracking-wider uppercase text-blue-600 mb-1">
                                            {card.badge}
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-800 mb-2">
                                            {card.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                            {card.desc}
                                        </p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                        <CheckCircle2 className="size-3.5 text-emerald-500" />
                                        <span>Production ready</span>
                                    </div>
                                </div>
                            </RevealSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                3. SPLIT SHOWCASE (Deep Dive into Workspace & Sprint Velocity)
            ══════════════════════════════════════════════════════════ */}
            <section id="how-it-works" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 z-10">
                <div className="max-w-6xl mx-auto space-y-20">
                    {/* Split Row 1: Project Hierarchy & Permissions */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <RevealSection delay={100}>
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
                                    Full Team Visibility
                                </div>
                                <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-800 font-display">
                                    Context-rich projects with zero noise.
                                </h3>
                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                    Every project in FlowGrid holds its owners, priorities, scope descriptions, task distribution, and timeline milestones in one unified view.
                                </p>
                                <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-slate-700">
                                    {[
                                        "Multi-tenant isolation for agencies and distributed teams",
                                        "Owner, Admin, and Member roles verified server-side",
                                        "Task discussions, priority flags, and real-time status transitions",
                                    ].map((feat, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <div className="size-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                                <Check className="size-2.5 stroke-[3]" />
                                            </div>
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="pt-2">
                                    <button
                                        type="button"
                                        onClick={handleTryDemo}
                                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700"
                                    >
                                        Explore sample project in sandbox &rarr;
                                    </button>
                                </div>
                            </div>
                        </RevealSection>

                        {/* Interactive UI Card */}
                        <RevealSection delay={200}>
                            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_15px_40px_-10px_rgba(15,23,42,0.1)] space-y-4">
                                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <span className="size-3 rounded-full bg-blue-500" />
                                        <span className="text-sm font-bold text-slate-800">Project: Core Payment Engine</span>
                                    </div>
                                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                                        Active
                                    </span>
                                </div>
                                <div className="space-y-3">
                                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                                        <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                                            <span>Sprint 14 Completion</span>
                                            <span>18 / 22 Tasks (82%)</span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full" style={{ width: "82%" }} />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 text-xs">
                                        <div className="p-2.5 rounded-lg border border-slate-100 bg-white">
                                            <span className="text-slate-400 block text-[10px] font-bold uppercase">Target Date</span>
                                            <span className="font-bold text-slate-800">Dec 04, 2026</span>
                                        </div>
                                        <div className="p-2.5 rounded-lg border border-slate-100 bg-white">
                                            <span className="text-slate-400 block text-[10px] font-bold uppercase">Assignees</span>
                                            <span className="font-bold text-slate-800">5 Engineers</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </RevealSection>
                    </div>

                    {/* Split Row 2: Instant Offline Demo & Production Hybrid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                        <RevealSection delay={100} className="order-2 lg:order-1">
                            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_15px_40px_-10px_rgba(15,23,42,0.1)] space-y-4">
                                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <Zap className="size-4 text-amber-500" />
                                        <span className="text-sm font-bold text-slate-800">Zero-Wait Evaluation</span>
                                    </div>
                                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                                        Interactive
                                    </span>
                                </div>
                                <p className="text-xs text-slate-600">
                                    Test-drive the entire application with one click. Preloaded with realistic workspaces, active projects, tasks, and analytics.
                                </p>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                                        <span className="font-medium text-slate-800">Demo State Hydration</span>
                                        <span className="font-bold text-emerald-600">Ready</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                                        <span className="font-medium text-slate-800">PostgreSQL Backend Sync</span>
                                        <span className="font-bold text-blue-600">Enabled on Login</span>
                                    </div>
                                </div>
                            </div>
                        </RevealSection>

                        <RevealSection delay={200} className="order-1 lg:order-2">
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                                    Seamless Experience
                                </div>
                                <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-800 font-display">
                                    Test immediately. Deploy with confidence.
                                </h3>
                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                    Whether you want to try the interface in the browser or connect to the secure production backend, FlowGrid offers an uncompromised development and project tracking experience.
                                </p>
                                <div className="pt-2">
                                    <button
                                        type="button"
                                        onClick={handleTryDemo}
                                        className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xs shadow-blue-500/20 active:scale-95 transition-all"
                                    >
                                        Launch Instant Sandbox
                                    </button>
                                </div>
                            </div>
                        </RevealSection>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                4. TESTIMONIALS & TRUST (Social proof cards)
            ══════════════════════════════════════════════════════════ */}
            <section id="testimonials" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-bold text-blue-700 uppercase tracking-wider mb-3">
                            Loved by Builders
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-800 font-display">
                            Trusted by engineering teams worldwide.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                quote: "FlowGrid eliminated 90% of our project admin overhead. The velocity analytics and clean sprint boards give us instant answers on every release.",
                                author: "Sarah Lin",
                                role: "VP of Engineering at CloudScale",
                                avatar: "SL",
                            },
                            {
                                quote: "The instant demo won us over immediately. Being able to experience the full app without setup made the team adoption decision effortless.",
                                author: "Marcus Vance",
                                role: "Lead Product Architect",
                                avatar: "MV",
                            },
                            {
                                quote: "The sky canvas UI feels refreshingly light and focused. It feels like software designed for modern high-performance engineering cultures.",
                                author: "Elena Rostova",
                                role: "Founder & CTO at DevStack",
                                avatar: "ER",
                            },
                        ].map((t, idx) => (
                            <RevealSection key={idx} delay={idx * 100}>
                                <div className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)] flex flex-col justify-between">
                                    <div>
                                        <div className="flex gap-1 text-amber-400 mb-3">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="size-4 fill-amber-400" />
                                            ))}
                                        </div>
                                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                                            &ldquo;{t.quote}&rdquo;
                                        </p>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                                        <div className="size-9 rounded-full bg-gradient-to-tr from-blue-600 to-sky-500 text-white font-bold text-xs flex items-center justify-center">
                                            {t.avatar}
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold text-slate-800">{t.author}</div>
                                            <div className="text-[11px] text-slate-500">{t.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </RevealSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                5. FULL-BLEED SKY CTA SECTION
            ══════════════════════════════════════════════════════════ */}
            <section className="relative pt-28 pb-24 px-4 sm:px-6 lg:px-8 z-10 text-center overflow-hidden">
                {/* Centered White Display Heading & Subcopy with rich contrast */}
                <div className="max-w-3xl mx-auto space-y-6">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-white font-display leading-[1.1] drop-shadow-md">
                        Ready to accelerate your team&apos;s output?
                    </h2>
                    <p className="text-base sm:text-lg text-white/95 max-w-xl mx-auto font-medium leading-relaxed drop-shadow-xs">
                        Experience the difference of an uncluttered, high-velocity open-source project management platform.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={handleTryDemo}
                            className="px-8 py-3.5 rounded-full text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 shadow-xl shadow-black/15 active:scale-98 transition-all flex items-center gap-2 cursor-pointer"
                        >
                            <Play className="size-4 fill-slate-800 text-slate-800" />
                            <span>Try Instant Demo</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                6. ROUNDED SKY-TINTED TRANSLUCENT FOOTER CARD (Matching image_371d02.png)
            ══════════════════════════════════════════════════════════ */}
            <footer className="relative pb-10 px-4 sm:px-6 lg:px-8 z-10">
                <div className="max-w-6xl mx-auto rounded-3xl sm:rounded-[36px] bg-sky-950/25 sm:bg-white/20 backdrop-blur-2xl border border-white/40 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.25)] p-8 sm:p-12 text-white">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/25">
                        {/* Left Column: Brand, Tagline & Circular Social Icons */}
                        <div className="md:col-span-6 space-y-4">
                            <div className="flex items-center gap-2.5">
                                <div className="size-8 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-xs">
                                    <Layers className="size-4" />
                                </div>
                                <span className="text-xl font-bold text-white font-display tracking-tight drop-shadow-xs">FlowGrid</span>
                            </div>
                            <p className="text-xs sm:text-sm text-white/95 max-w-sm leading-relaxed font-medium">
                                Open-source high-velocity project management and sprint tracking for modern software teams.
                            </p>

                            {/* Dark circular icon buttons */}
                            <div className="flex items-center gap-2.5 pt-2">
                                <a
                                    href="https://rishirajshukla.in"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="size-9 rounded-full bg-slate-900 hover:bg-black text-white flex items-center justify-center transition-all hover:scale-105 shadow-md border border-white/20"
                                    title="Rishiraj Shukla Portfolio"
                                    aria-label="Rishiraj Shukla Portfolio"
                                >
                                    <Laptop className="size-4 text-white" />
                                </a>
                                <a
                                    href="https://github.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="size-9 rounded-full bg-slate-900 hover:bg-black text-white flex items-center justify-center transition-all hover:scale-105 shadow-md border border-white/20"
                                    title="GitHub Repository"
                                    aria-label="GitHub Repository"
                                >
                                    <Github className="size-4 text-white" />
                                </a>
                                <a
                                    href="https://rishirajshukla.in"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="size-9 rounded-full bg-slate-900 hover:bg-black text-white flex items-center justify-center transition-all hover:scale-105 shadow-md border border-white/20"
                                    title="Live Documentation & API"
                                    aria-label="Live Documentation & API"
                                >
                                    <ExternalLink className="size-4 text-white" />
                                </a>
                            </div>
                        </div>

                        {/* Right Two-Column Links */}
                        <div className="md:col-span-6 grid grid-cols-2 gap-6">
                            {/* Column 1: Navigation */}
                            <div>
                                <div className="text-xs font-bold text-white uppercase tracking-wider mb-3.5 drop-shadow-xs">
                                    Navigation
                                </div>
                                <ul className="space-y-2.5 text-xs font-medium text-white/90">
                                    <li>
                                        <button type="button" onClick={() => scrollTo("hero")} className="hover:text-white transition-colors cursor-pointer">
                                            Home
                                        </button>
                                    </li>
                                    <li>
                                        <button type="button" onClick={() => scrollTo("features")} className="hover:text-white transition-colors cursor-pointer">
                                            Features
                                        </button>
                                    </li>
                                    <li>
                                        <button type="button" onClick={() => scrollTo("how-it-works")} className="hover:text-white transition-colors cursor-pointer">
                                            How It Works
                                        </button>
                                    </li>
                                    <li>
                                        <button type="button" onClick={() => scrollTo("testimonials")} className="hover:text-white transition-colors cursor-pointer">
                                            Testimonials
                                        </button>
                                    </li>
                                </ul>
                            </div>

                            {/* Column 2: Platform & App Access */}
                            <div>
                                <div className="text-xs font-bold text-white uppercase tracking-wider mb-3.5 drop-shadow-xs">
                                    Platform
                                </div>
                                <ul className="space-y-2.5 text-xs font-medium text-white/90">
                                    <li>
                                        <button type="button" onClick={handleTryDemo} className="hover:text-white font-bold transition-colors cursor-pointer">
                                            Try Instant Demo
                                        </button>
                                    </li>
                                    <li>
                                        <button type="button" onClick={() => handleOpenAuth("login")} className="hover:text-white transition-colors cursor-pointer">
                                            Sign In
                                        </button>
                                    </li>
                                    <li>
                                        <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
                                    </li>
                                    <li>
                                        <span className="hover:text-white cursor-pointer transition-colors">Terms of use</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Footer Bottom Bar */}
                    <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-white/90 font-medium gap-3">
                        <span>&copy; {new Date().getFullYear()} FlowGrid (Open Source). All rights reserved.</span>
                        <div>
                            Designed and developed by{" "}
                            <a
                                href="https://rishirajshukla.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-white underline underline-offset-4 hover:text-white/95"
                            >
                                Rishiraj Shukla
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* ══════════════════════════════════════════════════════════
                AUTH MODAL (Preserving 100% of existing logic & hooks)
            ══════════════════════════════════════════════════════════ */}
            <AuthDialog
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
                initialTab={authTab}
            />
        </div>
    );
};

export default Landing;
