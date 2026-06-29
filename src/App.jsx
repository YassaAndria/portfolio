import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import InstagramFeed from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white transition-colors duration-300 font-sans antialiased overflow-x-hidden selection:bg-amber-500 selection:text-white">
          {/* Sticky Premium Navigation */}
          <Navbar />

          {/* Dynamic Marketing Landing Sections */}
          <main>
            {/* 1. Hero Section */}
            <Hero />

            {/* 2. About Doctor Section */}
            <About />

            {/* 3. Services Section */}
            <Services />

            {/* 4. Before & After Gallery */}
            <Gallery />

            {/* 5. Why Choose Dr. Peter */}
            <WhyChoose />

            {/* 6. Testimonials Section */}
            <Testimonials />

            {/* 7. Instagram Integration */}
            <InstagramFeed />

            {/* 8. Call To Action & Contact Details */}
            <Contact />
          </main>

          {/* 9. Professional Footer */}
          <Footer />

          {/* Smart Portfolio Chatbot */}
          <Chatbot />
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
