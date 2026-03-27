'use client';

import React from 'react';
import { motion } from 'framer-motion';
import localFont from 'next/font/local';

const sfPro = localFont({ src: '../../public/fonts/SF-Pro-Display-Semibold.otf' });
const sfProBold = localFont({ src: '../../public/fonts/SF-Pro-Display-Bold.otf' });
const sfProMedium = localFont({ src: '../../public/fonts/SF-Pro-Display-Medium.otf' });

const compRows = [
  { cap: 'Asset Tracking', current: 'Spreadsheets, SnipeIT', unduit: 'Real-time dashboard', currentType: 'weak', unduitType: 'check' },
  { cap: 'Help Desk / Ticketing', current: 'Email, Slack, phone calls', unduit: 'Full service desk', currentType: 'weak', unduitType: 'check' },
  { cap: 'Device Recovery', current: 'DIY box packing & shipping', unduit: 'Managed globally', currentType: 'weak', unduitType: 'check' },
  { cap: 'Value Recovery / Buyback', current: 'ITAD lowball offers', unduit: 'Fair market pricing', currentType: 'weak', unduitType: 'check' },
  { cap: 'Procurement + MDM', current: '✕', unduit: 'Pre-configured', currentType: 'cross', unduitType: 'check' },
  { cap: 'Dedicated Support', current: '✕', unduit: 'Real humans', currentType: 'cross', unduitType: 'check' },
  { cap: 'Compliance & Audit Trail', current: '✕', unduit: 'SOC 2, R2, ISO', currentType: 'cross', unduitType: 'check' },
];

const FreeComparison = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-semibold text-sm uppercase tracking-wide mb-4"
            style={{ fontFamily: sfPro.style.fontFamily }}
          >
            The real comparison
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-[#1A1A1A]"
            style={{ fontFamily: sfProBold.style.fontFamily }}
          >
            Unduit Free vs <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00]">what you have now</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg"
          >
            Against what most growing IT teams are actually using today.
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto overflow-hidden rounded-[24px] border border-gray-100 shadow-sm">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-6 px-4 text-left font-bold text-[#1A1A1A] text-sm uppercase tracking-wider w-[35%]" style={{ fontFamily: sfProBold.style.fontFamily }}>Capability</th>
                <th className="py-6 px-4 text-left font-bold text-gray-400 text-sm uppercase tracking-wider" style={{ fontFamily: sfProBold.style.fontFamily }}>What you have now</th>
                <th className="py-6 px-6 text-left font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] text-sm uppercase tracking-wider bg-orange-50/50" style={{ fontFamily: sfProBold.style.fontFamily }}>Unduit Free</th>
              </tr>
            </thead>
            <tbody>
              {compRows.map((row, idx) => (
                <tr key={idx} className="border-b border-gray-100 group hover:bg-gray-50/50 transition-colors">
                  <td className="py-6 px-4 font-bold text-[#1A1A1A] text-[15px]" style={{ fontFamily: sfProMedium.style.fontFamily }}>{row.cap}</td>
                  <td className="py-6 px-4">
                    <span className={`text-[15px] ${row.currentType === 'cross' ? 'text-red-500 font-bold' : 'text-gray-400 font-medium'}`}>
                      {row.current}
                    </span>
                  </td>
                  <td className="py-6 px-6 bg-orange-50/50">
                    <div className="flex items-center gap-3">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB743] to-[#FF5F00] font-bold">✓</span>
                      <span className="text-[15px] font-bold text-[#333333]">{row.unduit}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 text-center">
            <div className="inline-block p-6 rounded-3xl bg-gray-50 border border-gray-100 max-w-3xl">
                <p className="text-sm text-gray-500 leading-relaxed">
                    <strong className="text-[#1A1A1A]">Self-hosted tools like SnipeIT?</strong> Require hosting, maintenance, and you&apos;re on your own for support. Unduit is fully managed SaaS with built-in lifecycle services.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FreeComparison;
