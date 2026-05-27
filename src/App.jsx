import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AdmissionsBanner from './components/AdmissionsBanner';
import Offerings from './components/Offerings';
import Faculty from './components/Faculty';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import AdmissionForm from './components/AdmissionForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

/**
 * BOLT Coaching Classes — single-page landing.
 * Sections render top-to-bottom in the order from the design brief.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AdmissionsBanner />
        <Offerings />
        <Faculty />
        <WhyUs />
        <Testimonials />
        <AdmissionForm />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
