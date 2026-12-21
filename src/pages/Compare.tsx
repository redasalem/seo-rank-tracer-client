import { useState } from "react";
import { Swords, Trophy, Loader2, AlertCircle, Sparkles, CheckCircle2, Globe, ArrowRight } from "lucide-react";
import { useApp, type ComparisonResult } from "../context/AppContext";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import Markdown from "react-markdown";
import ScoreGauge from "../components/ScoreGauge";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export default function Compare() {
    const { i18n } = useTranslation();
    const isAr = i18n.language === "ar";
    const { compareUrls } = useApp();

    const [urlA, setUrlA] = useState("");
    const [urlB, setUrlB] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState<ComparisonResult | null>(null);

    const handleCompare = async (e?: React.FormEvent, presetA?: string, presetB?: string) => {
        if (e) e.preventDefault();
        const a = (presetA ?? urlA).trim();
        const b = (presetB ?? urlB).trim();
        if (!a || !b) {
            toast.error(isAr ? "أدخل رابط الموقعين أولاً" : "Please enter both URLs");
            return;
        }
        setError("");
        setLoading(true);
        setResult(null);

        const toastId = toast.loading(
            isAr ? "جارٍ فحص ومقارنة الموقعين بالتوازي..." : "Auditing both websites concurrently..."
        );
        const res = await compareUrls(a, b, i18n.language);
        setLoading(false);

        if (res.success && res.comparison) {
            setResult(res.comparison);
            toast.success(isAr ? "اكتملت المقارنة!" : "Head-to-head comparison ready!", { id: toastId });
        } else {
            const msg = res.message || (isAr ? "فشل فحص أحد الموقعين" : "Comparison failed");
            setError(msg);
            toast.error(msg, { id: toastId });
        }
    };

    const chartData = result
        ? [
              {
                  category: "SEO",
                  [result.siteA.domain]: result.siteA.lighthouse?.seo ?? result.siteA.categories.seo,
                  [result.siteB.domain]: result.siteB.lighthouse?.seo ?? result.siteB.categories.seo,
              },
              {
                  category: isAr ? "الأداء" : "Performance",
                  [result.siteA.domain]: result.siteA.lighthouse?.performance ?? result.siteA.categories.performance,
                  [result.siteB.domain]: result.siteB.lighthouse?.performance ?? result.siteB.categories.performance,
              },
              {
                  category: isAr ? "إمكانية الوصول" : "Accessibility",
                  [result.siteA.domain]: result.siteA.lighthouse?.accessibility ?? result.siteA.categories.accessibility,
                  [result.siteB.domain]: result.siteB.lighthouse?.accessibility ?? result.siteB.categories.accessibility,
              },
              {
                  category: isAr ? "أفضل الممارسات" : "Best Practices",
                  [result.siteA.domain]: result.siteA.lighthouse?.bestPractices ?? result.siteA.categories.bestPractices,
                  [result.siteB.domain]: result.siteB.lighthouse?.bestPractices ?? result.siteB.categories.bestPractices,
              },
          ]
        : [];

    return (
        <div className="min-h-screen pt-16 md:pt-24 bg-background pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold mb-4">
                        <Swords size={14} />
                        {isAr ? "مقارنة SEO وجهاً لوجه" : "Head-to-Head SEO Battle"}
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mb-3">
                        {isAr ? "قارن موقعك ضد " : "Compare Your Site vs "}
                        <span className="gradient-text">{isAr ? "أي منافس" : "Any Competitor"}</span>
                    </h1>
                    <p className="text-muted-foreground text-sm sm:text-base">
                        {isAr
                            ? "فحص متوازي لـ Lighthouse و Core Web Vitals والـ Technical SEO مع خطة ذكاء اصطناعي للتفوق على منافسك."
                            : "Run concurrent Lighthouse, Core Web Vitals, and technical SEO audits side by side with an AI action plan to outrank your competitor."}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleCompare} className="max-w-4xl mx-auto bg-card border border-border rounded-2xl p-6 shadow-sm mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                                {isAr ? "موقعك (Site A)" : "Your Website (Site A)"}
                            </label>
                            <div className="flex items-center gap-2.5 bg-muted/50 border border-border rounded-xl px-3.5 py-3 focus-within:border-primary transition-colors">
                                <Globe size={18} className="text-primary shrink-0" />
                                <input
                                    type="text"
                                    value={urlA}
                                    onChange={(e) => setUrlA(e.target.value)}
                                    placeholder="https://yoursite.com"
                                    className="w-full bg-transparent text-sm text-foreground outline-none"
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-center pt-5">
                            <div className="w-10 h-10 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent font-extrabold text-xs">
                                VS
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                                {isAr ? "موقع المنافس (Site B)" : "Competitor Website (Site B)"}
                            </label>
                            <div className="flex items-center gap-2.5 bg-muted/50 border border-border rounded-xl px-3.5 py-3 focus-within:border-accent transition-colors">
                                <Globe size={18} className="text-accent shrink-0" />
                                <input
                                    type="text"
                                    value={urlB}
                                    onChange={(e) => setUrlB(e.target.value)}
                                    placeholder="https://competitor.com"
                                    className="w-full bg-transparent text-sm text-foreground outline-none"
                                    disabled={loading}
                                />
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="mt-4 px-4 py-3 rounded-xl severity-critical text-sm flex items-center gap-2">
                            <AlertCircle size={16} className="shrink-0" />
                            {error}
                        </div>
                    )}

                    <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span>{isAr ? "جرّب مثال:" : "Quick presets:"}</span>
                            {[
                                { a: "stripe.com", b: "paypal.com" },
                                { a: "vercel.com", b: "netlify.com" },
                            ].map((pair) => (
                                <button
                                    key={pair.a}
                                    type="button"
                                    disabled={loading}
                                    onClick={() => {
                                        setUrlA(pair.a);
                                        setUrlB(pair.b);
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-muted hover:bg-muted/80 text-foreground font-medium transition-colors"
                                >
                                    {pair.a} vs {pair.b}
                                </button>
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                            style={{ color: "var(--background)" }}
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    {isAr ? "جارٍ المقارنة..." : "Running Battle Audit..."}
                                </>
                            ) : (
                                <>
                                    <Swords size={16} />
                                    {isAr ? "ابدأ المقارنة" : "Start SEO Battle"}
                                    <ArrowRight size={15} className={isAr ? "rotate-180" : ""} />
                                </>
                            )}
                        </button>
                    </div>
                </form>

                {/* Results */}
                {result && (
                    <div className="space-y-6">
                        {/* Winner Hero */}
                        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
                            <div className="flex flex-col md:flex-row items-center justify-around gap-8">
                                <div className="text-center">
                                    <div className="flex items-center justify-center gap-2 mb-3">
                                        {result.winner === "A" && <Trophy size={20} className="text-amber-500" />}
                                        <h2 className="text-lg font-bold text-foreground">{result.siteA.domain}</h2>
                                    </div>
                                    <ScoreGauge score={result.siteA.overallScore} size={145} strokeWidth={11} label="Site A" />
                                </div>

                                <div className="text-center max-w-xs">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs font-bold mb-3">
                                        <Trophy size={14} />
                                        {result.winner === "tie"
                                            ? isAr ? "تعادل تام!" : "Exact Tie!"
                                            : isAr
                                              ? `الفائز: ${result.winner === "A" ? result.siteA.domain : result.siteB.domain}`
                                              : `Winner: ${result.winner === "A" ? result.siteA.domain : result.siteB.domain}`}
                                    </div>
                                    <p className="text-3xl font-extrabold text-foreground">
                                        {result.scoreDiff > 0 ? `+${result.scoreDiff} pts` : "0 pts"}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {isAr ? "فارق النتيجة الإجمالية في الـ SEO" : "Overall SEO score advantage"}
                                    </p>
                                </div>

                                <div className="text-center">
                                    <div className="flex items-center justify-center gap-2 mb-3">
                                        {result.winner === "B" && <Trophy size={20} className="text-amber-500" />}
                                        <h2 className="text-lg font-bold text-foreground">{result.siteB.domain}</h2>
                                    </div>
                                    <ScoreGauge score={result.siteB.overallScore} size={145} strokeWidth={11} label="Site B" />
                                </div>
                            </div>
                        </div>

                        {/* Chart + AI Verdict */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="bg-card border border-border rounded-2xl p-6">
                                <h3 className="text-lg font-semibold text-foreground mb-4">
                                    {isAr ? "مقارنة الفئات الأربعة" : "Category Score Comparison"}
                                </h3>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                            <XAxis dataKey="category" stroke="var(--muted-foreground)" fontSize={12} />
                                            <YAxis domain={[0, 100]} stroke="var(--muted-foreground)" fontSize={12} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "var(--card)",
                                                    borderColor: "var(--border)",
                                                    borderRadius: "12px",
                                                }}
                                            />
                                            <Legend />
                                            <Bar dataKey={result.siteA.domain} fill="#3b82f6" radius={[6, 6, 0, 0]} />
                                            <Bar dataKey={result.siteB.domain} fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* AI Outrank Action Plan */}
                            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col">
                                <div className="flex items-center gap-2.5 mb-4">
                                    <div className="p-2 rounded-xl bg-accent/15 text-accent">
                                        <Sparkles size={18} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-foreground">
                                            {isAr ? "خطة الـ AI للتفوق على المنافس" : "AI Outrank Action Plan"}
                                        </h3>
                                        <p className="text-xs text-muted-foreground">Powered by Google Gemini</p>
                                    </div>
                                </div>
                                <div className="flex-1 bg-muted/30 border border-border rounded-xl p-4 overflow-y-auto prose prose-sm dark:prose-invert max-w-none">
                                    {result.aiVerdict ? (
                                        <Markdown>{result.aiVerdict}</Markdown>
                                    ) : (
                                        <p className="text-sm text-muted-foreground">
                                            {isAr
                                                ? "استعرض الجدول أدناه لمعرفة نقاط التفوق والضعف التقنية بين الموقعين."
                                                : "Review the metric breakdown below to pinpoint the exact technical advantages."}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Metric-by-Metric Breakdown Table */}
                        <div className="bg-card border border-border rounded-2xl p-6 overflow-x-auto">
                            <h3 className="text-lg font-semibold text-foreground mb-4">
                                {isAr ? "المقارنة التفصيلية لكل مؤشر" : "Metric-by-Metric Breakdown"}
                            </h3>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-border text-muted-foreground text-xs uppercase">
                                        <th className="py-3 px-4 text-start">{isAr ? "المؤشر" : "Metric"}</th>
                                        <th className="py-3 px-4 text-center">{result.siteA.domain}</th>
                                        <th className="py-3 px-4 text-center">{result.siteB.domain}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/60">
                                    {result.metrics.map((m) => (
                                        <tr key={m.key} className="hover:bg-muted/30 transition-colors">
                                            <td className="py-3.5 px-4 font-medium text-foreground">{m.label}</td>
                                            <td className="py-3.5 px-4 text-center">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold ${
                                                        m.winner === "A"
                                                            ? "bg-emerald-500/15 text-emerald-500"
                                                            : "text-foreground"
                                                    }`}
                                                >
                                                    {m.winner === "A" && <CheckCircle2 size={14} />}
                                                    {m.a.toLocaleString()}
                                                    {m.unit}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4 text-center">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold ${
                                                        m.winner === "B"
                                                            ? "bg-emerald-500/15 text-emerald-500"
                                                            : "text-foreground"
                                                    }`}
                                                >
                                                    {m.winner === "B" && <CheckCircle2 size={14} />}
                                                    {m.b.toLocaleString()}
                                                    {m.unit}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
