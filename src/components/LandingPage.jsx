import React from 'react';
import './LandingPage.css';
import Navbar from './Navbar';
import Hero from './Hero';
import InfoCards from './InfoCards';
import LogoTicker from './LogoTicker';
import RiskSection from './RiskSection';
import SituationSection from './SituationSection';
import KnowRisksSection from './KnowRisksSection';
import PreparationSection from './PreparationSection';
import InteractiveMapSection from './InteractiveMapSection';
import NewsSection from './NewsSection';
import EventsSection from './EventsSection';
import Footer from './Footer';

const LandingPage = () => {
    return (
        <div className="landing-page">
            <Navbar />
            <Hero />
            <InfoCards />
            <LogoTicker />
            <RiskSection />
            <SituationSection />
            <KnowRisksSection />
            <PreparationSection />
            <InteractiveMapSection />
            <NewsSection />
            <EventsSection />
            <Footer />
        </div>
    );
};

export default LandingPage;
