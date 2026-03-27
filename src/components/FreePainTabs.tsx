'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import localFont from 'next/font/local';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });
const sfProMedium = localFont({ src: '../../public/fonts/SF-Pro-Display-Medium.otf' });

const painTabsData = [
  { 
    id: 'tracking', 
    label: 'Tracking on Spreadsheets',
    problem: { 
        title: 'Tracking assets in Excel, Google Sheets, or SnipeIT', 
        desc: "Error-prone, zero real-time visibility, no lifecycle context. You only find out something's off when an audit hits or someone asks \"where's my laptop?\"" 
    },
    solution: { 
        title: 'One dashboard. Every device. Every employee. Live.', 
        desc: 'Real-time asset tracking with lifecycle status, assignment history, and compliance - no maintenance, no hosting, no spreadsheet merges.' 
    },
    stat: { value: '3 hrs → 3 min', text: 'Average time to locate and verify an asset status across your fleet' } 
  },
  { 
    id: 'tickets', 
    label: 'Tickets Lost in Email',
    problem: { 
        title: 'IT requests scattered across Slack, email, and hallway asks', 
        desc: "No queue, no priority, no audit trail. Things fall through the cracks. You're a sysadmin playing air traffic controller with no radar." 
    },
    solution: { 
        title: 'A real help desk - tickets, SLAs, workflows', 
        desc: "Your team gets a proper IT service desk. Employees submit requests, you manage priorities, and everything is tracked. No more \"did you get my email?\"" 
    },
    stat: { value: '10 min setup', text: 'From no ticketing system to a working service desk - up and running same day' } 
  },
  { 
    id: 'recovery', 
    label: 'Devices Not Coming Back',
    problem: { 
        title: 'Remote employees leave. Laptops don\'t come back.', 
        desc: "You're emailing ex-employees, shipping boxes, hoping for the best. You're a sysadmin, not a ship admin. And cross-border? Forget it." 
    },
    solution: { 
        title: 'We recover devices globally. You click a button.', 
        desc: 'Unduit handles pickup, packaging, shipping, and tracking across 100+ countries. First recovery is on us. After that, pay as you go.' 
    },
    stat: { value: '98% recovery rate', text: 'Average device recovery rate across Unduit\'s enterprise clients globally' } 
  },
  { 
    id: 'buyback', 
    label: 'Old Laptops Losing Value',
    problem: { 
        title: 'End-of-life devices rotting in closets or sold for pennies', 
        desc: 'Traditional ITAD vendors give you lowball offers and zero transparency. End of life shouldn\'t mean end of value.' 
    },
    solution: { 
        title: 'Secure wipe. Fair market value. Transparent process.', 
        desc: 'Real market pricing, certified data destruction, and sustainability reporting. Every dollar recovered goes back to your budget.' 
    },
    stat: { value: '$127K+', text: 'Average combined value recovered per ~100-employee client' } 
  },
];

const TAB_DURATION = 8000; // 8 seconds per tab

const FreePainTabs = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [tabKey, setTabKey] = useState(0);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const startTimer = useCallback(() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            setActiveTab((prev) => (prev + 1) % painTabsData.length);
            setTabKey((k) => k + 1);
        }, TAB_DURATION);
    }, []);

    useEffect(() => {
        if (isAutoPlaying) {
            startTimer();
        }
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [activeTab, isAutoPlaying, startTimer]);

    const handleTabClick = (idx: number) => {
        setActiveTab(idx);
        setTabKey((k) => k + 1);
        setIsAutoPlaying(false); // Stop auto-play once user interacts
        if (timerRef.current) clearTimeout(timerRef.current);
    };

    return (
        <section className="py-24 bg-[#0F1113] text-white overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-semibold text-sm uppercase tracking-wide mb-4"
                        style={{ fontFamily: sfPro.style.fontFamily }}
                    >
                        Sound familiar?
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                        style={{ fontFamily: sfProBold.style.fontFamily }}
                    >
                        Still running IT on <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00]">duct tape?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg"
                    >
                        Pick one — or all four. Most IT teams deal with more than one.
                    </motion.p>
                </div>

                {/* Tabs Header */}
                <div className="flex flex-wrap lg:flex-nowrap gap-4 mb-16">
                    {painTabsData.map((tab, idx) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(idx)}
                            className={`flex-1 relative p-6 rounded-2xl border transition-all duration-300 text-left group min-w-[250px]
                                ${activeTab === idx ? 'bg-[#1A1D1F] border-[#FFB743]/20' : 'bg-transparent border-[#2A2D2F] hover:border-gray-700'}`}
                        >
                            <div className="flex items-center gap-4 mb-2">
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                                    ${activeTab === idx ? 'bg-gradient-to-r from-[#FFB743] to-[#FF5F00] text-white' : 'bg-[#2A2D2F] text-gray-400'}`}>
                                    {idx + 1}
                                </span>
                                <span className={`font-semibold ${activeTab === idx ? 'text-white' : 'text-gray-400'}`} style={{ fontFamily: sfProMedium.style.fontFamily }}>
                                    {tab.label}
                                </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="absolute bottom-0 left-0 h-1 bg-gray-800 w-full overflow-hidden rounded-b-2xl">
                                {activeTab === idx && (
                                    <motion.div
                                        key={tabKey}
                                        initial={{ width: '0%' }}
                                        animate={{ width: '100%' }}
                                        transition={{ duration: isAutoPlaying ? TAB_DURATION / 1000 : 0.3, ease: isAutoPlaying ? 'linear' : 'easeOut' }}
                                        className="h-full bg-gradient-to-r from-[#FFB743] to-[#FF5F00]"
                                    />
                                )}
                            </div>
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-[#1A1D1F] p-8 md:p-12 rounded-[32px] border border-[#2A2D2F]"
                    >
                        {/* The Problem */}
                        <div className="lg:col-span-5">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                <span className="text-red-500 font-bold text-xs uppercase tracking-widest">The Problem</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight opacity-60" style={{ fontFamily: sfProBold.style.fontFamily }}>
                                {painTabsData[activeTab].problem.title}
                            </h3>
                            <p className="text-gray-400 text-lg leading-relaxed opacity-60">
                                {painTabsData[activeTab].problem.desc}
                            </p>
                        </div>

                        {/* Divider */}
                        <div className="hidden lg:flex lg:col-span-1 justify-center items-center">
                            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#2A2D2F] to-transparent" />
                        </div>

                        {/* The Solution */}
                        <div className="lg:col-span-6">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-green-500 font-bold text-xs uppercase tracking-widest">With Unduit</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight text-white" style={{ fontFamily: sfProBold.style.fontFamily }}>
                                {painTabsData[activeTab].solution.title}
                            </h3>
                            <p className="text-gray-400 text-lg leading-relaxed mb-10">
                                {painTabsData[activeTab].solution.desc}
                            </p>
                            
                            {/* Stat callout */}
                            <div className="inline-flex flex-col md:flex-row items-start md:items-center gap-4 bg-[#2A2D2F] p-6 rounded-2xl">
                                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00]" style={{ fontFamily: sfProBold.style.fontFamily }}>
                                    {painTabsData[activeTab].stat.value}
                                </span>
                                <span className="text-sm text-gray-300 max-w-[200px] leading-snug">
                                    {painTabsData[activeTab].stat.text}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default FreePainTabs;
