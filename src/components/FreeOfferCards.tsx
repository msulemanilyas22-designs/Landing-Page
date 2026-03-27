'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import localFont from 'next/font/local';



const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });

const offerCardsData = [
  { 
    title: 'IT Asset Tracking', 
    desc: 'Track every device, every employee, every status. Real-time dashboard for your entire IT inventory.', 
    tag: 'Full Access', 
    tagType: 'default',
    iconPath: '/IT Asset Tracking.svg',
    details: ['Hardware & software asset management', 'Device assignment & employee mapping', 'Chain of custody tracking', 'Lifecycle status & condition tracking', 'Custom fields & tagging', 'Import/export & bulk operations', 'Audit-ready reports'] 
  },
  { 
    title: 'IT Help Desk & Ticketing', 
    desc: 'A real service desk. Employees submit requests, you manage tickets with workflows and full visibility.', 
    tag: 'Full Access', 
    tagType: 'default',
    iconPath: '/IT Help Desk & Ticketing.svg',
    details: ['Ticket creation & auto-routing', 'SLA tracking & escalation rules', 'Full ticket history & audit log', 'Priority, status & category management', 'Team assignment & collaboration', 'Employee self-service portal', 'Reporting & resolution metrics'] 
  },
  { 
    title: 'Remote Device Recovery', 
    desc: 'Get devices back from offboarded remote employees. We handle pickup, shipping, and tracking globally.', 
    tag: '1 Free Recovery', 
    tagType: 'green',
    iconPath: '/Remote Device Recovery.svg',
    details: ['No box packing - we handle everything', 'Automated employee alerts & reminders', 'Pre-paid shipping labels generated', 'Real-time tracking dashboard', 'Global coverage in 100+ countries', 'PAYG for additional recoveries'] 
  },
  { 
    title: 'Buyback & Recycling', 
    desc: 'Securely resell or recycle end-of-life assets. Fair market value, certified data wipe, sustainability reporting.', 
    tag: 'Included', 
    tagType: 'default',
    iconPath: '/Buyback & Recycling.svg',
    details: ['Fair market value quotes (not ITAD lowball)', 'Certified data destruction (NIST 800-88)', 'Sustainability & ESG reporting', 'Certificate of recycling / destruction', 'End-to-end transparent process'] 
  },
  { 
    title: 'Device Procurement', 
    desc: 'Submit device requests with MDM and ABM enrollment handled. Configured, shipped, ready for day one.', 
    tag: '10 Requests', 
    tagType: 'default',
    iconPath: '/Device Procurement.svg',
    details: ['New & certified refurbished devices', 'MDM & ABM pre-enrollment', 'Custom configuration & imaging', 'Direct-to-employee global shipping'] 
  },
  { 
    title: 'Enterprise Security', 
    desc: 'SOC 2, R2, ISO certified. Same compliance standards used by Fortune 500 clients - on the free tier.', 
    tag: 'Enterprise-Grade', 
    tagType: 'muted',
    iconPath: '/Enterprise Security.svg',
    details: ['SOC 2 Type II certified', 'R2 & ISO 14001 certified', 'NIST 800-88 data sanitization', 'Role-based access controls', 'Full audit trail & logging'] 
  },
];

const FreeOfferCards = () => {
    const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

    return (
        <section id="what-you-get" className="py-24 bg-[#FAFAFA]">
            <div className="max-w-[1440px] mx-auto px-6 xl:px-[150px]">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-semibold text-sm uppercase tracking-wide mb-4"
                        style={{ fontFamily: sfPro.style.fontFamily }}
                    >
                        Your free stack
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mb-6 text-[#1A1A1A]"
                        style={{ fontFamily: sfProBold.style.fontFamily }}
                    >
                        Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00]">run IT properly</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 text-lg max-w-3xl mx-auto"
                    >
                        Same platform used by Fortune 500 IT teams. No trial limits. No feature walls. Click any card to see what&apos;s inside.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {offerCardsData.map((card, idx) => (
                        <motion.div
                            key={card.title}
                            layout
                            onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                            whileHover={{ y: -8 }}
                            className={`group cursor-pointer p-8 transition-all duration-500 relative overflow-hidden hover:shadow-[0_32px_64px_rgba(255,183,67,0.12)]
                                ${expandedIdx === idx ? 'shadow-xl' : ''}`}
                            style={{
                                borderRadius: '28px',
                                border: expandedIdx === idx ? '2px solid rgba(255,183,67,0.2)' : '2px solid #F3F4F6',
                                background: expandedIdx === idx ? '#FAFAFA' : '#FFFFFF',
                            }}
                        >
                            {/* Card Hover Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#FFB743]/5 to-[#FF5F00]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
                            {/* Subtle line at the bottom */}
                            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FFB743] to-[#FF5F00] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none z-0" />
                            <div className="flex justify-between items-start mb-6 relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-gray-100 shrink-0">
                                    <img src={card.iconPath} alt={card.title} className="w-14 h-14 object-contain" />
                                </div>
                                <motion.div 
                                    animate={{ rotate: expandedIdx === idx ? 45 : 0 }}
                                    className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FFB743] group-hover:to-[#FF5F00] transition-colors"
                                >
                                    <span className="text-2xl font-light">+</span>
                                </motion.div>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-3 text-[#1A1A1A]" style={{ fontFamily: sfProBold.style.fontFamily }}>
                                    {card.title}
                                </h3>
                                <p className="text-gray-500 mb-6 leading-relaxed">
                                    {card.desc}
                                </p>
                                
                                <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider
                                    ${card.tagType === 'green' ? 'bg-green-50 text-green-600' : card.tagType === 'muted' ? 'bg-gray-100 text-gray-500' : 'bg-orange-50 text-orange-600'}`}>
                                    {card.tag}
                                </span>
                            </div>

                            <AnimatePresence>
                                {expandedIdx === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden mt-8 pt-6 border-t border-gray-200/50"
                                    >
                                        <ul className="space-y-3">
                                            {card.details.map((detail, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] text-sm mt-0.5">✓</span>
                                                    <span className="text-sm text-[#333333] font-medium leading-snug">{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Background glow on hover */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50/50 rounded-full blur-3xl -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <button
                        className="hero-get-started-btn inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                        style={{
                            height: 50,
                            paddingTop: 16,
                            paddingBottom: 16,
                            paddingLeft: 24,
                            paddingRight: 24,
                            borderRadius: 10,
                            color: 'white',
                            fontSize: '16px',
                            fontFamily: sfPro.style.fontFamily,
                        }}
                    >
                        Get All of This — Free<span className="btn-arrow" style={{ fontSize: '18px', lineHeight: 1.1 }}>↗</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FreeOfferCards;
