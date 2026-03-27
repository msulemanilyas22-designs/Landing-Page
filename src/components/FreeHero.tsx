'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import localFont from 'next/font/local';
import Link from 'next/link';
import Image from 'next/image';
import { Gift } from 'lucide-react';

const logos = [
    { src: "/UBEREATS.png", alt: "Uber Eats" },
    { src: "/SAP.png", alt: "SAP" },
    { src: "/MONTAGE.png", alt: "Montage" },
    { src: "/FERGUSON.png", alt: "Ferguson" },
    { src: "/HNTB.png", alt: "HNTB" },
    { src: "/ALTRYX.png", alt: "Alteryx" },
    { src: "/MCLANE.png", alt: "McLane" },
];

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProRegular = localFont({ src: '../../public/fonts/SF-Pro-Display-Regular.otf' });
const sfProMedium = localFont({ src: '../../public/fonts/SF-Pro-Display-Medium.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });

const FreeHero = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuItems = [
        'Full IT Asset Tracking',
        'Full IT Help Desk & Ticketing',
        'Device Buyback & Recycling',
        '1 free remote device recovery',
        '10 device procurement requests',
        'Enterprise security (SOC 2, R2, ISO)',
    ];

    return (
        <section
            className="relative min-h-[90vh] px-6 pt-[140px] pb-24 overflow-hidden bg-white"
            style={{
                fontFamily: sfProRegular.style.fontFamily,
            }}
        >
            {/* Background video */}
            <div className="absolute inset-0 w-full h-full" style={{ opacity: 0.6, transform: 'translateY(50px)' }}>
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source
                        src="/Comulative use _Grok Imagine Video_2026-03-03_16-17-33.mp4"
                        type="video/mp4"
                    />
                </video>
            </div>
            <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col items-center text-center">
                {/* Top Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-6"
                >
                    <span
                        className="hero-gradient-text px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide uppercase bg-[#FFF5EF]"
                        style={{ fontFamily: sfPro.style.fontFamily, border: '1px solid rgba(255, 183, 67, 0.2)' }}
                    >
                        Limited-Time Free Tier
                    </span>
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-[48px] md:text-[68px] lg:text-[76px] xl:text-[84px] leading-[1.05] tracking-tight mb-8 text-[#1A1A1A]"
                    style={{
                        fontFamily: sfProMedium.style.fontFamily,
                        fontWeight: 500,
                    }}
                >
                    Enterprise-Level IT,
                    <br />
                    <span
                        className="hero-gradient-text"
                        style={{
                            background: 'linear-gradient(90deg, #FFB743 0%, #FF5F00 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            display: 'inline-block',
                        }}
                    >
                        for Free. Really.
                    </span>
                </motion.h1>

                {/* Sub-headline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg md:text-xl text-[#333333] max-w-3xl mb-12 leading-relaxed"
                >
                    Full asset tracking, IT help desk, device recovery, and buyback – the same platform Fortune 500 IT teams use. Now free for growing companies, no catch.
                </motion.p>

                {/* Bullet Points */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-wrap justify-center gap-6 md:gap-12 mb-14"
                >
                    {['No credit card required to start', 'No contracts', 'Locked in free once enrolled'].map((bullet, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-[#16A34A] flex items-center justify-center">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            <span className="text-[17px] font-medium text-[#1A1A1A]">{bullet}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Buttons wrapper */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="relative flex flex-wrap justify-center gap-4 items-center"
                >
                    {/* CTA Button */}
                    <Link
                        href="#signup"
                        suppressHydrationWarning
                        className="hero-get-started-btn inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                        style={{
                            height: 50,
                            paddingLeft: 24,
                            paddingRight: 24,
                            borderRadius: 10,
                            color: 'white',
                            fontSize: '16px',
                            fontFamily: sfPro.style.fontFamily,
                        }}
                    >
                        Create Free Account
                        <span className="btn-arrow" style={{ fontSize: '18px', lineHeight: 1.1 }}>↗</span>
                    </Link>

                    {/* What's Included Button - Hover Slide-up */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsMenuOpen(true)}
                        onMouseLeave={() => setIsMenuOpen(false)}
                    >
                        <button
                            className="flex items-center justify-center transition-opacity hover:opacity-70"
                            style={{
                                height: 50,
                                paddingLeft: 8,
                                paddingRight: 8,
                                background: 'transparent',
                                border: 'none',
                                borderBottom: '1.5px solid #1A1A1A',
                                color: '#1A1A1A',
                                fontSize: '16px',
                                fontFamily: sfProMedium.style.fontFamily,
                            }}
                        >
                            <Gift size={20} className="mr-2 text-[#FF5F00]" />
                            What&apos;s included?
                        </button>

                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    transition={{ duration: 0.2, ease: 'easeOut' }}
                                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 w-[320px] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gray-100 p-8 text-left z-20 overflow-hidden"
                                >
                                    <div className="relative z-10">
                                        <h3
                                            className="text-lg font-bold mb-6 text-[#1A1A1A]"
                                            style={{ fontFamily: sfPro.style.fontFamily }}
                                        >
                                            Your free account includes:
                                        </h3>
                                        <ul className="space-y-4">
                                            {menuItems.map((item, i) => (
                                                <li key={i} className="flex items-start gap-4">
                                                    <div className="w-5 h-5 mt-0.5 rounded-full border border-orange-500/20 bg-orange-50 flex items-center justify-center flex-shrink-0">
                                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                            <defs>
                                                                <linearGradient id="heroGradientStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                                                                    <stop offset="0%" stopColor="#FFB743" />
                                                                    <stop offset="100%" stopColor="#FF5F00" />
                                                                </linearGradient>
                                                            </defs>
                                                            <polyline points="20 6 9 17 4 12" stroke="url(#heroGradientStroke)" />
                                                        </svg>
                                                    </div>
                                                    <span className="text-[15px] leading-snug font-medium text-[#333333]">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    {/* Decorative gradient inside the slide-up */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50/50 rounded-full blur-3xl -mr-16 -mt-16" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* Main Product Image Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                    className="w-full max-w-[1024px] z-10 mt-16"
                >
                    <div className="relative w-full">
                        <Image
                            src="/image.png"
                            alt="Unduit Platform Dashboard"
                            width={1024}
                            height={600}
                            className="w-full h-auto object-cover"
                            priority
                        />
                    </div>
                </motion.div>

                {/* Trusted By - Glass Logo Ticker */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="w-full max-w-[1192px] z-10 mt-16 mb-8"
                >
                    <div
                        className="flex flex-col justify-center items-center backdrop-blur-md"
                        style={{
                            width: '100%',
                            height: 180,
                            gap: 10,
                            borderRadius: 32,
                            border: '3px solid #FFF',
                            background: 'rgba(255, 255, 255, 0.50)',
                        }}
                    >
                        <p
                            className="text-center tracking-[0.15em] uppercase text-[#374051]"
                            style={{
                                fontFamily: sfProRegular.style.fontFamily,
                                fontSize: '14px',
                                fontWeight: 400
                            }}
                        >
                            Trusted by Global IT Teams
                        </p>
                        <div className="logo-ticker-wrapper w-full px-4">
                            <div className="logo-ticker">
                                {logos.map((logo, i) => (
                                    <div key={i} className="flex-shrink-0 flex items-center justify-center px-8">
                                        <Image
                                            src={logo.src}
                                            alt={logo.alt}
                                            width={320}
                                            height={96}
                                            className="h-[96px] w-auto object-contain"
                                        />
                                    </div>
                                ))}
                                {/* Duplicate for seamless loop */}
                                {logos.map((logo, i) => (
                                    <div key={`dup-${i}`} className="flex-shrink-0 flex items-center justify-center px-8">
                                        <Image
                                            src={logo.src}
                                            alt={logo.alt}
                                            width={320}
                                            height={96}
                                            className="h-[96px] w-auto object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Background elements */}
        </section>
    );
};

export default FreeHero;
