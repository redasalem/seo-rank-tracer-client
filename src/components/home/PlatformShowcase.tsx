import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Loader2, Sparkles, TrendingUp, Swords, Bot, CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

export function PlatformShowcase() {
    const { i18n } = useTranslation();
    const isAr = Boolean(i18n.resolvedLanguage?.startsWith("ar") || i18n.language?.startsWith("ar"));
    const { demoLogin, user } = useApp();
    const navigate = useNavigate();
    const [launching, setLaunching] = useState(false);

    const openDemoRoute = async (path: string) => {
        if (user) {
            navigate(path);
            return;
        }
        setLaunching(true);
        const res = await demoLogin();
        setLaunching(false);
        if (res.success) {
            toast.success(isAr ? "تم فتح مساحة العرض التفاعلي!" : "Interactive Demo Workspace launched!");
            navigate(path);
        } else {
            toast.error(res.message || "Failed to launch demo");
        }
    };

    return (
        <section id="showcase" className="relative scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 py-16">
            {/* Header Row matching Neomathic "FEATURED WORK / Recent Projects" */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        {isAr ? "استعراض حي للمنصة" : "PLATFORM SHOWCASE"}
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                        {isAr ? "جولة داخل " : "Explore Inside "}
                        <span className="gradient-text">RankBoost</span>
                    </h2>
                </div>
                <button
                    type="button"
                    onClick={() => openDemoRoute("/dashboard")}
                    disabled={launching}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card/80 hover:border-accent/45 text-xs font-semibold text-foreground self-start sm:self-auto transition-all"
                >
                    {launching ? <Loader2 size={14} className="animate-spin" /> : null}
                    {isAr ? "افتح العرض التفاعلي" : "Open Live Workspace"}
                    <ArrowRight size={14} className={isAr ? "rotate-180" : ""} />
                </button>
            </div>

            {/* 3 Interactive Visual Preview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1: Rank Tracker & Trend Curves */}
                <motion.button
                    type="button"
                    onClick={() => openDemoRoute("/dashboard")}
                    whileHover={{ y: -6 }}
                    className="cosmic-card p-5 text-start group relative flex flex-col justify-between min-h-[260px]"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                            <TrendingUp size={12} /> +11 ranks / 14d
                        </span>
                        <span className="size-8 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-muted-foreground group-hover:text-white group-hover:bg-accent transition-colors">
                            <ArrowUpRight size={15} />
                        </span>
                    </div>

                    {/* Visual Mini Dashboard Bars */}
                    <div className="rounded-xl bg-[#0e0a1d]/85 border border-white/10 p-4 mb-4 space-y-3">
                        <div className="flex items-end gap-2 h-20">
                            {[32, 44, 40, 56, 62, 74, 88, 95].map((h, i) => (
                                <div
                                    key={i}
                                    className="flex-1 rounded-t-md bg-gradient-to-t from-violet-600/80 via-purple-400 to-amber-300/90 transition-all group-hover:brightness-110"
                                    style={{ height: `${h}%` }}
                                />
                            ))}
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-violet-200/80 font-mono">
                            <span>seo rank tracker</span>
                            <span className="text-emerald-400 font-bold">#3 Google US</span>
                        </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-foreground self-start">
                        {isAr ? "لوحة الترتيب اليومي" : "Live Rank Analytics"}
                    </div>
                </motion.button>

                {/* Card 2: Head-to-Head Competitor Battle */}
                <motion.button
                    type="button"
                    onClick={() => openDemoRoute("/compare")}
                    whileHover={{ y: -6 }}
                    className="cosmic-card p-5 text-start group relative flex flex-col justify-between min-h-[260px]"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
                            <Swords size={12} /> Head-to-Head
                        </span>
                        <span className="size-8 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-muted-foreground group-hover:text-white group-hover:bg-accent transition-colors">
                            <ArrowUpRight size={15} />
                        </span>
                    </div>

                    {/* Visual Mini Battle */}
                    <div className="rounded-xl bg-[#0e0a1d]/85 border border-white/10 p-4 mb-4 space-y-2.5">
                        <div className="flex items-center justify-between text-xs text-white font-semibold">
                            <span>stripe.com</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/25 text-violet-200">VS</span>
                            <span>competitor.io</span>
                        </div>
                        {[
                            { label: "SEO", a: 96, b: 78 },
                            { label: "Perf", a: 88, b: 64 },
                            { label: "CWV", a: 92, b: 71 },
                        ].map((row) => (
                            <div key={row.label} className="space-y-1">
                                <div className="flex justify-between text-[10px] text-violet-200/70 font-mono">
                                    <span>{row.a}</span>
                                    <span>{row.label}</span>
                                    <span>{row.b}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-1.5 h-1.5">
                                    <div className="bg-white/10 rounded-full overflow-hidden flex justify-end">
                                        <div className="bg-emerald-400 rounded-full" style={{ width: `${row.a}%` }} />
                                    </div>
                                    <div className="bg-white/10 rounded-full overflow-hidden">
                                        <div className="bg-violet-400 rounded-full" style={{ width: `${row.b}%` }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-foreground self-start">
                        {isAr ? "ساحة مقارنة المنافسين" : "Competitor Battle Arena"}
                    </div>
                </motion.button>

                {/* Card 3: Streaming AI + Live SERP Simulator */}
                <motion.button
                    type="button"
                    onClick={() => openDemoRoute("/history")}
                    whileHover={{ y: -6 }}
                    className="cosmic-card p-5 text-start group relative flex flex-col justify-between min-h-[260px]"
                >
                    <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-violet-300 bg-violet-400/10 border border-violet-400/25 px-2.5 py-1 rounded-full">
                            <Bot size={12} /> Gemini SSE Live
                        </span>
                        <span className="size-8 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center text-muted-foreground group-hover:text-white group-hover:bg-accent transition-colors">
                            <ArrowUpRight size={15} />
                        </span>
                    </div>

                    {/* Visual Mini SERP + AI snippet */}
                    <div className="rounded-xl bg-[#0e0a1d]/85 border border-white/10 p-4 mb-4 space-y-2.5">
                        <div className="text-[11px] text-sky-300 font-medium truncate">
                            Stripe | Financial Infrastructure to Grow Revenue
                        </div>
                        <div className="text-[10px] text-violet-200/70 line-clamp-2 leading-relaxed">
                            Live SERP preview, JSON-LD auto-fix snippets & one-click public report links for clients.
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 pt-1">
                            <CheckCircle2 size={12} />
                            <span>Score 91/100 • Shareable /share/:token</span>
                        </div>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-foreground self-start">
                        {isAr ? "تقارير عامة ومحاكي SERP" : "AI Consultant & SERP Sim"}
                    </div>
                </motion.button>
            </div>
        </section>
    );
}

export function CosmicCTA() {
    const { i18n } = useTranslation();
    const isAr = Boolean(i18n.resolvedLanguage?.startsWith("ar") || i18n.language?.startsWith("ar"));
    const { demoLogin, user } = useApp();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleLaunch = async () => {
        if (user) {
            navigate("/dashboard");
            return;
        }
        setLoading(true);
        const res = await demoLogin();
        setLoading(false);
        if (res.success) {
            toast.success(isAr ? "أهلاً بك في RankBoost!" : "Welcome to RankBoost Demo!");
            navigate("/dashboard");
        } else {
            navigate("/register");
        }
    };

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-24">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[2rem] overflow-hidden border border-violet-300/25 shadow-[0_24px_70px_rgba(6,2,20,0.65)] min-h-[290px] flex items-center"
            >
                {/* Atmospheric Horizon Artwork (reusing hero cosmic horizon seamlessly) */}
                <img
                    src="/images/hero-cosmic.jpg"
                    alt=""
                    aria-hidden="true"
                    className={`absolute inset-0 w-full h-full object-cover object-[75%_82%] scale-105 ${
                        isAr ? "-scale-x-105" : ""
                    }`}
                />
                <div
                    className={`absolute inset-0 ${
                        isAr
                            ? "bg-gradient-to-l from-[#120d26]/95 via-[#171033]/78 to-[#171033]/25"
                            : "bg-gradient-to-r from-[#120d26]/95 via-[#171033]/78 to-[#171033]/25"
                    }`}
                />

                <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-xl text-start">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-200/80 mb-3">
                        {isAr ? "ابدأ الآن خلال ثوانٍ" : "LET'S GROW YOUR RANKINGS"}
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                        {isAr ? "حوّل موقعك إلى " : "Bring Your SEO "}
                        <span className="bg-gradient-to-r from-violet-200 via-purple-300 to-amber-200 bg-clip-text text-transparent">
                            {isAr ? "النتيجة رقم #1." : "Vision to Life."}
                        </span>
                    </h2>
                    <p className="text-sm sm:text-base text-violet-100/80 mb-7 leading-relaxed">
                        {isAr
                            ? "استكشف لوحة التحكم التفاعلية الكاملة بضغطة زر بدون تسجيل، أو أنشئ حسابك المجاني الآن."
                            : "Explore the full interactive dashboard with one click — no credit card, no sign-up wall."}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={handleLaunch}
                            disabled={loading}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#120d24] hover:bg-violet-50 font-semibold text-sm shadow-[0_10px_30px_rgba(255,255,255,0.25)] hover:scale-[1.03] transition-all"
                        >
                            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={15} className="text-violet-600" />}
                            {isAr ? "جرّب العرض الحي" : "Launch Live Demo"}
                            <ArrowRight size={15} className={isAr ? "rotate-180" : ""} />
                        </button>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
