import Header from '../components/Header';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import Solution from '../components/Solution';
import Features from '../components/Features';
import TechStack from '../components/TechStack';
import Roadmap from '../components/Roadmap';
import Tokenomics from '../components/Tokenomics';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div aria-hidden className="floating-orb floating-orb-cyan" />
      <div aria-hidden className="floating-orb floating-orb-amber" />
      <div aria-hidden className="grid-haze" />
      <Header />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <TechStack />
      <Roadmap />
      <Tokenomics />
      <CTA />
      <Footer />
    </main>
  );
}
