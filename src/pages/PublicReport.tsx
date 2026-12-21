import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    AlertCircle,
    ChartNoAxesColumnIcon,
    Clock,
    ExternalLink,
    Globe,
    Search,
    Shield,
    Tag,
    Sparkles,
    FileCode,
    Bot,
    Map,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { useTranslation } from "react-i18next";
import ScoreGauge from "../components/ScoreGauge";
import IssueCard from "../components/IssueCard";
import SerpPreviewCard from "../components/SerpPreviewCard";

interface PublicAnalysisData {
    _id: string;
    url: string;
    domain: string;
    overallScore: number;
    status: string;
    createdAt: string;
    loadTime: number;
    pageSize: number;
    wordCount: number;
    categories: {
        seo: number;
        performance: number;
        accessibility: number;
        bestPractices: number;
    };
    metaData: {
        title: string;
        description: string;
        canonical: string;
        robots: string;
        ogTitle: string;
        ogDescription: string;
        ogImage: string;
        twitterCard: string;
        viewport: string;
        charset: string;
    };
    issues: { severity: string; category: string; message: string; recommendation: string }[];
    advancedSEO?: {
        hasSSL: boolean;
        sslIssuer: string;
        hasRobotsTxt: boolean;
        hasSitemap: boolean;
        schemaTypes: string[];
    };
    lighthouse?: {
        performance: number | null;
        accessibility: number | null;
        bestPractices: number | null;
        seo: number | null;
        metrics?: {
            fcp?: number | null;
            lcp?: number | null;
            tbt?: number | null;
            cls?: number | null;
        };
    };
}

