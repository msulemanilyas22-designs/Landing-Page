'use client';

import React from 'react';
import { motion } from 'framer-motion';
import localFont from 'next/font/local';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });

const steps = [
    { n: '1', t: 'Create Your Account', d: "Enter your work email. No credit card required to start, no sales call. You're in." },
    { n: '2', t: 'Pick Your Tools', d: 'Select asset tracking, help desk, recovery — whatever you need first.' },
    { n: '3', t: 'Run IT Like a Pro', d: 'Import assets, invite your team, and manage IT the right way.' }
];

const FreeHowItWorks = () => {
    return (
        <section className="py-24 bg-[#FAFAFA]">
            <div className="max-w-[1440px] mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-semibold text-sm uppercase tracking-wide mb-4"
                        style={{ fontFamily: sfPro.style.fontFamily }}
                    >
                        Getting started
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mb-6 text-[#1A1A1A]"
                        style={{ fontFamily: sfProBold.style.fontFamily }}
                    >
                        Live in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00]">under 10 minutes</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto cursor-default">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.n}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative group p-8 rounded-[32px] bg-white border border-gray-100 hover:border-orange-100 transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/5"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center mb-8 shadow-sm border border-orange-100 relative z-10">
                                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00]" style={{ fontFamily: sfProBold.style.fontFamily }}>
                                    {step.n}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-[#1A1A1A] relative z-10" style={{ fontFamily: sfProBold.style.fontFamily }}>
                                {step.t}
                            </h3>
                            <p className="text-gray-500 leading-relaxed text-[15px] relative z-10">
                                {step.d}
                            </p>
                            

                        </motion.div>
                    ))}
                </div>
                
                <div className="mt-20 text-center">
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
                        Create Your Free Account<span className="btn-arrow" style={{ fontSize: '18px', lineHeight: 1.1 }}>↗</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FreeHowItWorks;
