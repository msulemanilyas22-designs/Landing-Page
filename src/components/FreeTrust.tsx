'use client';

import React from 'react';
import Image from 'next/image';
import localFont from 'next/font/local';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });

const logos = [
  { src: '/UBEREATS.png', alt: 'Uber Eats' },
  { src: '/SAP.png', alt: 'SAP' },
  { src: '/MONTAGE.png', alt: 'Montage' },
  { src: '/FERGUSON.png', alt: 'Ferguson' },
  { src: '/HNTB.png', alt: 'HNTB' },
  { src: '/ALTRYX.png', alt: 'Alteryx' },
  { src: '/MCLANE.png', alt: 'McLane' },
];

const FreeTrust = () => {
  return (
    <section className="py-12 border-y border-gray-100 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <p 
          className="text-center text-[13px] uppercase tracking-widest text-gray-400 mb-10 font-semibold"
          style={{ fontFamily: sfPro.style.fontFamily }}
        >
          Trusted by Fortune 500 teams globally
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, idx) => (
            <div key={idx} className="relative h-6 m-2 flex items-center">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={30}
                className="object-contain w-auto h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FreeTrust;
