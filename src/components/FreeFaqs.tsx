'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import localFont from 'next/font/local';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });
const sfProRegular = localFont({ src: '../../public/fonts/SF-Pro-Display-Regular.otf' });

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const faqsData = [
  { q: 'Is Unduit actually free? How does Unduit make money?', a: 'Yes. Unduit offers a free starter tier with no time limit, covering core features within defined usage limits. If usage exceeds these limits, an upgrade is required. Unduit generates revenue through optional lifecycle services such as asset recovery, procurement, repairs, and lifecycle management.' },
  { q: 'What happens after the free tier?', a: 'You can continue using the free tier as long as your usage remains within its limits. If those limits are exceeded, you will need to upgrade to continue. Optional lifecycle services are available on a pay as you go basis, with no forced upgrades.' },
  { q: 'What size companies is this for?', a: 'Growing teams with 50 to 500 employees who\'ve outgrown spreadsheets but aren\'t ready for a full enterprise IT overhaul. If you manage devices manually and have remote employees - this is built for you.' },
  { q: 'How is this different from SnipeIT or open-source tools?', a: 'Open-source tools need hosting, setup, and ongoing maintenance - and you\'re on your own for support. Unduit is fully managed SaaS with built-in lifecycle services, global device recovery, buyback, and enterprise-grade security. Zero overhead, zero self-hosting, real humans behind it.' },
  { q: 'Is my data secure?', a: 'Yes. SOC 2 Type II certified, R2 and ISO 14001 certified, NIST 800-88 data sanitization - the same compliance standards used by our Fortune 500 clients. This isn\'t a watered-down free tier. It\'s the full platform.' },
];

const AccordionItem = ({ 
    question, 
    answer, 
    isOpen, 
    onClick 
}: { 
    question: string; 
    answer: string; 
    isOpen: boolean; 
    onClick: () => void;
}) => {
    return (
        <div 
            className="mb-4 transition-all duration-300 overflow-hidden"
            style={{
                borderRadius: '26px',
                border: '2.6px solid #FFF',
                background: '#FAF9F8'
            }}
        >
            <button
                onClick={onClick}
                className="w-full p-6 md:p-8 flex items-center justify-between text-left group"
                aria-expanded={isOpen}
            >
                <div className="flex flex-col">
                    <span 
                        className={`text-[18px] md:text-[20px] transition-colors duration-300 font-semibold text-[#1A1A1A]`}
                        style={{ 
                            fontFamily: sfPro.style.fontFamily,
                            lineHeight: 1.4
                        }}
                    >
                        {question}
                    </span>
                    <AnimatePresence initial={false}>
                        {isOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease: EASE }}
                                className="overflow-hidden"
                            >
                                <div 
                                    className="pt-4 text-[16px] text-[#4B5563]"
                                    style={{ 
                                        fontFamily: sfProRegular.style.fontFamily,
                                        lineHeight: 1.6
                                    }}
                                >
                                    {answer}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                <div className="flex-shrink-0 ml-4">
                    <svg 
                        width="14" 
                        height="14" 
                        viewBox="0 0 14 14" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                    >
                        <path d="M1 4L7 10L13 4" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
            </button>
        </div>
    );
};

export default function FreeFaqs() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="bg-white pt-12 pb-12 lg:pt-16 lg:pb-16 px-6 lg:px-16 overflow-hidden">
            <div className="max-w-[900px] mx-auto">
                <div className="flex flex-col items-center text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-semibold text-sm uppercase tracking-wide mb-4"
                        style={{ fontFamily: sfPro.style.fontFamily }}
                    >
                        FAQ
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: EASE }}
                        className="text-[36px] md:text-[46px] tracking-tight mb-4"
                        style={{ 
                            fontFamily: sfProBold.style.fontFamily, 
                            fontStyle: 'normal', 
                            color: '#1A1A1A', 
                            lineHeight: 1.1 
                        }}
                    >
                        Before you ask
                    </motion.h2>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
                    className="w-full flex flex-col items-center"
                >
                    <div className="w-full items-start">
                        {faqsData.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                question={faq.q}
                                answer={faq.a}
                                isOpen={openIndex === index}
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            />
                        ))}
                    </div>
                </motion.div>
                
                <div className="mt-20 text-center">
                    <p className="text-gray-400 mb-6 font-medium">Have more questions?</p>
                    <a href="mailto:support@unduit.com" className="inline-flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-bold hover:underline">
                        Contact our IT support team →
                    </a>
                </div>
            </div>
        </section>
    );
}