export default function PublicReport() {
    const { token } = useParams();
    const { getPublicAnalysis } = useApp();
    const { i18n } = useTranslation();
    const isAr = i18n.language === "ar";
    const [analysis, setAnalysis] = useState<PublicAnalysisData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            if (!token) return;
            setLoading(true);
            const res = await getPublicAnalysis(token);
            if (res.success && res.data) {
                setAnalysis(res.data as unknown as PublicAnalysisData);
            } else {
                setError(res.message || (isAr ? "التقرير غير متاح أو تم إيقاف مشاركته." : "Shared report not found or sharing is disabled."));
            }
            setLoading(false);
        };
        load();
    }, [token, getPublicAnalysis, isAr]);

    const getScoreClass = (s: number) => (s >= 80 ? "score-good" : s >= 50 ? "score-medium" : "score-poor");
    const getScoreBgClass = (s: number) => (s >= 80 ? "score-bg-good" : s >= 50 ? "score-bg-medium" : "score-bg-poor");

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (error || !analysis) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-card border border-border rounded-2xl p-8 text-center">
                    <AlertCircle size={44} className="mx-auto text-danger mb-4" />
                    <h1 className="text-xl font-bold text-foreground mb-2">
                        {isAr ? "الرابط غير متاح" : "Shared Report Unavailable"}
                    </h1>
                    <p className="text-sm text-muted-foreground mb-6">{error}</p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 bg-primary px-5 py-2.5 rounded-xl text-sm font-semibold"
                        style={{ color: "var(--background)" }}
                    >
                        {isAr ? "العودة لـ RankBoost" : "Explore RankBoost"}
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pb-16">
            {/* Executive Public Header */}
            <header className="border-b border-border bg-card/70 backdrop-blur-xl sticky top-0 z-30">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-xl bg-accent/10 border border-accent/20">
                            <ChartNoAxesColumnIcon size={20} className="text-accent" />
                        </div>
                        <span className="text-lg font-bold text-foreground">RankBoost</span>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                            {isAr ? "تقرير عام" : "Public Report"}
                        </span>
                    </Link>
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-xs font-semibold hover:opacity-90 transition-opacity"
                        style={{ color: "var(--background)" }}
                    >
                        <Sparkles size={14} />
                        {isAr ? "جرّب RankBoost مجاناً" : "Audit Your Site Free"}
                    </Link>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
                {/* Domain Header */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{analysis.domain}</h1>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5">
                        <a
                            href={analysis.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1"
                        >
                            {analysis.url}
                            <ExternalLink size={12} />
                        </a>
                        <span className="text-xs text-muted-foreground">
                            • {new Date(analysis.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>

                {/* Score Hero */}
                <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <ScoreGauge score={analysis.overallScore} size={160} strokeWidth={12} label={isAr ? "التقييم العام" : "Overall Score"} />
                        <div className="flex-1 w-full">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {[
                                    { label: "SEO", value: analysis.lighthouse?.seo ?? analysis.categories.seo, icon: <Search size={16} /> },
                                    { label: isAr ? "الأداء" : "Performance", value: analysis.lighthouse?.performance ?? analysis.categories.performance, icon: <Clock size={16} /> },
                                    { label: isAr ? "إمكانية الوصول" : "Accessibility", value: analysis.lighthouse?.accessibility ?? analysis.categories.accessibility, icon: <Globe size={16} /> },
                                    { label: isAr ? "أفضل الممارسات" : "Best Practices", value: analysis.lighthouse?.bestPractices ?? analysis.categories.bestPractices, icon: <Tag size={16} /> },
                                ].map((cat) => (
                                    <div key={cat.label} className={`rounded-xl p-4 border text-center ${getScoreBgClass(cat.value)}`}>
                                        <div className="flex items-center justify-center gap-1.5 mb-2 text-muted-foreground/80">
                                            {cat.icon}
                                            <span className="text-xs font-medium">{cat.label}</span>
                                        </div>
                                        <p className={`text-2xl font-bold ${getScoreClass(cat.value)}`}>{cat.value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-3 gap-3 mt-4">
                                <div className="bg-muted/30 border border-border rounded-xl p-3 text-center">
                                    <p className="text-lg font-bold text-primary">{analysis.loadTime}ms</p>
                                    <p className="text-[10px] text-muted-foreground">{isAr ? "وقت التحميل" : "Load Time"}</p>
                                </div>
                                <div className="bg-muted/30 border border-border rounded-xl p-3 text-center">
                                    <p className="text-lg font-bold text-secondary">{Math.round(analysis.pageSize / 1024)}KB</p>
                                    <p className="text-[10px] text-muted-foreground">{isAr ? "حجم الصفحة" : "Page Size"}</p>
                                </div>
                                <div className="bg-muted/30 border border-border rounded-xl p-3 text-center">
                                    <p className="text-lg font-bold text-accent">{analysis.wordCount.toLocaleString()}</p>
                                    <p className="text-[10px] text-muted-foreground">{isAr ? "عدد الكلمات" : "Words"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live SERP & Social Preview (read-only) */}
                <SerpPreviewCard
                    url={analysis.url}
                    initialTitle={analysis.metaData?.title || ""}
                    initialDescription={analysis.metaData?.description || ""}
                    ogTitle={analysis.metaData?.ogTitle}
                    ogDescription={analysis.metaData?.ogDescription}
                    ogImage={analysis.metaData?.ogImage}
                    readOnly
                />

                {/* Technical Signals */}
                {analysis.advancedSEO && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Shield size={20} className={analysis.advancedSEO.hasSSL ? "text-emerald-500" : "text-danger"} />
                                <div>
                                    <p className="text-sm font-semibold text-foreground">SSL Certificate</p>
                                    <p className="text-xs text-muted-foreground">{analysis.advancedSEO.sslIssuer || "—"}</p>
                                </div>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${analysis.advancedSEO.hasSSL ? "bg-emerald-500/10 text-emerald-500" : "bg-danger/10 text-danger"}`}>
                                {analysis.advancedSEO.hasSSL ? "HTTPS" : "Missing"}
                            </span>
                        </div>
                        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Bot size={20} className="text-primary" />
                                <p className="text-sm font-semibold text-foreground">robots.txt & sitemap</p>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs font-bold">
                                <span className={`px-2 py-0.5 rounded-full ${analysis.advancedSEO.hasRobotsTxt ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>
                                    robots
                                </span>
                                <span className={`px-2 py-0.5 rounded-full ${analysis.advancedSEO.hasSitemap ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>
                                    <Map size={12} className="inline mr-0.5" />
                                    sitemap
                                </span>
                            </div>
                        </div>
                        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <FileCode size={20} className="text-accent" />
                                <p className="text-sm font-semibold text-foreground">Schema Markup</p>
                            </div>
                            <span className="text-xs font-bold text-accent">
                                {analysis.advancedSEO.schemaTypes?.length || 0} {isAr ? "نوع" : "types"}
                            </span>
                        </div>
                    </div>
                )}

                {/* Detected Issues */}
                <div className="bg-card border border-border rounded-2xl p-6">
                    <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                        <AlertCircle size={20} className="text-danger" />
                        {isAr ? `المشكلات المكتشفة (${analysis.issues.length})` : `Detected Issues (${analysis.issues.length})`}
                    </h2>
                    {analysis.issues.length > 0 ? (
                        <div className="space-y-3">
                            {analysis.issues.map((issue, i) => (
                                <IssueCard key={i} issue={issue} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-emerald-500 font-medium">
                            {isAr ? "لم يتم اكتشاف أي مشكلات!" : "No SEO issues detected — great job!"}
                        </p>
                    )}
                </div>
            </main>
        </div>
    );
}
