import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    BarChart3,
    Swords,
    Target,
    Users,
    History,
    Settings,
    Sun,
    Moon,
    Languages,
    Sparkles,
    Home,
    LogIn,
    X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { useTheme } from "../context/ThemeContext";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

interface CommandItem {
    id: string;
    label: string;
    hint?: string;
    group: string;
    icon: React.ReactNode;
    action: () => void;
    keywords: string;
}

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const navigate = useNavigate();
    const { user, demoLogin } = useApp();
    const { theme, setTheme } = useTheme();
    const { i18n } = useTranslation();
    const isAr = i18n.language === "ar";

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setOpen((prev) => !prev);
                setQuery("");
                setSelectedIndex(0);
            } else if (e.key === "Escape") {
                setOpen(false);
            }
        };
        const onCustomOpen = () => {
            setOpen(true);
            setQuery("");
            setSelectedIndex(0);
        };
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("open-command-palette", onCustomOpen);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("open-command-palette", onCustomOpen);
        };
    }, []);

    const commands = useMemo<CommandItem[]>(() => {
        const go = (path: string) => () => {
            setOpen(false);
            navigate(path);
        };

        const navGroup = isAr ? "التنقل السريع" : "Navigation";
        const actionsGroup = isAr ? "إجراءات سريعة" : "Quick Actions";

        const items: CommandItem[] = user
            ? [
                  { id: "dashboard", label: isAr ? "لوحة التحكم" : "Dashboard", hint: "/dashboard", group: navGroup, icon: <BarChart3 size={16} />, action: go("/dashboard"), keywords: "dashboard home overview stats" },
                  { id: "analyze", label: isAr ? "فحص موقع جديد (SEO Audit)" : "Analyze Website (SEO Audit)", hint: "/analyze", group: navGroup, icon: <Search size={16} />, action: go("/analyze"), keywords: "analyze audit scan lighthouse url" },
                  { id: "compare", label: isAr ? "مقارنة موقع ضد منافس" : "Head-to-Head Competitor Battle", hint: "/compare", group: navGroup, icon: <Swords size={16} />, action: go("/compare"), keywords: "compare battle competitor vs diff" },
                  { id: "rank-tracker", label: isAr ? "متتبع الكلمات المفتاحية" : "Rank Tracker", hint: "/rank-tracker", group: navGroup, icon: <Target size={16} />, action: go("/rank-tracker"), keywords: "rank tracker keywords serp csv" },
                  { id: "competitors", label: isAr ? "المنافسين" : "Competitors", hint: "/competitors", group: navGroup, icon: <Users size={16} />, action: go("/competitors"), keywords: "competitors rivals domains" },
                  { id: "history", label: isAr ? "سجل التقارير" : "Analysis History", hint: "/history", group: navGroup, icon: <History size={16} />, action: go("/history"), keywords: "history reports archive" },
                  { id: "settings", label: isAr ? "الإعدادات والاشتراك" : "Settings & Billing", hint: "/settings", group: navGroup, icon: <Settings size={16} />, action: go("/settings"), keywords: "settings profile billing stripe password" },
              ]
            : [
                  { id: "home", label: isAr ? "الصفحة الرئيسية" : "Home", hint: "/", group: navGroup, icon: <Home size={16} />, action: go("/"), keywords: "home landing" },
                  { id: "login", label: isAr ? "تسجيل الدخول" : "Sign In / Sign Up", hint: "/login", group: navGroup, icon: <LogIn size={16} />, action: go("/login"), keywords: "login signin register" },
                  {
                      id: "demo",
                      label: isAr ? "دخول فوري لحساب العرض (Live Demo)" : "Launch 1-Click Live Demo Workspace",
                      hint: "Demo",
                      group: actionsGroup,
                      icon: <Sparkles size={16} className="text-accent" />,
                      action: async () => {
                          setOpen(false);
                          const res = await demoLogin();
                          if (res.success) {
                              toast.success(isAr ? "تم فتح مساحة العرض التفاعلي!" : "Demo Workspace ready!");
                              navigate("/dashboard");
                          }
                      },
                      keywords: "demo sandbox preview recruiter try",
                  },
              ];

        items.push(
            {
                id: "theme",
                label: theme === "dark" ? (isAr ? "التبديل للوضع الفاتح" : "Switch to Light Mode") : isAr ? "التبديل للوضع الداكن" : "Switch to Dark Mode",
                group: actionsGroup,
                icon: theme === "dark" ? <Sun size={16} /> : <Moon size={16} />,
                action: () => {
                    setTheme(theme === "dark" ? "light" : "dark");
                    setOpen(false);
                },
                keywords: "theme dark light mode appearance",
            },
            {
                id: "lang",
                label: isAr ? "Switch Language to English" : "التبديل إلى اللغة العربية (RTL)",
                group: actionsGroup,
                icon: <Languages size={16} />,
                action: () => {
                    i18n.changeLanguage(isAr ? "en" : "ar");
                    setOpen(false);
                },
                keywords: "language arabic english rtl i18n",
            }
        );

        return items;
    }, [user, isAr, theme, setTheme, i18n, navigate, demoLogin]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return commands;
        return commands.filter(
            (c) => c.label.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q) || (c.hint || "").toLowerCase().includes(q)
        );
    }, [commands, query]);

    if (!open) return null;

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
        } else if (e.key === "Enter" && filtered[selectedIndex]) {
            e.preventDefault();
            filtered[selectedIndex].action();
        }
    };

    return (
        <div
            className="fixed inset-0 z-[1100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
            onClick={() => setOpen(false)}
        >
            <div
                className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
                    <Search size={18} className="text-muted-foreground shrink-0" />
                    <input
                        type="text"
                        autoFocus
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setSelectedIndex(0);
                        }}
                        onKeyDown={handleInputKeyDown}
                        placeholder={isAr ? "ابحث عن صفحة أو إجراء... (مثال: مقارنة، ثيم)" : "Jump to page or action... (e.g. Compare, Theme)"}
                        className="flex-1 bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none"
                    />
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
                        aria-label="Close command palette"
                    >
                        <X size={16} />
                    </button>
                </div>

                <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                    {filtered.length === 0 ? (
                        <p className="text-center text-sm text-muted-foreground py-8">
                            {isAr ? "لا توجد نتائج مطابقة" : "No matching commands"}
                        </p>
                    ) : (
                        filtered.map((item, idx) => (
                            <button
                                key={item.id}
                                type="button"
                                onMouseEnter={() => setSelectedIndex(idx)}
                                onClick={item.action}
                                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                                    idx === selectedIndex
                                        ? "bg-accent/15 text-accent font-medium"
                                        : "text-foreground hover:bg-muted/50"
                                }`}
                            >
                                <span className="flex items-center gap-3">
                                    <span className="text-muted-foreground">{item.icon}</span>
                                    <span>{item.label}</span>
                                </span>
                                {item.hint && (
                                    <span className="text-[11px] font-mono text-muted-foreground px-2 py-0.5 rounded bg-muted/60">
                                        {item.hint}
                                    </span>
                                )}
                            </button>
                        ))
                    )}
                </div>

                <div className="px-4 py-2 border-t border-border bg-muted/20 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>{isAr ? "↑↓ للتنقل • Enter للتنفيذ • Esc للإغلاق" : "↑↓ Navigate • Enter Select • Esc Close"}</span>
                    <span className="font-mono">RankBoost ⌘K</span>
                </div>
            </div>
        </div>
    );
}
