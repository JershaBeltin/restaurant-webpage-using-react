import React, { useState, useEffect } from 'react';
import './App.css';

// Navbar Component
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar navbar-fixed-top custom-navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Left: Order Button */}
        <div className="navbar-left">
          <button className="order-now-btn">ORDER NOW</button>
        </div>

        {/* Center: Brand */}
        <div className="navbar-center">
          <a 
            className="navbar-brand-centered" 
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
          >
            <div className="brand-name">GUSTO & GRIND</div>
            <div className="brand-subtitle">PASTA · BURGERS · FINE FUSION</div>
          </a>
        </div>

        {/* Right: Hamburger Menu */}
        <div className="navbar-right">
          <button 
            className="hamburger-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${mobileMenuOpen ? 'active' : ''}`}>
        <button 
          className="close-menu"
          onClick={() => setMobileMenuOpen(false)}
        >
          ✕
        </button>
        <ul className="mobile-menu-list">
          <li>
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
              Home
            </a>
          </li>
          <li>
            <a href="#menu" onClick={(e) => { e.preventDefault(); scrollToSection('menu'); }}>
              Menu
            </a>
          </li>
          <li>
            <a href="#story" onClick={(e) => { e.preventDefault(); scrollToSection('story'); }}>
              Story
            </a>
          </li>
          <li>
            <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}>
              Gallery
            </a>
          </li>
          <li>
            <a href="#reviews" onClick={(e) => { e.preventDefault(); scrollToSection('reviews'); }}>
              Reviews
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>
      <img 
        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1920&q=80" 
        alt="Gourmet burger and wine"
        className="hero-image"
      />
      <div className="hero-content">
        <h1 className="hero-title">
          The Art of the Smash.
          <br />
          The Soul of Italy.
        </h1>
        <button className="cta-button">ORDER ONLINE</button>
      </div>
    </section>
  );
};

