import BootScreen from "@/components/boot-screen";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import TimelineSection from "@/components/timeline-section";
import PrizeSection from "@/components/prize-section";
import JudgesSection from "@/components/judges-section";
import SponsorsSection from "@/components/sponsors-section";
import FaqSection from "@/components/faq-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import TeamSection from "@/components/team-section";

export default function Home() {
    return (
        <main className="min-h-screen text-foreground">
            <BootScreen />
            <Navbar />
            <HeroSection />
            <AboutSection />
            <TimelineSection />
            <PrizeSection />
            <JudgesSection />
            <SponsorsSection />
            <FaqSection />
            <TeamSection />
            <ContactSection />
            <Footer />
        </main>
    );
}