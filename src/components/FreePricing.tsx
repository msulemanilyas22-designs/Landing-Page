'use client';

import React from 'react';
import { motion } from 'framer-motion';
import localFont from 'next/font/local';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });
const sfProMedium = localFont({ src: '../../public/fonts/SF-Pro-Display-Medium.otf' });

const costRows = [
  { name: 'ITAM Software', sub: 'SnipeIT SaaS or comparable', diy: '$60-120/mo', unduit: '$0' },
  { name: 'IT Help Desk / Ticketing', sub: 'Freshdesk, Jira SM, Zendesk IT tier', diy: '$60-150/mo', unduit: '$0' },
  { name: 'Device Recovery (per offboarding)', sub: 'Shipping logistics + staff time', diy: '~$100/device', unduit: '~$60/device' },
  { name: 'ITAD / Buyback', sub: 'Value lost to vendor margin on resale', diy: '60-80% margin lost', unduit: 'Fair market' },
  { name: 'Admin overhead', sub: 'Manual tracking, coordination, chasing ex-employees', diy: '10+ hrs/week', unduit: 'Automated' },
];

const FreePricing = () => {
    return (
        <section id="pricing" className="py-24 bg-white">
            <div className="max-w-[1440px] mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-semibold text-sm uppercase tracking-wide mb-4"
                        style={{ fontFamily: sfPro.style.fontFamily }}
                    >
                        Pricing
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mb-6 text-[#1A1A1A]"
                        style={{ fontFamily: sfProBold.style.fontFamily }}
                    >
                        What you&apos;re actually <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00]">saving</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 text-lg max-w-2xl mx-auto"
                    >
                        The average IT team cobbles together 3-4 paid tools for what Unduit does in one.
                    </motion.p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
                    {/* DIY Card */}
                    <div className="p-10 rounded-[32px] bg-[#FAFAFA] border border-gray-100 shadow-sm relative overflow-hidden group flex flex-col">
                        <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-6" style={{ fontFamily: sfPro.style.fontFamily }}>DIY Setup</p>
                        <div className="flex items-baseline gap-2 mb-4">
                            <span className="text-4xl font-bold line-through text-gray-300" style={{ fontFamily: sfProBold.style.fontFamily }}>$300+</span>
                            <span className="text-gray-400 font-medium">/mo</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">Fragmented tools, manual processes, hidden overhead.</p>
                        
                        <ul className="space-y-4 mb-10">
                            {[
                                { t: 'ITAM tool (SnipeIT self-hosted)', s: '~$20-40/mo hosting + 10 hrs/mo maintenance' },
                                { t: 'Help Desk (Freshdesk, Jira SM)', s: '$60-150/mo for a small team' },
                                { t: 'Device recovery (manual)', s: '~$100/device including staff time' },
                                { t: 'ITAD / Buyback — vendor margin', s: '60-80% loss vs market', cross: true },
                                { t: 'No MDM-enrolled procurement', s: 'Manual configuration', cross: true },
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <span className={item.cross ? 'text-gray-300 mt-1' : 'text-gray-400 mt-1'}>{item.cross ? '✕' : '✓'}</span>
                                    <div className="flex flex-col">
                                        <span className="text-[15px] font-semibold text-gray-500">{item.t}</span>
                                        <span className="text-xs text-gray-400">{item.s}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-4 rounded-xl border-2 border-gray-100 bg-white text-[#1A1A1A] font-bold hover:bg-gray-50 transition-all mt-auto">Switch to Free</button>
                    </div>

                    {/* Unduit Card */}
                    <motion.div 
                        whileHover={{ y: -8, scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                        className="p-10 rounded-[32px] bg-[#1A1A1A] text-white border-4 border-[#FFB743] shadow-2xl shadow-orange-500/10 relative overflow-hidden cursor-default flex flex-col"
                    >
                        <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-6" style={{ fontFamily: sfPro.style.fontFamily }}>Unduit Free</p>
                        <div className="flex items-baseline gap-2 mb-4">
                            <span className="text-5xl font-bold text-white" style={{ fontFamily: sfProBold.style.fontFamily }}>$0</span>
                            <span className="text-gray-400 font-medium">/mo, always*</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-8 pb-8 border-b border-white/10">Everything in one platform. Locked in free once enrolled.</p>
                        
                        <ul className="space-y-4 mb-10">
                            {[
                                { t: 'Full ITAM', s: '$60-120/mo equivalent savings' },
                                { t: 'Full ITSM (Ticketing)', s: '$60-150/mo equivalent savings' },
                                { t: '1 free device recovery', s: '~$60/device after (global managed)' },
                                { t: 'Buyback & ITAD', s: 'Fair market value pricing' },
                                { t: '10 procurement requests', s: 'MDM/ABM pre-configured' },
                                { t: 'Enterprise Security', s: 'SOC 2, R2, ISO certified' },
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-4">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] mt-1 font-bold">✓</span>
                                    <div className="flex flex-col">
                                        <span className="text-[15px] font-bold text-white shadow-sm">{item.t}</span>
                                        <span className="text-xs text-gray-400">{item.s}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FFB743] to-[#FF5F00] text-white font-bold hover:bg-[#E85C1D] transition-all shadow-lg shadow-orange-400/30 mt-auto">Claim Free Access</button>
                        
                        {/* Decorative glow */}
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-r from-[#FFB743] to-[#FF5F00]/10 rounded-full blur-[100px] -mr-32 -mb-32 pointer-events-none" />
                    </motion.div>
                </div>

                {/* Value Strip */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto mb-20 p-1 bg-[#FAFAFA] rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    {[
                        { n: '$2,400+', t: 'Annual software savings', d: 'vs paying for ITAM + ITSM separately' },
                        { n: '$127K+', t: 'Avg combined recovery', d: 'buyback returns + minimal asset loss' },
                        { n: '10+ hrs', t: 'Saved per week', d: 'eliminating manual asset tracking chaos' },
                    ].map((stat, idx) => (
                        <div key={idx} className={`flex-1 flex flex-col items-center text-center p-8 ${idx < 2 ? 'md:border-r border-gray-50' : ''}`}>
                            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] mb-2" style={{ fontFamily: sfProBold.style.fontFamily }}>{stat.n}</span>
                            <span className="text-sm font-bold text-[#1A1A1A] mb-1" style={{ fontFamily: sfPro.style.fontFamily }}>{stat.t}</span>
                            <span className="text-[11px] text-gray-400 leading-snug">{stat.d}</span>
                        </div>
                    ))}
                </div>

                {/* Cost Breakdown Table */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-[#1A1A1A] rounded-t-2xl py-6 px-8 flex justify-between items-center text-white font-bold uppercase tracking-widest" style={{ fontFamily: sfPro.style.fontFamily }}>
                        <div className="w-1/2 flex flex-col gap-1">
                            <span className="text-[11px]">What you&apos;re paying for now</span>
                            <span className="text-[10px] font-medium opacity-60 normal-case">*Based on typical monthly cost</span>
                        </div>
                        <span className="w-1/4 text-center text-[11px]">DIY cost</span>
                        <span className="w-1/4 text-right text-[11px]">Unduit Free</span>
                    </div>
                    {costRows.map((row, idx) => (
                        <div key={idx} className={`flex justify-between items-center p-6 px-8 border-x border-b ${idx === costRows.length - 1 ? 'rounded-b-2xl' : ''} bg-white transition-all hover:bg-gray-50`}>
                            <div className="w-1/2 flex flex-col">
                                <span className="text-[15px] font-bold text-[#1A1A1A]" style={{ fontFamily: sfProMedium.style.fontFamily }}>{row.name}</span>
                                <span className="text-[13px] text-gray-400">{row.sub}</span>
                            </div>
                            <div className="w-1/4 text-center font-semibold text-gray-500 text-[15px]">{row.diy}</div>
                            <div className="w-1/4 text-right font-bold text-green-600 text-[15px]">{row.unduit}</div>
                        </div>
                    ))}
                    
                    <div 
                        className="mt-8 flex flex-col md:flex-row justify-between items-center gap-6 p-10 relative overflow-hidden"
                        style={{
                            borderRadius: '24px',
                            background: 'linear-gradient(269deg, #FBC268 -7.95%, #FE994F 76.01%, #FF8442 119.66%)'
                        }}
                    >
                        <div className="flex-1 relative z-10">
                            <h4 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: sfProBold.style.fontFamily }}>$2,400+/year in software savings</h4>
                            <p className="text-sm text-white/90 leading-relaxed">This is before counting the $127K+ average in combined value recovery through<br />buyback and asset protection.</p>
                        </div>
                        <div className="flex flex-col items-center gap-2 relative z-10">
                            <button 
                                className="hero-get-started-btn inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                                style={{
                                    height: 50,
                                    padding: '16px 24px',
                                    borderRadius: 10,
                                    color: 'white',
                                    fontSize: '16px',
                                    fontFamily: sfPro.style.fontFamily,
                                }}
                            >
                                Start Saving Now<span className="btn-arrow" style={{ fontSize: '18px', lineHeight: 1.1 }}>↗</span>
                            </button>
                            <p className="text-[11px] text-white font-medium">*Based on typical monthly cost</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FreePricing;
