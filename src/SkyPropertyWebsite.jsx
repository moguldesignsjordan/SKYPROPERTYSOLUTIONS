import useSeo from './hooks/useSeo';
import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Gallery from './components/Gallery';
import BeforeAfter from './components/BeforeAfter';
import Cabinets from './components/Cabinets';
import Process from './components/Process';
import Services from './components/Services';
import About from './components/About';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';
import StickyCallBar from './components/StickyCallBar';

export default function SkyPropertyWebsite() {
  useSeo();

  return (
    <div className="min-w-0 overflow-x-hidden bg-bg font-sans antialiased">
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Gallery />
        <BeforeAfter />
        <Cabinets />
        <Process />
        <Services />
        <About />
        <QuoteForm />
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
}
