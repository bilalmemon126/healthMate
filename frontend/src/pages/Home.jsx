import React from 'react'
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import SalutionSection from '../components/SalutionSection';
import HowItWorksSection from '../components/HowItWorksSection';
import SecuritySection from '../components/SecuritySection';
import CtaSection from '../components/CtaSection';

function Home() {
    return (
        <>
        <div className="font-poppins text-gray-800">
            <Hero />
            <ProblemSection />
            <SalutionSection />
            <HowItWorksSection />
            <SecuritySection />
            <CtaSection />
        </div>
        </>
    )
}

export default Home