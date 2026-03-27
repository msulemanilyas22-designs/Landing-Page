"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import localFont from 'next/font/local';
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronDown,
    Truck,
    Activity,
    Wrench,
    ShieldCheck,
    RefreshCw,
    Monitor,
    ArrowUpDown,
    ShoppingCart,
    BarChart2,
    Package,
    Settings,
    Headphones,
    Globe,
    Shield,
    Tag,
    Trash2,
    Leaf,
    Shuffle,
    MapPin,
    CornerDownLeft,
    // Explore icons
    Briefcase,
    Users,
    DollarSign,
    Lock,
    HeartPulse,
    GraduationCap,
    Factory,
    Hotel,
    Layout,
    Grid3X3,
    Zap,
    LifeBuoy,
    Handshake,
    Info,
    Library,
    PenTool,
    MessageCircleQuestion,
    Newspaper,
    Calculator,
    FileText,
    BookOpen,
    Code2,
} from "lucide-react";

const UnduitU = ({ size = 14, color = "currentColor", ...props }: any) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 460 493"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M365.88 35.0303H459.582L459.581 327.036C459.581 354.445 453.76 380.691 442.285 405.372C432.172 426.561 419.133 443.859 403.4 456.499C387.267 469.538 367.442 478.852 344.69 484.108C315.518 491.093 285.216 492.856 256.443 492.856C244.568 492.856 233.125 492.457 222.049 492.091C205.151 491.492 189.018 489.563 174.216 486.07C151.863 481.014 128.346 474.029 107.922 458.861C103.265 455.368 98.9745 451.476 94.8831 447.385C70.5677 424.632 55.9984 394.695 51.3415 358.936C48.4144 341.838 46.8843 322.778 46.8843 304.117L51.3418 138.077H0L92.6819 0L185.538 138.077H134.196L141.951 311.269C141.951 322.346 143.314 332.258 146.042 341.971C154.192 371.909 173.251 389.007 204.353 394.661L206.481 395.061C215.629 396.424 223.412 397.589 231.163 397.589C253.915 397.589 275.303 397.589 296.691 396.225C335.776 393.298 361.821 367.252 364.548 328.2C365.912 321.015 365.912 312.466 365.912 304.084L365.913 35.0303H365.88Z"
            fill={color}
        />
    </svg>
);

const sfProRegular = localFont({ src: '../../public/fonts/SF-Pro-Display-Regular.otf' });
const sfProMedium = localFont({ src: '../../public/fonts/SF-Pro-Display-Medium.otf' });
const sfProSemibold = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });

const servicesData = [
    {
        label: "Procure and Deploy",
        href: "/services/procure-and-deploy",
        icon: Truck,
        customIcon: true,
        subItems: [
            { label: "Device Provisioning & Configuration", icon: Monitor },
            { label: "Replacement and Upgrade Planning", icon: ArrowUpDown },
            { label: "eOrdering for Employees", icon: ShoppingCart },
        ],
    },
    {
        label: "Track and Manage",
        href: "/services/track-and-manage",
        icon: Activity,
        subItems: [
            { label: "Remote Employee Device Return", icon: CornerDownLeft },
            { label: "IT Inventory and Warehouse Management", icon: Package },
        ],
    },
    {
        label: "Maintain and Support",
        href: "/services/maintain-and-support",
        icon: Wrench,
        subItems: [
            { label: "Device Repair", icon: Settings },
            { label: "Insights", icon: BarChart2 },
            { label: "Remote IT Support / Helpdesk", icon: Headphones },
        ],
    },
    {
        label: "Recover and Secure",
        href: "/services/recover-and-secure",
        icon: ShieldCheck,
        subItems: [
            { label: "Global IT Asset Recovery / Remote Employee Device Return", icon: Globe },
        ],
    },
    {
        label: "Redeploy or Recycle",
        href: "/services/redeploy-or-recycle",
        icon: RefreshCw,
        subItems: [
            { label: "Certified Data Erasure", icon: Shield },
            { label: "B2B Device Buyback & Remarketing/Resale", icon: Tag },
            { label: "Device Disposal and Retirement", icon: Trash2 },
            { label: "E-Waste Recycling", icon: Leaf },
            { label: "Asset Reallocation and Redistribution", icon: Shuffle },
            { label: "Global ITAD", icon: MapPin },
        ],
    },
];

