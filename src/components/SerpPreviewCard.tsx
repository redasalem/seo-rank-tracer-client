import { useState } from "react";
import { Globe, Monitor, Smartphone, Share2, RotateCcw, Copy, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

interface SerpPreviewCardProps {
    url: string;
    initialTitle: string;
    initialDescription: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    readOnly?: boolean;
}

export default function SerpPreviewCard({
    url,
    initialTitle,
    initialDescription,
    ogTitle,
    ogDescription,
    ogImage,
    readOnly = false,
}: SerpPreviewCardProps) {
    const { i18n } = useTranslation();
    const isAr = i18n.language === "ar";
    const [mode, setMode] = useState<"desktop" | "mobile" | "social">("desktop");
    const [title, setTitle] = useState(initialTitle || "");
    const [description, setDescription] = useState(initialDescription || "");
    const [copied, setCopied] = useState(false);

    let hostname = url;
    let breadcrumb = "";
    try {
        const parsed = new URL(url);
        hostname = parsed.hostname;
        const segments = parsed.pathname.split("/").filter(Boolean);
        breadcrumb = segments.length > 0 ? ` › ${segments.slice(0, 3).join(" › ")}` : "";
    } catch {
        // fallback to raw url
    }

    const displayTitle = title.trim() || ogTitle || hostname;
    const displayDesc =
        description.trim() ||
        ogDescription ||
        (isAr
            ? "لا يوجد وصف تعريفي (Meta Description) حالياً. أضف وصفاً جذاباً لتحسين نسبة النقر (CTR)."
            : "No meta description set. Add a concise 140–155 character summary to improve organic click-through rate.");

    const titleLen = title.length;
    const descLen = description.length;

    const titleStatus =
        titleLen === 0
            ? { label: isAr ? "مفقود" : "Missing", color: "text-danger", bar: "bg-danger" }
            : titleLen >= 30 && titleLen <= 60
              ? { label: isAr ? "مثالي" : "Optimal", color: "text-emerald-500", bar: "bg-emerald-500" }
              : titleLen > 60
                ? { label: isAr ? "طويل (سيتم قصّه)" : "Too long (truncated)", color: "text-amber-500", bar: "bg-amber-500" }
                : { label: isAr ? "قصير" : "Short", color: "text-amber-500", bar: "bg-amber-500" };

    const descStatus =
        descLen === 0
            ? { label: isAr ? "مفقود" : "Missing", color: "text-danger", bar: "bg-danger" }
            : descLen >= 120 && descLen <= 160
              ? { label: isAr ? "مثالي" : "Optimal", color: "text-emerald-500", bar: "bg-emerald-500" }
              : descLen > 160
                ? { label: isAr ? "طويل (سيتم قصّه)" : "Too long (truncated)", color: "text-amber-500", bar: "bg-amber-500" }
                : { label: isAr ? "قصير" : "Short", color: "text-amber-500", bar: "bg-amber-500" };

    const handleCopyMeta = async () => {
        const snippet = [
            `<title>${displayTitle}</title>`,
            `<meta name="description" content="${displayDesc.replace(/"/g, "&quot;")}" />`,
            `<meta property="og:title" content="${displayTitle.replace(/"/g, "&quot;")}" />`,
            `<meta property="og:description" content="${displayDesc.replace(/"/g, "&quot;")}" />`,
        ].join("\n");
        try {
            await navigator.clipboard.writeText(snippet);
            setCopied(true);
            toast.success(isAr ? "تم نسخ أكواد الـ Meta Tags!" : "Meta tags HTML copied!");
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error(isAr ? "تعذر النسخ" : "Failed to copy");
        }
    };

    const handleReset = () => {
        setTitle(initialTitle || "");
        setDescription(initialDescription || "");
    };

    return (
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                        <Globe size={20} className="text-accent" />
                        {isAr ? "محاكي نتائج بحث Google وبطاقات السوشيال" : "Live Google SERP & Social Card Simulator"}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                        {isAr
                            ? "عاين شكل موقعك في نتائج البحث وجرّب تعديل العنوان والوصف لحظياً"
                            : "Preview how your page appears in search & social feeds, and test edits in real time."}
                    </p>
                </div>

                <div className="flex items-center gap-1.5 bg-muted/50 p-1 rounded-xl border border-border self-start">
                    {[
                        { id: "desktop" as const, label: isAr ? "ديسكتوب" : "Desktop", icon: <Monitor size={14} /> },
                        { id: "mobile" as const, label: isAr ? "موبايل" : "Mobile", icon: <Smartphone size={14} /> },
                        { id: "social" as const, label: isAr ? "سوشيال" : "Social OG", icon: <Share2 size={14} /> },
                    ].map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setMode(item.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                mode === item.id
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                            style={mode === item.id ? { color: "var(--background)" } : {}}
                        >
                            {item.icon}
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Preview Canvas */}
            <div className="bg-white dark:bg-[#111318] border border-border rounded-xl p-5 mb-5">
                {mode !== "social" ? (
                    <div className={mode === "mobile" ? "max-w-[360px] mx-auto" : "max-w-[600px]"}>
                        <div className="flex items-center gap-2.5 mb-1.5" dir="ltr">
                            <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">
                                {hostname.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">{hostname}</p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    https://{hostname}
                                    {breadcrumb}
                                </p>
                            </div>
                        </div>
                        <p className="text-lg sm:text-xl font-medium text-[#1a0dab] dark:text-[#8ab4f8] leading-snug line-clamp-2 hover:underline cursor-default">
                            {displayTitle.slice(0, mode === "mobile" ? 55 : 65)}
                            {displayTitle.length > (mode === "mobile" ? 55 : 65) ? "..." : ""}
                        </p>
                        <p className="text-sm text-[#4d5156] dark:text-[#bdc1c6] mt-1 leading-relaxed line-clamp-2">
                            {displayDesc.slice(0, mode === "mobile" ? 120 : 160)}
                            {displayDesc.length > (mode === "mobile" ? 120 : 160) ? "..." : ""}
                        </p>
                    </div>
                ) : (
                    <div className="max-w-[520px] mx-auto border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900/70">
                        <div className="h-44 bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-sky-500/20 flex items-center justify-center overflow-hidden">
                            {ogImage ? (
                                <img
                                    src={ogImage}
                                    alt={displayTitle}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.currentTarget as HTMLImageElement).style.display = "none";
                                    }}
                                />
                            ) : (
                                <div className="text-center px-4">
                                    <Globe size={32} className="mx-auto text-muted-foreground/50 mb-2" />
                                    <p className="text-xs text-muted-foreground">
                                        {isAr ? "لا توجد صورة og:image محددة" : "No og:image configured"}
                                    </p>
                                </div>
                            )}
                        </div>
                        <div className="p-4">
                            <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1" dir="ltr">
                                {hostname}
                            </p>
                            <p className="text-base font-bold text-foreground line-clamp-1">{displayTitle}</p>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{displayDesc}</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Interactive Editor */}
            {!readOnly && (
                <div className="space-y-4">
                    <div>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                            <label className="font-medium text-foreground">
                                {isAr ? "عنوان الصفحة (Title Tag)" : "Simulated Page Title"}
                            </label>
                            <span className={`font-semibold ${titleStatus.color}`}>
                                {titleLen}/60 {isAr ? "حرف" : "chars"} • {titleStatus.label}
                            </span>
                        </div>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder={isAr ? "اكتب عنوان صفحة محسّن للـ SEO..." : "Test an optimized SEO title (50–60 chars)..."}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground outline-none focus:border-primary transition-colors"
                        />
                        <div className="h-1.5 w-full bg-muted rounded-full mt-1.5 overflow-hidden">
                            <div
                                className={`h-full transition-all ${titleStatus.bar}`}
                                style={{ width: `${Math.min((titleLen / 65) * 100, 100)}%` }}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                            <label className="font-medium text-foreground">
                                {isAr ? "الوصف التعريفي (Meta Description)" : "Simulated Meta Description"}
                            </label>
                            <span className={`font-semibold ${descStatus.color}`}>
                                {descLen}/160 {isAr ? "حرف" : "chars"} • {descStatus.label}
                            </span>
                        </div>
                        <textarea
                            rows={2}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder={isAr ? "اكتب وصفاً جذاباً يحتوي على الكلمة المفتاحية..." : "Test an engaging meta description (120–160 chars)..."}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-muted/50 border border-border text-sm text-foreground outline-none focus:border-primary transition-colors resize-none"
                        />
                        <div className="h-1.5 w-full bg-muted rounded-full mt-1.5 overflow-hidden">
                            <div
                                className={`h-full transition-all ${descStatus.bar}`}
                                style={{ width: `${Math.min((descLen / 170) * 100, 100)}%` }}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors flex items-center gap-1.5"
                        >
                            <RotateCcw size={14} />
                            {isAr ? "استرجاع الأصلي" : "Reset"}
                        </button>
                        <button
                            type="button"
                            onClick={handleCopyMeta}
                            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-white transition-colors flex items-center gap-1.5"
                        >
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                            {copied ? (isAr ? "تم النسخ" : "Copied") : isAr ? "نسخ HTML Tags" : "Copy HTML Tags"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
