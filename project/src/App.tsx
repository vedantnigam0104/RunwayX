import Nav from '@/components/Nav';
import Hero from '@/components/hero/Hero';
import Marquee from '@/components/Marquee';
import Platform from '@/components/Platform';
import Network from '@/components/Network';
import FeaturedArtists from '@/components/FeaturedArtists';
import Stats from '@/components/Stats';
import Testimonial from '@/components/Testimonial';
import Journal from '@/components/Journal';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50 text-ink-900 selection:bg-accent selection:text-cream-50">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Platform />
        <Network />
        <FeaturedArtists />
        <Stats />
        <Testimonial />
        <Journal />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
