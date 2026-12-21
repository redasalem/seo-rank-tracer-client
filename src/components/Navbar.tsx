import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
    Search,
    BarChart3,
    History,
    LogOut,
    Menu,
    X,
    Target,
    Sun,
    Moon,
    ChartNoAxesColumnIcon,
    Settings as SettingsIcon,
    Users,
    Languages,
    Shield,
    Swords,
    ArrowRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import NotificationBell from "./NotificationBell";
import { useTranslation } from "react-i18next";

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const { user, logout } = useApp();
    const { theme, setTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const isActive = (path: string) => location.pathname === path;

    const isAr = Boolean(i18n.resolvedLanguage?.startsWith("ar") || i18n.language?.startsWith("ar"));
    const isHome = location.pathname === "/";

    const toggleLanguage = () => {
        i18n.changeLanguage(isAr ? "en" : "ar");
    };

    const navLinks = [
        { path: "/dashboard", label: t("navbar.dashboard"), icon: <BarChart3 size={16} />, tour: "dashboard" },
        { path: "/analyze", label: t("navbar.analyze"), icon: <Search size={16} />, tour: "analyze" },
        { path: "/compare", label: isAr ? "مقارنة" : "Compare", icon: <Swords size={16} /> },
        { path: "/rank-tracker", label: t("navbar.rankTracker"), icon: <Target size={16} />, tour: "rank-tracker" },
        { path: "/competitors", label: t("navbar.competitors"), icon: <Users size={16} /> },
        { path: "/history", label: t("navbar.history"), icon: <History size={16} /> },
    ];

    const publicAnchors = [
        { href: "#capabilities", label: isAr ? "المزايا" : "Capabilities" },
        { href: "#showcase", label: isAr ? "معاينة المنصة" : "Showcase" },
        { href: "#pricing", label: isAr ? "الأسعار" : "Pricing" },
        { href: "#faq", label: isAr ? "الأسئلة" : "FAQ" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ease-out no-print mx-auto ${
                isScrolled ? "pt-3 px-3 sm:px-6 max-w-7xl" : "pt-2 px-3 sm:px-6 max-w-7xl"
            }`}
        >
            <div
                className={`transition-all duration-500 ${
                    isScrolled
                        ? "bg-background/88 backdrop-blur-2xl border border-glass-border rounded-full shadow-[0_14px_44px_rgba(4,2,16,0.5)] px-4 sm:px-5"
                        : "bg-transparent px-2 sm:px-4 py-1.5 rounded-full"
                }`}
            >
                <div className="flex items-center justify-between gap-2 h-14 sm:h-16">
                    {/* Brand Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group shrink-0">
                        <div className="p-2 rounded-xl bg-gradient-to-br from-violet-500/25 via-purple-500/20 to-amber-400/20 border border-violet-300/25 group-hover:border-amber-300/45 group-hover:shadow-[0_0_20px_rgba(167,139,250,0.4)] transition-all">
                            <ChartNoAxesColumnIcon size={18} className="text-accent group-hover:scale-110 transition-transform" aria-hidden="true" />
                        </div>
                        <span className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${isHome && !isScrolled ? "text-white" : "text-foreground"} group-hover:text-accent`}>
                            RankBoost
                        </span>
                    </Link>

                    {/* Center Desktop Links */}
                    {user ? (
                        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    data-tour={link.tour}
                                    className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium whitespace-nowrap transition-all ${
                                        isActive(link.path)
                                            ? "bg-accent/18 text-accent border border-accent/35 shadow-[0_0_16px_rgba(167,139,250,0.2)]"
                                            : isHome && !isScrolled
                                              ? "text-white/80 hover:text-white hover:bg-white/10"
                                              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                                    }`}
                                >
                                    {link.icon}
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    ) : isHome ? (
                        <div className="hidden md:flex items-center gap-6">
                            {publicAnchors.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className={`text-sm font-medium transition-colors ${
                                        !isScrolled
                                            ? "text-white/80 hover:text-white"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    ) : null}

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center gap-1.5 shrink-0">
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
                            className={`flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-full border text-xs whitespace-nowrap transition-all ${
                                isHome && !isScrolled
                                    ? "bg-white/10 border-white/20 text-white/90 hover:bg-white/20"
                                    : "bg-card/80 border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
                            }`}
                            aria-label="Open command palette"
                            title="Command Palette (Ctrl+K)"
                        >
                            <Search size={13} />
                            {!user && <kbd className="font-mono text-[10px] hidden xl:inline">Ctrl K</kbd>}
                        </button>

                        <button
                            onClick={toggleLanguage}
                            className={`flex items-center gap-1 h-8 px-2.5 rounded-full transition-colors font-medium text-xs whitespace-nowrap ${
                                isHome && !isScrolled
                                    ? "text-white/85 hover:text-white hover:bg-white/10"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                        >
                            <Languages size={14} />
                            {isAr ? "En" : "ع"}
                        </button>

                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className={`h-8 w-8 rounded-full transition-colors flex items-center justify-center ${
                                isHome && !isScrolled
                                    ? "text-white/85 hover:text-white hover:bg-white/10"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                        </button>

                        {user ? (
                            <>
                                <NotificationBell />
                                {user.plan === "free" && (
                                    <Link
                                        to="/settings?tab=subscription"
                                        data-tour="upgrade"
                                        className="px-2.5 py-1 text-xs font-bold rounded-full bg-accent/15 text-accent border border-accent/30 hover:bg-accent hover:text-white transition-colors whitespace-nowrap"
                                    >
                                        {t("navbar.upgrade")}
                                    </Link>
                                )}
                                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full border border-border bg-card/80 text-xs whitespace-nowrap">
                                    <div
                                        className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-amber-400 flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                                    >
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden xl:inline text-foreground font-medium max-w-[76px] truncate" title={user.name}>
                                        {user.name}
                                    </span>
                                    {user.isDemo ? (
                                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                                            DEMO
                                        </span>
                                    ) : (
                                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium uppercase bg-accent/15 border border-accent/25 text-accent shrink-0">
                                            {user.plan}
                                        </span>
                                    )}
                                </div>
                                {user.role === "admin" && (
                                    <Link
                                        to="/admin"
                                        className="p-1.5 text-amber-400 hover:bg-amber-500/10 rounded-full transition-colors flex items-center justify-center"
                                        aria-label="Admin Panel"
                                        title="Admin Panel"
                                    >
                                        <Shield size={16} />
                                    </Link>
                                )}
                                <Link
                                    to="/settings"
                                    className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-full transition-colors flex items-center justify-center"
                                    aria-label="Settings"
                                    title={t("navbar.settings")}
                                >
                                    <SettingsIcon size={16} />
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="p-1.5 rounded-full text-muted-foreground hover:text-danger hover:bg-danger/10 transition-all flex items-center justify-center"
                                    aria-label={t("navbar.logout")}
                                    title={t("navbar.logout")}
                                >
                                    <LogOut size={16} />
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                                        isHome && !isScrolled
                                            ? "text-white/85 hover:text-white"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    {t("navbar.login")}
                                </Link>
                                <Link
                                    to="/register"
                                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#120d24] hover:bg-violet-50 text-sm font-semibold shadow-[0_8px_24px_rgba(255,255,255,0.22)] transition-all hover:scale-[1.03]"
                                >
                                    {t("navbar.getStarted")}
                                    <ArrowRight size={14} className={isAr ? "rotate-180" : ""} />
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle container */}
                    <div className="flex items-center gap-1 md:hidden">
                        {user && <NotificationBell />}
                        <button
                            onClick={toggleLanguage}
                            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
                            className={`p-2 rounded-full transition-colors font-medium text-xs ${
                                isHome && !isScrolled ? "text-white" : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {isAr ? "En" : "ع"}
                        </button>
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                            className={`p-2 rounded-full transition-colors ${
                                isHome && !isScrolled ? "text-white" : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            className={`p-2 ${isHome && !isScrolled ? "text-white" : "text-muted-foreground hover:text-foreground"}`}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-nav"
                        >
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div
                    id="mobile-nav"
                    className="md:hidden mt-2 rounded-2xl border border-border bg-background/95 backdrop-blur-2xl shadow-2xl origin-top"
                    style={{ animation: "slideDown 0.25s cubic-bezier(0.25, 1, 0.5, 1)" }}
                >
                    <div className="px-4 py-4 space-y-1">
                        {user ? (
                            <>
                                <div className="flex items-center gap-3 px-3 py-3 mb-2 bg-muted/60 rounded-xl">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-amber-400 flex items-center justify-center text-sm font-bold text-white">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-semibold text-foreground truncate">{user.name}</div>
                                        <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                                    </div>
                                    {user.plan === "free" && (
                                        <Link
                                            to="/settings?tab=subscription"
                                            onClick={() => setMobileOpen(false)}
                                            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-accent/15 text-accent border border-accent/25"
                                        >
                                            {t("navbar.upgrade")}
                                        </Link>
                                    )}
                                </div>
                                <div className="py-1 space-y-1">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.path}
                                            to={link.path}
                                            onClick={() => setMobileOpen(false)}
                                            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                                                isActive(link.path)
                                                    ? "bg-accent/15 text-accent"
                                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                                            }`}
                                        >
                                            {link.icon}
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                                <Link
                                    to="/settings"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 w-full"
                                >
                                    <SettingsIcon size={16} />
                                    {t("navbar.settings")}
                                </Link>
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setMobileOpen(false);
                                    }}
                                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-danger hover:bg-danger/10 w-full"
                                >
                                    <LogOut size={16} />
                                    {t("navbar.logout")}
                                </button>
                            </>
                        ) : (
                            <div className="py-1 space-y-2">
                                {isHome && (
                                    <div className="pb-2 mb-2 border-b border-border/60 space-y-1">
                                        {publicAnchors.map((item) => (
                                            <a
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="block px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground rounded-xl hover:bg-muted/50"
                                            >
                                                {item.label}
                                            </a>
                                        ))}
                                    </div>
                                )}
                                <Link
                                    to="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-3 py-3 text-sm font-medium text-foreground text-center rounded-xl hover:bg-muted/60"
                                >
                                    {t("navbar.login")}
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-3 py-3 text-sm font-semibold text-center rounded-full bg-white text-[#120d24]"
                                >
                                    {t("navbar.getStarted")}
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
