import HeroSection from "@/components/hero-section/hero-section";
import AboutSection from "@/components/about-section/about-section";
import WorkSection from "../components/work-section/work-section";
import ReviewSection from "@/components/review-section/review-section";
import FaqSection from "@/components/faq-section/faq-section";
import SkillsSection from "@/components/skills-section/skills-section";
import ServicesSection from "@/components/services-section/services-section";
import WorkProcess from "@/components/work-process/work-process";
import Section from "@/components/section-component/section";
import PricingSection from "@/components/pricing-section/pricing-section";
import BlogSection from "@/components/blog-section/blog-section";
import ContactSection from "@/components/contact-section/contact-section";

const LandingPage = () => {
    return (
        <>
            <Section id="hero-sec">
                <HeroSection />
            </Section>
            <Section id="about-sec">
                <AboutSection />
            </Section>
            <Section id="services-sec">
                <ServicesSection />
            </Section>
            <Section id="work-sec">
                <WorkSection />
            </Section>
            <Section id="review-sec">
                <ReviewSection />
            </Section>
            <Section id="faq-sec">
                <FaqSection />
            </Section>
            <Section id="work-process-sec">
                <WorkProcess />
            </Section>
            <Section id="pricing-sec" className="hidden md:block">
                <PricingSection/>
            </Section>
            <Section id="skills-sec">
                <SkillsSection/>
            </Section>
            <Section id="blog-sec" className="hidden md:block">
                <BlogSection/>
            </Section>
            <Section id="contact-sec" className="hidden md:block">
                <ContactSection/>
            </Section>
        </>
    );
}

export default LandingPage;
