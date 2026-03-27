'use client';

import React from 'react';
import { motion } from 'framer-motion';
import localFont from 'next/font/local';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });
const sfProMedium = localFont({ src: '../../public/fonts/SF-Pro-Display-Medium.otf' });

const FreeUrgency = () => {
    return (
        <section className="pt-24 pb-12 bg-white overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative mx-auto overflow-hidden shadow-xl shadow-orange-500/10 px-12"
                    style={{
                        width: '964px',
                        height: '330px',
                        borderRadius: '24px',
                        background: 'linear-gradient(90deg, #FBC268 0%, #FF8442 100%)',
                        display: 'flex',
                        alignItems: 'center'
                    }}
                >
                    <div className="relative z-10 w-full flex flex-row items-center justify-between">
                        {/* Left Side: 542px */}
                        <div className="flex flex-col items-start text-left" style={{ width: '542px' }}>
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="mb-4"
                                style={{ 
                                    fontFamily: sfProBold.style.fontFamily,
                                    fontSize: '36px',
                                    fontWeight: 600,
                                    lineHeight: '39.6px',
                                    color: '#FFF'
                                }}
                            >
                                This isn&apos;t free forever
                            </motion.h2>
                            
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                style={{
                                    display: 'flex',
                                    width: '542px',
                                    height: '54px',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    marginBottom: '24px'
                                }}
                            >
                                <p className="text-white/90 text-[18px] leading-[27px]">
                                    We&apos;re opening the platform to growing teams for a limited time.<br />
                                    Once you&apos;re in, you&apos;re locked in at no cost — permanently.
                                </p>
                            </motion.div>
                            
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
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
                                    Claim Your Free Account<span className="btn-arrow" style={{ fontSize: '18px', lineHeight: 1.1 }}>↗</span>
                                </button>
                            </motion.div>
                        </div>
                        
                        {/* Right Side: 315px */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            style={{
                                display: 'flex',
                                width: '315px',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'flex-start',
                                gap: '20px'
                            }}
                        >
                            {[
                                'No credit card required to start',
                                'No contracts — locked in free',
                                'Full platform access',
                                'Real human support'
                            ].map((pill, idx) => (
                                <div key={idx} className="flex items-center gap-3 px-6 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
                                    <span className="text-white font-bold text-sm">✓</span>
                                    <span className="text-white font-medium text-sm md:text-[15px]" style={{ fontFamily: sfProMedium.style.fontFamily }}>{pill}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FreeUrgency;