const exploreData = [
    {
        heading: "By Role",
        href: "/explore/by-role",
        items: [
            { label: "Information Technology", href: "/explore/role/information-technology", icon: Monitor },
            { label: "Human Resource", href: "/explore/role/human-resource", icon: Users },
            { label: "Operations", href: "/explore/role/operations", icon: Briefcase },
            { label: "Finance", href: "/explore/role/finance", icon: DollarSign },
            { label: "Cyber Security", href: "/explore/role/cyber-security", icon: Lock },
        ],
    },
    {
        heading: "Use Cases",
        href: "/explore/use-cases",
        items: [
            { label: "Remote Employee IT Support", href: "/explore/use-cases/remote-employee-it-support", icon: Headphones },
            { label: "IT Cost Optimization", href: "/explore/use-cases/it-cost-optimization", icon: DollarSign },
            { label: "Compliance Management", href: "/explore/use-cases/compliance-management", icon: Shield },
        ],
    },
    {
        heading: "By Industry",
        href: "/explore/by-industry",
        items: [
            { label: "Healthcare", href: "/explore/industry/healthcare", icon: HeartPulse },
            { label: "Education", href: "/explore/industry/education", icon: GraduationCap },
            { label: "Manufacturing", href: "/explore/industry/manufacturing", icon: Factory },
            { label: "Financial Services", href: "/explore/industry/finance", icon: DollarSign },
            { label: "Hospitality", href: "/explore/industry/hospitality", icon: Hotel },
        ],
    },
];

const platformData = [
    { label: "Platform Overview", desc: "Learn about our IT Asset Lifecycle management Platform", href: "/platform/overview", icon: Layout },
    { label: "App Directory", desc: "Explore a diverse array of mini apps availaibe on Unduit platform", href: "/platform/all-apps", icon: Grid3X3 },
    { label: "Integrations", desc: "Reach our dedicated team for support and partnerships", href: "/platform/integrations", icon: Zap },
    { label: "ITAM", desc: "Complete IT Asset Management optimized at every stage of ITAM", href: "/platform/itam", icon: Activity },
    { label: "ITSM", desc: "Streamline ticketing, SLA tracking, and AI-driven support resolution", href: "/platform/itsm", icon: LifeBuoy },
];

const companyData = [
    { label: "About Us", href: "/company/about-us", icon: UnduitU },
    { label: "Careers", href: "/company/careers", icon: Briefcase },
    { label: "Security & Compliance", href: "/company/security-compliance", icon: ShieldCheck },
    { label: "Partner Program", href: "/company/partner-program", icon: Handshake },
    { label: "Sustainability Policy", href: "/company/sustainability-policy", icon: Leaf },
];

const resourcesData = [
    { label: "Resource Library", href: "/resources/library", icon: Library },
    { label: "Blogs", href: "/resources/blogs", icon: PenTool },
    { label: "FAQs", href: "/resources/faqs", icon: MessageCircleQuestion },
    { label: "Newsroom", href: "/resources/newsroom", icon: Newspaper },
    { label: "ROI Calculator", href: "/resources/roi-calculator", icon: Calculator },
    { label: "Case Studies", href: "/resources/case-studies", icon: FileText },
    { label: "IT Dictionary", href: "/resources/it-dictionary", icon: BookOpen },
    { label: "Documentation and APIs", href: "/resources/docs-api", icon: Code2 },
    { label: "Design Guide", href: "/resources/design-guide", icon: Layout },
    { label: "Unduit Free", href: "/resources/unduit-free", icon: Zap },
];



