import React from 'react';
import { NavigationSection } from '../components/NavigationSection';
import { BottomUpHero } from '../components/BottomUpHero';
import { TractionSection } from '../components/TractionSection';
import { WhyKodeKorea } from '../components/WhyKodeKorea';
import { ActivitiesSection } from '../components/ActivitiesSection';
import { DifferenceSection } from '../components/DifferenceSection';
import { MethodologySection } from '../components/MethodologySection';
import { ReviewsSection } from '../components/ReviewsSection';
import { Footer } from '../components/Footer';
import { ChatWidget } from '../components/ChatWidget';
import { BackgroundEffect } from '../components/BackgroundEffect';

import { ScrollToTopButton } from '../components/ScrollToTopButton';

export function LandingPage() {
    return (
        <div className="min-h-screen bg-background w-full">
            <NavigationSection />

            {/* Wrapper to share background between Hero and Stats */}
            <div className="hero-stats-wrapper relative">
                <BackgroundEffect />
                <BottomUpHero />
                <TractionSection />
            </div>

            <section id="about">
                <WhyKodeKorea />
            </section>

            <section id="curriculum">
                <ActivitiesSection />
            </section>

            <section id="difference">
                <DifferenceSection />
            </section>

            <section id="methodology">
                <MethodologySection />
            </section>

            <section id="reviews">
                <ReviewsSection />
            </section>

            <section id="contact">
                <Footer />
            </section>

            <ChatWidget />
            <ScrollToTopButton />
        </div>
    );
}
