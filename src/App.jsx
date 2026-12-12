import Admin from './Admin'
import { supabase } from './supabase'
import { useState } from 'react'
import './App.css'
import BeautySalon from './templates/BeautySalon'

function App() {
    if (window.location.pathname === '/admin') {
    return <Admin />
  }
  const [showSalon, setShowSalon] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [whatsappLink, setWhatsappLink] = useState('')

  const [form, setForm] = useState({
    name: '',
    phone: '',
    business: '',
    businessType: '',
    websiteType: '',
    budget: '',
    features: [],
    message: ''
  })

  const whatsappNumber = '918904002016'

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const buyTemplate = (plan) => {
    const message = `Hello VELORA Studio!

I am interested in your MAISON BEAUTÉ website.

Selected Plan: ${plan}

Please share the next steps.

Thank you!`

    openWhatsApp(message)
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target

    setForm((previous) => ({
      ...previous,
      [name]: value
    }))

    setSubmissionMessage('')
    setWhatsappLink('')
  }

  const handleFeatureChange = (feature) => {
    setForm((previous) => ({
      ...previous,
      features: previous.features.includes(feature)
        ? previous.features.filter((item) => item !== feature)
        : [...previous.features, feature]
    }))

    setSubmissionMessage('')
    setWhatsappLink('')
  }

  const submitEnquiry = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    setIsSubmitting(true)
    setSubmissionMessage('')
    setWhatsappLink('')

    const enquiry = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      business: form.business.trim(),
      business_type: form.businessType,
      website_type: form.websiteType,
      budget: form.budget,
      features: form.features.join(', '),
      message: form.message.trim()
    }

    try {
      const { error } = await supabase
        .from('client_enquiries')
        .insert([enquiry])

      if (error) {
        console.error('Supabase enquiry save failed:', error)
        setSubmissionMessage(
          'We could not save your enquiry. Please try again or contact us on WhatsApp.'
        )
        return
      }

      const whatsappMessage = `Hello VELORA Studio! I would like to enquire about a website project.

CLIENT DETAILS
Name: ${enquiry.name}
WhatsApp Number: ${enquiry.phone}
Business Name: ${enquiry.business}
Business Type: ${enquiry.business_type}

PROJECT DETAILS
Website Type: ${enquiry.website_type}
Budget: ${enquiry.budget}
Required Features: ${enquiry.features || 'Not specified'}

Additional Message:
${enquiry.message || 'No additional message'}

Please contact me with the next steps.

Thank you!`

      const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

      setWhatsappLink(link)

      setSubmissionMessage(
        'Your enquiry has been saved successfully! Continue to WhatsApp to send the details to VELORA Studio.'
      )

      setForm({
        name: '',
        phone: '',
        business: '',
        businessType: '',
        websiteType: '',
        budget: '',
        features: [],
        message: ''
      })
    } catch (error) {
      console.error('Unexpected enquiry submission error:', error)

      setSubmissionMessage(
        'Something went wrong while saving your enquiry. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '15px',
    border: '1px solid #ded5c9',
    background: '#fffdf9',
    color: '#211e1a',
    fontFamily: 'inherit',
    fontSize: '14px',
    outline: 'none',
    borderRadius: '2px',
    boxSizing: 'border-box'
  }

  const labelStyle = {
    display: 'block',
    marginBottom: '9px',
    fontSize: '12px',
    letterSpacing: '1px',
    fontWeight: '600',
    color: '#62594e'
  }

  const fieldStyle = {
    marginBottom: '22px'
  }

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
          <a href="#portfolio">Portfolio</a>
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
            <a href="#portfolio" className="primary-btn">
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

      {/* PORTFOLIO */}
      <section className="portfolio-section section" id="portfolio">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK / 001</p>
            <h2>Our first <span>creation.</span></h2>
          </div>

          <p>
            A closer look at what<br />
            thoughtful design can do.
          </p>
        </div>

        <div className="portfolio-card">
          <div className="portfolio-visual">
            <div className="portfolio-browser">
              <div className="browser-top">
                <span></span>
                <span></span>
                <span></span>
                <p>MAISON BEAUTÉ</p>
              </div>

              <div className="portfolio-screen">
                <p>THE ART OF BEAUTY</p>
                <h3>Maison<br /><i>Beauté.</i></h3>
                <div className="portfolio-line"></div>
                <small>BEAUTY • ELEGANCE • YOU</small>
              </div>
            </div>
          </div>

          <div className="portfolio-content">
            <p className="eyebrow">BEAUTY & WELLNESS / WEBSITE DESIGN</p>

            <h3>MAISON BEAUTÉ</h3>

            <p>
              A luxury-inspired website concept designed
              for modern beauty salons and studios.
              Created with an elegant layout, warm colours
              and a smooth mobile-friendly experience.
            </p>

            <div className="portfolio-tags">
              <span>UI DESIGN</span>
              <span>REACT</span>
              <span>RESPONSIVE</span>
            </div>

            <div className="portfolio-actions">
              <button
                className="primary-btn"
                onClick={() => setShowSalon(true)}
              >
                View Live Project ↗
              </button>

              <a
                className="secondary-btn portfolio-enquiry"
                href="#contact"
              >
                Enquire About a Similar Website ↗
              </a>
            </div>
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

      {/* CLIENT ENQUIRY FORM */}
      <section
        className="section"
        id="contact"
        style={{
          background: '#f1ebe2',
          padding: '90px 7%',
          color: '#211e1a'
        }}
      >
        <div style={{
          maxWidth: '850px',
          margin: '0 auto'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '45px'
          }}>
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

            <h2 style={{
              fontFamily: 'Georgia, serif',
              fontSize: 'clamp(36px, 5vw, 58px)',
              fontWeight: '400',
              lineHeight: '1.2',
              margin: '15px 0'
            }}>
              Let's create something<br />
              <span style={{ fontStyle: 'italic', color: '#aa9169' }}>
                remarkable.
              </span>
            </h2>

            <p style={{
              color: '#766d62',
              fontSize: '14px',
              lineHeight: '1.8'
            }}>
              Tell us a little about your business and your vision.
              We'll get back to you with the next steps.
            </p>
          </div>

          <form
            onSubmit={submitEnquiry}
            style={{
              background: '#faf7f1',
              padding: 'clamp(22px, 5vw, 45px)',
              border: '1px solid #e5dbce',
              boxSizing: 'border-box'
            }}
          >
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '22px'
            }}>
              <div style={fieldStyle}>
                <label style={labelStyle}>YOUR NAME *</label>
                <input
                  style={inputStyle}
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>YOUR WHATSAPP NUMBER *</label>
                <input
                  style={inputStyle}
                  type="tel"
                  name="phone"
                  placeholder="Enter WhatsApp number with country code"
                  value={form.phone}
                  onChange={handleFormChange}
                  required
                  pattern="[+0-9\\s()-]{8,20}"
                  title="Enter a valid phone number"
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>BUSINESS NAME *</label>
                <input
                  style={inputStyle}
                  type="text"
                  name="business"
                  placeholder="Your business name"
                  value={form.business}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>BUSINESS TYPE *</label>
                <select
                  style={inputStyle}
                  name="businessType"
                  value={form.businessType}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select business type</option>
                  <option>Beauty Salon / Spa</option>
                  <option>Fashion / Clothing</option>
                  <option>Restaurant / Cafe</option>
                  <option>Photography</option>
                  <option>Personal Brand</option>
                  <option>Education</option>
                  <option>Other</option>
                </select>
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>WEBSITE TYPE *</label>
                <select
                  style={inputStyle}
                  name="websiteType"
                  value={form.websiteType}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">What do you need?</option>
                  <option>Ready-made Template</option>
                  <option>Custom Business Website</option>
                  <option>Portfolio Website</option>
                  <option>Online Store / E-commerce</option>
                  <option>Landing Page</option>
                  <option>Not Sure Yet</option>
                </select>
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>YOUR BUDGET *</label>
                <select
                  style={inputStyle}
                  name="budget"
                  value={form.budget}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select your budget</option>
                  <option>Under ₹1,000</option>
                  <option>₹1,000 – ₹3,000</option>
                  <option>₹3,000 – ₹5,000</option>
                  <option>₹5,000 – ₹10,000</option>
                  <option>Above ₹10,000</option>
                  <option>Need guidance</option>
                </select>
              </div>
            </div>

            <div style={fieldStyle}>
              <label style={labelStyle}>FEATURES YOU NEED</label>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '13px'
              }}>
                {[
                  'WhatsApp Contact',
                  'Booking Form',
                  'Image Gallery',
                  'Product Catalogue',
                  'Online Payments',
                  'Mobile-Friendly Design',
                  'Contact Form',
                  'Social Media Links'
                ].map((feature) => (
                  <label
                    key={feature}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '9px',
                      fontSize: '13px',
                      color: '#62594e',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={form.features.includes(feature)}
                      onChange={() => handleFeatureChange(feature)}
                    />
                    {feature}
                  </label>
                ))}
              </div>
            </div>

            <div style={fieldStyle}>
              <label style={labelStyle}>TELL US ABOUT YOUR PROJECT</label>

              <textarea
                style={{
                  ...inputStyle,
                  minHeight: '120px',
                  resize: 'vertical'
                }}
                name="message"
                placeholder="Describe your idea, preferred design, pages or anything else..."
                value={form.message}
                onChange={handleFormChange}
              />
            </div>

            <button
              type="submit"
              className="primary-btn"
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '17px',
                border: 'none',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                opacity: isSubmitting ? 0.7 : 1,
                fontSize: '13px'
              }}
            >
              {isSubmitting ? 'Saving Enquiry...' : 'Submit Enquiry ↗'}
            </button>

            {submissionMessage && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  marginTop: '18px',
                  padding: '14px',
                  border: '1px solid #ded5c9',
                  background: '#fffdf9',
                  color: whatsappLink ? '#42634b' : '#9a493d',
                  textAlign: 'center',
                  fontSize: '13px',
                  lineHeight: '1.7'
                }}
              >
                <p style={{ margin: 0 }}>{submissionMessage}</p>

                {whatsappLink && (
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-btn"
                    style={{
                      display: 'inline-block',
                      marginTop: '12px',
                      textDecoration: 'none'
                    }}
                  >
                    Continue to WhatsApp ↗
                  </a>
                )}
              </div>
            )}

            <p style={{
              textAlign: 'center',
              fontSize: '11px',
              color: '#8b8175',
              marginTop: '17px',
              lineHeight: '1.7'
            }}>
              Your enquiry is saved securely in our system first.
              You can then continue to WhatsApp to send us the details.
            </p>
          </form>
        </div>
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