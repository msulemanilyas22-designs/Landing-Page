'use client';

import { motion } from 'framer-motion';
import localFont from 'next/font/local';
import Link from 'next/link';
import Image from 'next/image';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProRegular = localFont({ src: '../../public/fonts/SF-Pro-Display-Regular.otf' });
const sfProMedium = localFont({ src: '../../public/fonts/SF-Pro-Display-Medium.otf' });

export default function Footer() {
    return (
        <footer className="bg-[#FAF9F8] border-t border-gray-100 pt-16 pb-12 px-6" style={{ fontFamily: sfProRegular.style.fontFamily }}>
            <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
                {/* Top Row: Logo, Disclaimer, Button */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16">
                    {/* Logo */}
                    <Link href="/" className="shrink-0">
                        <Image src="/unduit.svg" alt="Unduit Logo" width={112} height={28} />
                    </Link>

                    {/* Disclaimer */}
                    <p className="text-[#666666] text-[13px] text-center lg:text-center max-w-2xl leading-relaxed font-medium opacity-80">
                        *Free tier is available within defined usage limits. If usage exceeds these limits, an upgrade is required. Optional lifecycle services are billed separately.
                    </p>

                    {/* Button */}
                    <Link
                        href="#signup"
                        className="hero-get-started-btn inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95 shrink-0"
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
                        Get Free Access
                        <span className="btn-arrow" style={{ fontSize: '18px', lineHeight: 1.1 }}>↗</span>
                    </Link>
                </div>

                {/* Separator Line */}
                <div className="w-full h-px bg-gray-100 mb-8" />

                {/* Bottom Row: Copyright */}
                <div className="text-center">
                    <p className="text-[#666666] text-[12px] font-medium opacity-70 uppercase tracking-wider">
                        Copyright © 2023 Unduit LLC. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