// Featured Menu Component
const FeaturedMenu = () => {
  return (
    <section id="menu" className="featured-menu-section">
      <div className="container">
        <h2 className="section-title">Our Signature Offerings</h2>
        <div className="row menu-grid">
          <div className="col-md-6 menu-column">
            <div className="menu-card hand-rolled">
              <div className="menu-card-header">
                <h3 className="menu-card-title">The Hand-Rolled</h3>
                <div className="title-underline"></div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80" 
                alt="Fresh pasta"
                className="menu-image"
              />
              <div className="menu-card-content">
                <p className="menu-description">
                  Artisanal pasta crafted daily with imported Italian flour. 
                  From delicate agnolotti to robust pappardelle, each strand 
                  tells the story of generations-old technique meeting modern creativity.
                </p>
                <ul className="menu-highlights">
                  <li>Truffle Carbonara Fettuccine</li>
                  <li>Lobster Ravioli al Limone</li>
                  <li>Wild Mushroom Pappardelle</li>
                  <li>Squid Ink Linguine Nero</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6 menu-column">
            <div className="menu-card hand-smashed">
              <div className="menu-card-header">
                <h3 className="menu-card-title">The Hand-Smashed</h3>
                <div className="title-underline"></div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80" 
                alt="Gourmet smash burger"
                className="menu-image"
              />
              <div className="menu-card-content">
                <p className="menu-description">
                  Premium beef, smashed to perfection on a scorching griddle. 
                  Crispy edges, juicy center, elevated with unexpected combinations 
                  that honor both American tradition and Italian innovation.
                </p>
                <ul className="menu-highlights">
                  <li>The Calabrian Smash</li>
                  <li>Porcini & Gorgonzola Double</li>
                  <li>Prosciutto Crisp Deluxe</li>
                  <li>Burrata Melt Supreme</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Us Component
const AboutUs = () => {
  return (
    <section id="story" className="about-section">
      <div className="container">
        <div className="row">
          <div className="col-md-10 col-md-offset-1">
            <h2 className="section-title">Our Story</h2>
            <div className="story-content">
              <p className="story-text">
                Born from an unconventional friendship between Chef Marco Bellini, 
                a third-generation pasta maker from Bologna, and pitmaster Jake Reynolds, 
                who perfected the smash burger in Brooklyn diners, Gusto & Grind represents 
                the beautiful collision of two culinary worlds.
              </p>
              <p className="story-text">
                We believe that fine dining shouldn't require pretense, and comfort food 
                deserves artisanal attention. Every dish that leaves our kitchen—whether 
                hand-rolled pasta kissed with truffle oil or a perfectly smashed burger 
                with imported Parmigiano—embodies our philosophy: technique, quality, 
                and soul matter more than category.
              </p>
              <p className="story-text highlight-text">
                "In Italy, we say 'La cucina piccola fa la casa grande'—the kitchen makes 
                the home great. Here, we've expanded that kitchen to include the best of 
                both our traditions."
              </p>
              <p className="story-attribution">— Chef Marco Bellini & Jake Reynolds, Co-Founders</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Gallery Component
const Gallery = () => {
  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      alt: 'Restaurant Interior',
      caption: 'Rustic Elegance'
    },
    {
      src: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
      alt: 'Open Kitchen',
      caption: 'Where Magic Happens'
    },
    {
      src: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
      alt: 'Signature Pasta',
      caption: 'Hand-Rolled Perfection'
    },
    {
      src: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
      alt: 'Signature Burger',
      caption: 'The Perfect Smash'
    }
  ];

  return (
    <section id="gallery" className="gallery-section">
      <div className="container-fluid">
        <h2 className="section-title">Gallery</h2>
        <div className="row gallery-grid">
          {galleryImages.map((image, index) => (
            <div key={index} className="col-md-3 col-sm-6 gallery-item-wrapper">
              <div className="gallery-item">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="gallery-image"
                />
                <div className="gallery-overlay">
                  <p className="gallery-caption">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Reviews Component
const Reviews = () => {
  const reviews = [
    {
      name: "Sarah Chen",
      rating: 5,
      text: "I never thought I'd say this about a burger joint, but the attention to detail rivals the best Italian restaurants I've visited. The Calabrian Smash is pure genius.",
      location: "New York, NY"
    },
    {
      name: "Michael Torres",
      rating: 5,
      text: "The truffle carbonara is worth the trip alone, but don't sleep on the burgers. This place gets it—quality ingredients and skilled hands make all the difference.",
      location: "Brooklyn, NY"
    },
    {
      name: "Emma Russo",
      rating: 5,
      text: "As an Italian-American who grew up on Sunday gravy and backyard BBQs, this is my dream restaurant. They honor both traditions beautifully. Instant favorite.",
      location: "Jersey City, NJ"
    }
  ];

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <h2 className="section-title">What Our Guests Say</h2>
        <div className="row">
          {reviews.map((review, index) => (
            <div key={index} className="col-md-4">
              <div className="review-card">
                <div className="stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
                <p className="review-text">"{review.text}"</p>
                <p className="review-author">— {review.name}</p>
                <p className="review-location">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h4 className="footer-title">Gusto & Grind</h4>
            <p className="footer-text">Where Italian soul meets American smash.</p>
          </div>
          <div className="col-md-4">
            <h4 className="footer-title">Location</h4>
            <p className="footer-text">
              247 Culinary Avenue<br />
              Brooklyn, NY 11201<br />
              (555) 867-5309
            </p>
          </div>
          <div className="col-md-4">
            <h4 className="footer-title">Hours</h4>
            <p className="footer-text">
              Tuesday - Thursday: 5 PM - 10 PM<br />
              Friday - Saturday: 5 PM - 11 PM<br />
              Sunday: 4 PM - 9 PM<br />
              Closed Monday
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Gusto & Grind. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <FeaturedMenu />
      <AboutUs />
      <Gallery />
      <Reviews />
      <Footer />
    </div>
  );
}

export default App;