export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const [hoveredService, setHoveredService] = useState<string | null>(null);
    const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [exploreOpen, setExploreOpen] = useState(false);
    const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
    const [hoveredExploreItem, setHoveredExploreItem] = useState<string | null>(null);
    const [hoveredExploreSection, setHoveredExploreSection] = useState<string | null>(null);
    const exploreTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [platformOpen, setPlatformOpen] = useState(false);
    const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
    const [hoveredPlatformItem, setHoveredPlatformItem] = useState<string | null>(null);
    const platformTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [companyOpen, setCompanyOpen] = useState(false);
    const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
    const [hoveredCompanyItem, setHoveredCompanyItem] = useState<string | null>(null);
    const companyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [resourcesOpen, setResourcesOpen] = useState(false);
    const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
    const [hoveredResourcesItem, setHoveredResourcesItem] = useState<string | null>(null);
    const resourcesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleServicesEnter = () => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        setServicesOpen(true);
    };

    const handleServicesLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => setServicesOpen(false), 120);
    };

    const handleExploreEnter = () => {
        if (exploreTimeoutRef.current) clearTimeout(exploreTimeoutRef.current);
        setExploreOpen(true);
    };

    const handleExploreLeave = () => {
        exploreTimeoutRef.current = setTimeout(() => setExploreOpen(false), 120);
    };

    const handlePlatformEnter = () => {
        if (platformTimeoutRef.current) clearTimeout(platformTimeoutRef.current);
        setPlatformOpen(true);
    };

    const handlePlatformLeave = () => {
        platformTimeoutRef.current = setTimeout(() => setPlatformOpen(false), 120);
    };

    const handleCompanyEnter = () => {
        if (companyTimeoutRef.current) clearTimeout(companyTimeoutRef.current);
        setCompanyOpen(true);
    };

    const handleCompanyLeave = () => {
        companyTimeoutRef.current = setTimeout(() => setCompanyOpen(false), 120);
    };

    const handleResourcesEnter = () => {
        if (resourcesTimeoutRef.current) clearTimeout(resourcesTimeoutRef.current);
        setResourcesOpen(true);
    };

    const handleResourcesLeave = () => {
        resourcesTimeoutRef.current = setTimeout(() => setResourcesOpen(false), 120);
    };

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
            style={{ background: "rgba(255, 255, 255, 0.60)" }}
        >
            {/* Global SVG gradient definition — allows icons to use gradient stroke via url(#menuIconGrad) */}
            <div style={{ width: 0, height: 0, position: "absolute", pointerEvents: "none" }} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                    <defs>
                        <linearGradient id="menuIconGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24">
                            <stop offset="0%" stopColor="#FFB743" />
                            <stop offset="100%" stopColor="#FF5F00" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
            {/* Navigation Bar */}
            <div
                className="mx-auto flex items-center justify-between"
                style={{
                    height: 92,
                    paddingLeft: 42,
                    paddingRight: 42,
                    background: "rgba(255, 255, 255, 0.20)",
                }}
            >
                {/* Logo */}
                <Link href="/" className="flex items-start gap-2.5 py-5" style={{ width: 266 }}>
                    <div className="relative" style={{ width: 134, height: 32 }}>
                        <Image
                            src="/unduit.svg"
                            alt="Unduit"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Nav Links - Removed per request */}
                <div className="hidden lg:flex items-center">
                </div>

                {/* CTA Buttons */}
                <div className="hidden lg:flex items-start gap-4" style={{ height: 50 }}>
                    <button
                        suppressHydrationWarning
                        className="inline-flex flex-col justify-center items-center cursor-pointer hover:scale-105 transition-transform"
                        style={{
                            height: 50,
                            paddingLeft: 24,
                            paddingRight: 24,
                            paddingTop: 16,
                            paddingBottom: 16,
                            background: "#FFFFFF",
                            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.04)",
                            borderRadius: 10,
                            border: "1px solid rgba(0, 0, 0, 0.05)",
                            gap: 10,
                        }}
                    >
                        <div className="inline-flex justify-center items-center" style={{ gap: 8 }}>
                            <span style={{ color: "black", fontSize: '16px', fontFamily: sfProMedium.style.fontFamily }}>
                                Go to Unduit.com
                            </span>
                        </div>
                    </button>

                    <button
                        suppressHydrationWarning
                        className="inline-flex flex-col justify-center items-center cursor-pointer hover:scale-105 transition-transform"
                        style={{
                            height: 50,
                            paddingLeft: 20,
                            paddingRight: 20,
                            paddingTop: 16,
                            paddingBottom: 16,
                            background: "linear-gradient(134deg, #475565 0%, #000710 100%)",
                            borderRadius: 10,
                            border: "none",
                            gap: 10,
                        }}
                    >
                        <div className="inline-flex justify-center items-center" style={{ gap: 8 }}>
                            <span style={{ color: "white", fontSize: '16px', fontFamily: sfProSemibold.style.fontFamily }}>
                                Get Free Access
                            </span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`w-6 h-0.5 bg-black transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`w-6 h-0.5 bg-black transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
                    <span className={`w-6 h-0.5 bg-black transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-md border-t border-gray-100"
                    >
                        <div className="px-6 py-6 flex flex-col gap-2">
                            {/* Mobile Nav Links - Removed per request */}

                            <div className="flex flex-col gap-3 mt-4">
                                <button
                                    className="w-full py-4 px-6 text-center cursor-pointer"
                                    style={{
                                        background: "#FFFFFF",
                                        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.04)",
                                        borderRadius: 10,
                                        border: "1px solid rgba(0, 0, 0, 0.05)",
                                        color: "black",
                                        fontSize: '16px',
                                        fontFamily: `${sfProMedium.style.fontFamily}, "SF Pro Display", sans-serif`,
                                    }}
                                >
                                    Go to Unduit.com
                                </button>
                                <button
                                    className="w-full py-4 px-6 text-center cursor-pointer"
                                    style={{
                                        background: "linear-gradient(134deg, #475565 0%, #000710 100%)",
                                        borderRadius: 10,
                                        border: "none",
                                        color: "white",
                                        fontSize: '16px',
                                        fontFamily: `${sfProSemibold.style.fontFamily}, "SF Pro Display", sans-serif`,
                                    }}
                                >
                                    Get Free Access
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav >
    );
}
