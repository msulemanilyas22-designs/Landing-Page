import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import FreeHero from '@/components/FreeHero';
import FreePainTabs from '@/components/FreePainTabs';
import FreeOfferCards from '@/components/FreeOfferCards';
import FreePricing from '@/components/FreePricing';
import FreeComparison from '@/components/FreeComparison';
import FreeHowItWorks from '@/components/FreeHowItWorks';
import FreeUrgency from '@/components/FreeUrgency';
import FreeFaqs from '@/components/FreeFaqs';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Unduit Free - Enterprise IT Management for Growing Teams',
    description: 'The same platform Fortune 500 IT teams use. Now free for growing companies.',
};

export default function FreeAccessPage() {
    return (
        <main className="min-h-screen bg-white overflow-x-hidden">
            <Navbar />
            <FreeHero />
            <FreePainTabs />
            <FreePricing />
            <FreeOfferCards />
            <FreeComparison />
            <FreeHowItWorks />
            <FreeUrgency />
            <FreeFaqs />
            <Footer />
        </main>
    );
}
