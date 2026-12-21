import {
    SearchIcon,
    ArrowRightIcon,
    Users,
    FolderCheck,
    Globe,
    Heart,
    Sparkles,
    Loader2,
    Swords,
    Bot,
    Share2,
    TrendingUp,
    Play,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

function AnimatedStat({
    end,
    duration = 1800,
    suffix = "",
    formatK = false,
}: {
    end: number;
    duration?: number;
    suffix?: string;
    formatK?: boolean;
}) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const increment = end / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [end, duration, inView]);

    const formatted = formatK
        ? count >= 1000
            ? `${Math.floor(count / 1000)}K`
            : count.toString()
        : count.toLocaleString();

    return (
        <span ref={ref} className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight animate-count-up">
            {formatted}
            {suffix}
        </span>
    );
}

interface CapabilityCard {
    id: string;
    imageSrc?: string;
    fallbackIcon: React.ReactNode;
    glowClass: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
    path: string;
}

export default function Hero() {
    const { t, i18n } = useTranslation();
    const isAr = Boolean(i18n.resolvedLanguage?.startsWith("ar") || i18n.language?.startsWith("ar"));
    const { demoLogin, user } = useApp();
    const [url, setUrl] = useState("");
    const [demoLoading, setDemoLoading] = useState(false);
    const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
    const navigate = useNavigate();
    const shouldReduce = useReducedMotion();

    const handleQuickAnalyze = (e: React.FormEvent) => {
        e.preventDefault();
        navigate(`/analyze?url=${encodeURIComponent(url)}`);
    };

    const handleTryDemo = async (targetPath = "/dashboard") => {
        if (user) {
            navigate(targetPath);
            return;
        }
        setDemoLoading(true);
        const res = await demoLogin();
        setDemoLoading(false);
        if (res.success) {
            toast.success(isAr ? "تم فتح مساحة العرض التفاعلي بنجاح!" : "Welcome to the interactive RankBoost Demo!");
            navigate(targetPath);
        } else {
            toast.error(res.message || "Failed to launch demo");
        }
    };

    const capabilities: CapabilityCard[] = [
        {
            id: "rank",
            imageSrc: "/images/icon-rank.jpg",
            fallbackIcon: <TrendingUp size={34} className="text-violet-300" />,
            glowClass: "from-violet-500/35 via-indigo-500/20 to-amber-400/25",
            titleEn: "Daily SERP Rank Tracker",
            titleAr: "تتبع الترتيب اليومي",
            descEn: "Automated Google rankings across 20+ countries, historical trends & Bulk CSV.",
            descAr: "تحديث يومي لترتيب كلماتك في 20+ دولة مع رسوم تاريخية واستيراد CSV.",
            path: "/rank-tracker",
        },
        {
            id: "battle",
            imageSrc: "/images/icon-battle.jpg",
            fallbackIcon: <Swords size={34} className="text-amber-300" />,
            glowClass: "from-amber-400/30 via-purple-500/25 to-violet-500/20",
            titleEn: "Competitor SEO Battle",
            titleAr: "مقارنة ضد المنافسين",
            descEn: "Concurrent side-by-side Lighthouse & technical SEO diff with AI outrank plan.",
            descAr: "مقارنة متوازية لـ Lighthouse و Core Web Vitals وخطة AI للتفوق على المنافس.",
            path: "/compare",
        },
        {
            id: "ai",
            imageSrc: "/images/icon-ai.jpg",
            fallbackIcon: <Bot size={34} className="text-sky-300" />,
            glowClass: "from-sky-400/30 via-violet-500/30 to-purple-500/20",
            titleEn: "Streaming AI Consultant",
            titleAr: "مستشار AI فوري (SSE)",
            descEn: "Real-time Gemini token streaming with copyable HTML meta & JSON-LD fixes.",
            descAr: "بث لحظي لتوصيات Gemini AI مع أكواد Meta و JSON-LD جاهزة للنسخ.",
            path: "/analyze",
        },
        {
            id: "report",
            imageSrc: "/images/icon-report.jpg",
            fallbackIcon: <Share2 size={34} className="text-amber-200" />,
            glowClass: "from-amber-300/30 via-fuchsia-500/20 to-indigo-500/25",
            titleEn: "Public Reports & SERP Sim",
            titleAr: "تقارير عامة ومحاكي SERP",
            descEn: "Shareable client audit URLs, bilingual A4 PDF export & live Google/OG preview.",
            descAr: "روابط تقارير عامة للعملاء، تصدير PDF ثنائي اللغة، ومحاكي نتائج جوجل الحي.",
            path: "/history",
        },
    ];

    return (
        <div className="relative w-full overflow-hidden">
            {/* ═══════════════════════════════════════════════════════════════════ */}
            {/*  1. COSMIC TWILIGHT HERO (Neomathic Editorial Asymmetric Layout)    */}
            {/* ═══════════════════════════════════════════════════════════════════ */}
            <section className="relative min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-36 pb-16 px-4 sm:px-6">
                {/* Full-Bleed Atmospheric Cosmic Portal Backdrop */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <img
                        src="/images/hero-cosmic.jpg"
                        alt=""
                        aria-hidden="true"
                        className={`w-full h-full object-cover object-[72%_center] sm:object-right scale-[1.02] select-none ${
                            isAr ? "-scale-x-100" : ""
                        }`}
                    />
                    {/* Directional legibility scrim on text side */}
                    <div
                        className={`absolute inset-0 ${
                            isAr
                                ? "bg-gradient-to-l from-[#0d0a1a]/92 via-[#0d0a1a]/60 to-[#0d0a1a]/20"
                                : "bg-gradient-to-r from-[#0d0a1a]/92 via-[#0d0a1a]/60 to-[#0d0a1a]/20"
                        }`}
                    />
                    {/* Top & Bottom seamless fade into page background */}
                    <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#0d0a1a]/80 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/75 to-transparent" />
                </div>

                {/* Main Editorial Hero Content */}
                <div className="max-w-7xl w-full mx-auto flex-1 flex items-center relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full py-6 sm:py-10">
                        {/* Left Editorial Copy Column */}
                        <div className="lg:col-span-7 text-start">
                            {/* Frosted Eyebrow Pill */}
                            <motion.div
                                initial={shouldReduce ? {} : { opacity: 0, y: 14 }}
                                animate={shouldReduce ? {} : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.45 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-semibold tracking-[0.16em] uppercase text-violet-200 mb-6"
                            >
                                <span className="size-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
                                {isAr ? "ذكاء اصطناعي • SEO تقني • تتبع حي" : "AI-POWERED • TECHNICAL SEO • REAL-TIME"}
                            </motion.div>

                            {/* Hero Display Heading */}
                            <motion.h1
                                initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
                                animate={shouldReduce ? {} : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.55, delay: 0.08 }}
                                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold leading-[1.08] tracking-tight text-white mb-6 drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]"
                            >
                                {t("hero.title1")}{" "}
                                <span className="block mt-1 bg-gradient-to-r from-violet-200 via-purple-300 to-amber-200 bg-clip-text text-transparent">
                                    {t("hero.title2")}
                                </span>
                            </motion.h1>

                            {/* Subtitle */}
                            <motion.p
                                initial={shouldReduce ? {} : { opacity: 0, y: 18 }}
                                animate={shouldReduce ? {} : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.55, delay: 0.16 }}
                                className="text-base sm:text-lg text-violet-100/80 max-w-xl mb-8 leading-relaxed"
                            >
                                {t("hero.subtitle")}
                            </motion.p>

                            {/* Dual Pill CTAs (Crisp White Primary + Frosted Ghost Secondary) */}
                            <motion.div
                                initial={shouldReduce ? {} : { opacity: 0, y: 18 }}
                                animate={shouldReduce ? {} : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.55, delay: 0.24 }}
                                className="flex flex-wrap items-center gap-3.5"
                            >
                                <button
                                    type="button"
                                    onClick={() => handleTryDemo("/dashboard")}
                                    disabled={demoLoading}
                                    id="hero-demo-btn"
                                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#120d24] hover:bg-violet-50 font-semibold text-sm shadow-[0_12px_34px_rgba(255,255,255,0.24)] hover:scale-[1.03] active:scale-[0.98] transition-all disabled:opacity-60"
                                >
                                    {demoLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} className="text-violet-600" />}
                                    <span>
                                        {isAr ? "جرّب النسخة التفاعلية فوراً (بدون تسجيل)" : "Try Interactive Live Demo (No Sign-Up)"}
                                    </span>
                                    <ArrowRightIcon size={15} className={isAr ? "rotate-180" : ""} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleTryDemo("/compare")}
                                    disabled={demoLoading}
                                    className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/20 text-white text-sm font-medium transition-all"
                                >
                                    <span className="size-7 rounded-full bg-white/15 flex items-center justify-center">
                                        <Play size={12} className="fill-white text-white ms-0.5" />
                                    </span>
                                    {isAr ? "مقارنة ضد منافس" : "Launch Competitor Battle"}
                                </button>
                            </motion.div>
                        </div>

                        {/* Right Side Decorative Vertical Index Marker (Desktop only, matching Neomathic) */}
                        <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-between h-full py-6 pointer-events-none select-none">
                            <div className="text-right opacity-85">
                                <p className="dm-serif italic text-2xl text-violet-100/90 leading-snug drop-shadow">
                                    {isAr ? "افحص\nنافس\nتصدّر" : "Audit.\nOutrank.\nScale."}
                                </p>
                            </div>
                            <div className="flex flex-col items-center gap-2 text-[11px] font-mono text-white/65 mt-16">
                                <span className="text-white font-bold">01</span>
                                <span className="w-px h-8 bg-gradient-to-b from-white/70 to-white/15" />
                                <span>02</span>
                                <span>03</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ═══ Floating Luminous Search / Quick Analyze Capsule ═══ */}
                <motion.div
                    initial={shouldReduce ? {} : { opacity: 0, y: 24 }}
                    animate={shouldReduce ? {} : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.34 }}
                    className="max-w-3xl w-full mx-auto relative z-20 mt-8 sm:mt-12"
                >
                    <form onSubmit={handleQuickAnalyze} className="relative group">
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-violet-400/50 via-amber-300/40 to-purple-500/50 blur-md opacity-60 group-hover:opacity-95 transition duration-500" />
                        <div className="relative rounded-full bg-white/95 dark:bg-white/95 backdrop-blur-xl p-1.5 sm:p-2 flex items-center gap-2 shadow-[0_20px_60px_rgba(8,4,22,0.55)] border border-white/60">
                            <div className="flex items-center gap-3 flex-1 ps-4 pe-2 min-w-0">
                                <SearchIcon size={18} className="text-[#4c3b7a] shrink-0" />
                                <label htmlFor="hero-url-input" className="sr-only">
                                    {t("hero.placeholder")}
                                </label>
                                <input
                                    type="text"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder={t("hero.placeholder")}
                                    className="w-full bg-transparent text-[#140f26] placeholder-[#6b6285] outline-none text-sm sm:text-base py-2 font-medium"
                                    id="hero-url-input"
                                />
                            </div>
                            <button
                                type="submit"
                                id="hero-analyze-btn"
                                className="relative overflow-hidden bg-[#140f26] hover:bg-[#231942] text-white font-semibold px-5 sm:px-7 py-3 rounded-full text-xs sm:text-sm transition-all shrink-0 flex items-center gap-2 shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {t("hero.analyzeBtn")}
                                    <ArrowRightIcon size={14} className={isAr ? "rotate-180" : ""} />
                                </span>
                                <div className="absolute inset-0 shimmer" />
                            </button>
                        </div>
                    </form>
                    <p className="text-center text-xs text-muted-foreground mt-3 font-medium">
                        {t("hero.disclaimer")}
                    </p>
                </motion.div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════════ */}
            {/*  2. "WHAT RANKBOOST DOES" — 4 COSMIC GLASS CARDS (Neomathic Style) */}
            {/* ═══════════════════════════════════════════════════════════════════ */}
            <section id="capabilities" className="relative scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 z-10">
                {/* Section Header Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-2">
                            {isAr ? "قدرات المنصة" : "CORE CAPABILITIES"}
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                            {isAr ? "ماذا يقدّم " : "What RankBoost "}
                            <span className="gradient-text">{isAr ? "RankBoost" : "Does"}</span>
                        </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:max-w-lg">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            {isAr
                                ? "من الفحص التقني لـ Lighthouse إلى بث توصيات Gemini ومقارنة المنافسين — كل ما تحتاجه لتصدّر نتائج البحث."
                                : "From technical Lighthouse audits to streaming Gemini AI advice and competitor battles — everything you need to win search."}
                        </p>
                        <button
                            type="button"
                            onClick={() => handleTryDemo("/dashboard")}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/70 hover:border-accent/40 text-xs font-semibold text-foreground shrink-0 self-start sm:self-center transition-all"
                        >
                            {isAr ? "استكشف الكل" : "Explore All"}
                            <ArrowRightIcon size={13} className={isAr ? "rotate-180" : ""} />
                        </button>
                    </div>
                </div>

                {/* 4-Column Smoked Glass Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {capabilities.map((card, idx) => (
                        <motion.button
                            key={card.id}
                            type="button"
                            onClick={() => handleTryDemo(card.path)}
                            initial={shouldReduce ? {} : { opacity: 0, y: 24 }}
                            whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.45, delay: idx * 0.08 }}
                            className="cosmic-card p-6 text-start flex flex-col justify-between group cursor-pointer"
                        >
                            {/* Subtle ambient corner glow */}
                            <div
                                className={`absolute -top-10 -end-10 w-36 h-36 rounded-full bg-gradient-to-br ${card.glowClass} blur-2xl opacity-50 group-hover:opacity-90 transition-opacity pointer-events-none`}
                            />

                            {/* 3D Glossy Visual Medallion */}
                            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-[#16102b] border border-white/10 flex items-center justify-center shadow-inner">
                                {card.imageSrc && !failedImgs[card.id] ? (
                                    <img
                                        src={card.imageSrc}
                                        alt={isAr ? card.titleAr : card.titleEn}
                                        onError={() => setFailedImgs((prev) => ({ ...prev, [card.id]: true }))}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${card.glowClass} border border-white/20 flex items-center justify-center shadow-[0_12px_30px_rgba(139,92,246,0.35)] group-hover:scale-110 transition-transform duration-300`}>
                                        {card.fallbackIcon}
                                    </div>
                                )}
                            </div>

                            {/* Text + Circular Arrow */}
                            <div className="relative flex items-end justify-between gap-3">
                                <div className="min-w-0">
                                    <h3 className="text-base font-bold text-foreground mb-1.5 group-hover:text-accent transition-colors">
                                        {isAr ? card.titleAr : card.titleEn}
                                    </h3>
                                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                                        {isAr ? card.descAr : card.descEn}
                                    </p>
                                </div>
                                <span className="size-8 rounded-full border border-border bg-white/5 group-hover:bg-white group-hover:text-[#120d24] flex items-center justify-center shrink-0 transition-all">
                                    <ArrowRightIcon size={14} className={isAr ? "rotate-180" : ""} />
                                </span>
                            </div>
                        </motion.button>
                    ))}
                </div>

                {/* ═══════════════════════════════════════════════════════════════════ */}
                {/*  3. FULL-WIDTH LUMINOUS STATS RIBBON (Neomathic 4-Stat Glass Bar)  */}
                {/* ═══════════════════════════════════════════════════════════════════ */}
                <motion.div
                    initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
                    whileInView={shouldReduce ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="mt-8 rounded-3xl cosmic-card px-6 py-6 sm:py-7"
                >
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {[
                            {
                                icon: <Users size={26} className="text-violet-400" />,
                                end: 2500,
                                suffix: "+",
                                formatK: false,
                                label: t("hero.stat_users", "Active Users"),
                            },
                            {
                                icon: <FolderCheck size={26} className="text-amber-300" />,
                                end: 150000,
                                suffix: "+",
                                formatK: true,
                                label: t("hero.stat_analyses", "SEO Audits Run"),
                            },
                            {
                                icon: <Globe size={26} className="text-purple-300" />,
                                end: 20,
                                suffix: "+",
                                formatK: false,
                                label: isAr ? "دولة مدعومة في Google" : "Google SERP Countries",
                            },
                            {
                                icon: <Heart size={26} className="text-rose-300" />,
                                end: 98,
                                suffix: "%",
                                formatK: false,
                                label: t("hero.stat_satisfaction", "Satisfaction Rate"),
                            },
                        ].map((stat) => (
                            <div key={stat.label} className="flex items-center gap-4">
                                <div className="size-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-inner">
                                    {stat.icon}
                                </div>
                                <div>
                                    <AnimatedStat end={stat.end} suffix={stat.suffix} formatK={stat.formatK} />
                                    <p className="text-xs text-muted-foreground font-medium mt-0.5">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
