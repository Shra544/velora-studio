
import { useState } from 'react'
import './App.css'
import BeautySalon from './templates/BeautySalon'

function App() {
  const [showSalon, setShowSalon] = useState(false)

  // VELORA Studio WhatsApp number
  const whatsappNumber = '918904002016'

  // Open WhatsApp with a pre-filled enquiry message
  const openWhatsApp = (message) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  // Pricing enquiry messages
  const buyTemplate = (plan) => {
    const message = `Hello VELORA Studio!

I am interested in your MAISON BEAUTÉ website.

Selected Plan: ${plan}

Please share the next steps.

Thank you!`

    openWhatsApp(message)
  }

  // Back to VELORA homepage
  if (showSalon) {
    return (
      <>
        <button
          className="preview-back"
          onClick={() => setShowSalon(false)}
        >
          ← Back to VELORA Studio
        </button>
        <BeautySalon />
      </>
    )
  }

  return (
    <div className="website">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          V<span>.</span> VELORA
          <small>STUDIO</small>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#templates">Templates</a>
          <a href="#about">About</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            ✦ INDEPENDENT DIGITAL DESIGN STUDIO
          </p>

          <h1>
            Where design
            <br />
            meets <span>distinction.</span>
          </h1>

          <p className="hero-description">
            We create refined digital experiences
            and timeless websites for brands
            that deserve to stand apart.
          </p>

          <div className="hero-buttons">
            <a href="#templates" className="primary-btn">
              Explore Our Work ↗
            </a>
            <a href="#about" className="secondary-btn">
              Discover VELORA
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-circle"></div>

          <div className="art-card">
            <span>V.</span>
            <p>DESIGNED WITH INTENTION</p>
            <h2>Digital<br />Elegance.</h2>
            <div className="art-line"></div>
            <small>VELORA STUDIO · EST. 2026</small>
          </div>

          <div className="art-caption">
            <span>01 / 03</span>
            <span>THE ART OF DIGITAL DESIGN</span>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <div className="brand-strip">
        <span>✦ CREATIVE DESIGN</span>
        <span>✦ DIGITAL EXPERIENCES</span>
        <span>✦ TIMELESS WEBSITES</span>
        <span>✦ THOUGHTFUL DETAILS</span>
      </div>

      {/* SERVICES */}
      <section className="services section" id="services">
        <p className="eyebrow">WHAT WE DO</p>

        <h2>
          Thoughtfully designed.<br />
          <span>Beautifully developed.</span>
        </h2>

        <div className="service-grid">
          <div className="service-card">
            <span>01</span>
            <h3>Website Design</h3>
            <p>Elegant digital experiences for growing brands.</p>
            <b>↗</b>
          </div>

          <div className="service-card">
            <span>02</span>
            <h3>Website Templates</h3>
            <p>Premium ready-to-use website designs.</p>
            <b>↗</b>
          </div>

          <div className="service-card">
            <span>03</span>
            <h3>Custom Development</h3>
            <p>Personalised websites built around your vision.</p>
            <b>↗</b>
          </div>
        </div>
      </section>

      {/* TEMPLATES */}
      <section className="templates section" id="templates">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>Designed to <span>inspire.</span></h2>
          </div>

          <p>
            Explore our curated collection<br />
            of digital website templates.
          </p>
        </div>

        <div className="template-grid">

          {/* BEAUTY TEMPLATE */}
          <div className="template-card">
            <div className="template-preview salon">
              <span>BEAUTY / 001</span>
              <h3>Maison<br />de Beauté</h3>
              <small>THE ART OF BEAUTY</small>
            </div>

            <div className="template-info">
              <div>
                <h3>Beauty Studio</h3>
                <p>Elegant salon website</p>
              </div>
              <span>01 ↗</span>
            </div>

            <button
              className="primary-btn template-action"
              onClick={() => setShowSalon(true)}
            >
              Live Preview ↗
            </button>
          </div>

          {/* FASHION TEMPLATE */}
          <div className="template-card">
            <div className="template-preview fashion">
              <span>FASHION / 002</span>
              <h3>Less, but<br />better.</h3>
              <small>THE NEW EDIT</small>
            </div>

            <div className="template-info">
              <div>
                <h3>Fashion Boutique</h3>
                <p>Minimal fashion website</p>
              </div>
              <span>02 ↗</span>
            </div>

            <button
              className="primary-btn template-action"
              onClick={() => alert('Fashion template coming soon!')}
            >
              Coming Soon
            </button>
          </div>

        </div>
      </section>

      {/* FEATURED PRODUCT */}
      <section className="product-section section" id="maison">
        <div className="product-heading">
          <p className="eyebrow">FEATURED TEMPLATE / 001</p>
          <h2>Meet <span>Maison Beauté.</span></h2>
          <p>
            A refined website design created for beauty salons,
            makeup artists and modern beauty studios.
          </p>
        </div>

        <div className="product-layout">
          <div className="product-showcase">
            <div className="product-showcase-inner">
              <span>MAISON</span>
              <h3>Beauté</h3>
              <div></div>
              <small>BEAUTY • ELEGANCE • YOU</small>
            </div>
            <p>THE MAISON BEAUTÉ WEBSITE TEMPLATE</p>
          </div>

          <div className="product-details">
            <p className="eyebrow">A WEBSITE THAT FEELS LIKE YOUR BRAND</p>
            <h3>Make your beauty business stand out.</h3>

            <p className="product-description">
              Give your salon a beautiful online presence with
              a stylish, responsive website that helps customers
              explore your services and contact you for bookings.
            </p>

            <ul className="feature-list">
              <li>✓ Elegant homepage and navigation</li>
              <li>✓ Services and pricing section</li>
              <li>✓ Image gallery</li>
              <li>✓ About and testimonials sections</li>
              <li>✓ WhatsApp enquiry form</li>
              <li>✓ Mobile-friendly design</li>
            </ul>

            <button
              className="primary-btn"
              onClick={() => setShowSalon(true)}
            >
              Explore Live Website ↗
            </button>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing-section section" id="pricing">
        <div className="pricing-heading">
          <p className="eyebrow">SIMPLE & TRANSPARENT</p>
          <h2>Choose your <span>experience.</span></h2>
          <p>Start with a template or let us build your website.</p>
        </div>

        <div className="pricing-grid">

          {/* STARTER */}
          <div className="price-card">
            <p className="price-label">01 / TEMPLATE</p>
            <h3>Starter</h3>
            <div className="price">₹499</div>
            <p className="price-caption">One-time price</p>

            <div className="price-divider"></div>

            <ul>
              <li>✓ Ready-made salon website design</li>
              <li>✓ Website source code</li>
              <li>✓ Responsive layout</li>
              <li>✓ Basic setup instructions</li>
            </ul>

            <button
              className="price-btn"
              onClick={() => buyTemplate('Starter Template - ₹499')}
            >
              Enquire to Buy ↗
            </button>
          </div>

          {/* ESSENTIAL */}
          <div className="price-card featured-price">
            <span className="popular-label">POPULAR CHOICE</span>
            <p className="price-label">02 / TEMPLATE + SETUP</p>
            <h3>Essential</h3>
            <div className="price">₹999</div>
            <p className="price-caption">One-time price</p>

            <div className="price-divider"></div>

            <ul>
              <li>✓ Everything in Starter</li>
              <li>✓ Your business name and details</li>
              <li>✓ Contact and WhatsApp setup</li>
              <li>✓ Basic colour and content changes</li>
            </ul>

            <button
              className="price-btn"
              onClick={() => buyTemplate('Template + Setup - ₹999')}
            >
              Enquire to Buy ↗
            </button>
          </div>

          {/* SIGNATURE */}
          <div className="price-card">
            <p className="price-label">03 / CUSTOM WEBSITE</p>
            <h3>Signature</h3>
            <div className="price">₹2,999<span>+</span></div>
            <p className="price-caption">Starting price</p>

            <div className="price-divider"></div>

            <ul>
              <li>✓ Custom website design</li>
              <li>✓ Personalised sections</li>
              <li>✓ Brand-focused styling</li>
              <li>✓ Discuss your requirements</li>
            </ul>

            <button
              className="price-btn"
              onClick={() => buyTemplate('Custom Website - Starting ₹2,999')}
            >
              Discuss Your Project ↗
            </button>
          </div>

        </div>

        <p className="pricing-note">
          Introductory prices. Final scope, delivery and any additional
          costs will be confirmed before purchase.
        </p>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <p className="eyebrow">A LITTLE ABOUT US</p>

        <h2>
          Good design is not just seen.<br />
          <span>It's experienced.</span>
        </h2>

        <p>
          At VELORA Studio, we believe every brand
          deserves a beautiful digital presence.
          We combine creativity, simplicity and
          thoughtful development to bring ideas
          to life.
        </p>
      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

        <h2>
          Let's create something<br />
          <span>remarkable.</span>
        </h2>

        <button
          className="primary-btn"
          onClick={() =>
            openWhatsApp(
              'Hello VELORA Studio! I would like to discuss a website project. Please share more details.'
            )
          }
        >
          Start a Conversation ↗
        </button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          V<span>.</span> VELORA
        </a>

        <p>Where design meets distinction.</p>

        <small>© 2026 VELORA Studio. All rights reserved.</small>
      </footer>

    </div>
  )
}

export default App
