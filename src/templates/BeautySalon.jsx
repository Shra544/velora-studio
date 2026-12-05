
import { useState } from 'react';
import './BeautySalon.css';

/*
  VELORA STUDIO - SALON TEMPLATE

  CUSTOMIZE THIS CONFIG FOR EACH SALON.
  Replace the demo details before delivering to a client.
*/

const salonConfig = {
  name: 'MAISON BEAUTÉ',
  tagline: 'Luxury is in every detail.',
  eyebrow: 'THE ART OF BEAUTY & WELLNESS',
  heroTitle: 'Beauty is an',
  heroHighlight: 'experience.',
  heroDescription:
    'Discover timeless beauty, personalized care and moments created just for you.',

  whatsappNumber: '91XXXXXXXXXX',
  phone: '+91 XXXXX XXXXX',
  email: 'hello@yoursalon.com',
  address: 'Your Salon Address',
  city: 'Your City, India',
  openingDays: 'Monday – Saturday',
  openingHours: '10:00 AM – 8:00 PM',

  aboutLabel: 'YOUR BEAUTY, OUR PASSION',
  aboutTitle: 'Every detail matters.',
  aboutDescription:
    'We believe beauty is personal. Our experts create an experience that celebrates your individuality. Discover a space where elegance, comfort and care come together.',

  heroImage:
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85',

  aboutImage:
    'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=85',

  instagram: 'https://instagram.com/',
};

const services = [
  {
    number: '01',
    name: 'Hair Styling',
    description: 'Beautiful styles designed to bring out your personality.',
    price: 'Price on request',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '02',
    name: 'Skin Treatments',
    description: 'Refresh, restore and reveal your natural glow.',
    price: 'Price on request',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '03',
    name: 'Spa & Wellness',
    description: 'Relax, recharge and experience a moment of calm.',
    price: 'Price on request',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85',
  },
];

const galleryImages = [
  {
    image:
      'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=900&q=85',
    alt: 'Elegant salon interior',
  },
  {
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
    alt: 'Beauty and hair styling',
  },
  {
    image:
      'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=85',
    alt: 'Relaxing spa interior',
  },
];

const reviews = [
  {
    quote:
      'Such a beautiful experience! The staff made me feel special and the service was amazing.',
    name: 'Olivia M.',
    service: 'HAIR STYLING',
  },
  {
    quote:
      'The most relaxing atmosphere. I absolutely loved my skincare treatment. Will visit again!',
    name: 'Sophia R.',
    service: 'SKIN TREATMENT',
  },
  {
    quote:
      'Everything feels luxurious. From the ambience to the service, every little detail is perfect.',
    name: 'Isabella K.',
    service: 'SPA & WELLNESS',
  },
];

function BeautySalon() {
  const [booking, setBooking] = useState({
    name: '',
    service: 'Hair Styling',
    date: '',
    message: '',
  });

  const whatsappLink = `https://wa.me/${salonConfig.whatsappNumber}`;

  function handleBooking(event) {
    event.preventDefault();

    const message = [
      `Hello ${salonConfig.name}!`,
      '',
      'I would like to request an appointment.',
      `Name: ${booking.name}`,
      `Service: ${booking.service}`,
      `Preferred date: ${booking.date || 'Not specified'}`,
      `Message: ${booking.message || 'None'}`,
    ].join('\n');

    const url = `${whatsappLink}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="salon">

      {/* NAVIGATION */}
      <nav className="salon-nav">
        <a className="salon-logo" href="#home">
          {salonConfig.name}
          <span>BEAUTY & WELLNESS</span>
        </a>

        <div className="salon-nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#about">About</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="booking-btn" href="#booking">
          BOOK NOW ↗
        </a>
      </nav>

      {/* HERO */}
      <section
        className="salon-hero"
        id="home"
        style={{ backgroundImage: `linear-gradient(rgba(20,15,12,.48), rgba(20,15,12,.48)), url("${salonConfig.heroImage}")` }}
      >
        <p className="eyebrow">{salonConfig.eyebrow}</p>

        <h1>
          {salonConfig.heroTitle}
          <br />
          <i>{salonConfig.heroHighlight}</i>
        </h1>

        <p className="hero-description">
          {salonConfig.heroDescription}
        </p>

        <a className="salon-cta" href="#services">
          DISCOVER OUR SERVICES ↗
        </a>
      </section>

      {/* INTRO STRIP */}
      <section className="salon-intro">
        <span>BEAUTY</span>
        <span className="intro-dot">✦</span>
        <span>CARE</span>
        <span className="intro-dot">✦</span>
        <span>CONFIDENCE</span>
        <span className="intro-dot">✦</span>
        <span>WELLNESS</span>
      </section>

      {/* SERVICES */}
      <section className="salon-services" id="services">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE OFFER</p>
          <h2>Our Signature Services</h2>
          <p>
            Thoughtfully curated treatments for your beauty and wellbeing.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-image">
                <img src={service.image} alt={service.name} />
              </div>

              <p className="service-number">{service.number} / SERVICE</p>
              <h3>{service.name}</h3>
              <p className="service-description">
                {service.description}
              </p>
              <p className="service-price">{service.price}</p>

              <a href="#booking" className="text-link">
                BOOK THIS SERVICE ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="salon-gallery" id="gallery">
        <div className="section-heading">
          <p className="eyebrow">INSIDE {salonConfig.name}</p>
          <h2>A space to feel beautiful.</h2>
          <p>A glimpse into your next favourite beauty destination.</p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <div className="gallery-image" key={item.alt}>
              <img src={item.image} alt={item.alt} />
              <span>0{index + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="salon-about" id="about">
        <div className="about-image">
          <img src={salonConfig.aboutImage} alt="Luxury beauty spa" />
        </div>

        <div className="about-content">
          <p className="eyebrow">{salonConfig.aboutLabel}</p>
          <h2>{salonConfig.aboutTitle}</h2>
          <p>{salonConfig.aboutDescription}</p>
          <a className="text-link" href="#contact">
            GET TO KNOW US ↗
          </a>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="salon-testimonials" id="reviews">
        <div className="section-heading">
          <p className="eyebrow">LOVE NOTES</p>
          <h2>Words from our clients.</h2>
          <p>Every visit, a beautiful experience.</p>
        </div>

        <div className="testimonial-grid">
          {reviews.map((review) => (
            <article className="testimonial-card" key={review.name}>
              <div className="stars" aria-label="5 stars">
                ★★★★★
              </div>
              <p className="review-quote">“{review.quote}”</p>
              <h3>{review.name}</h3>
              <span>{review.service}</span>
            </article>
          ))}
        </div>
        <p className="demo-note">
          Demo reviews — replace with genuine client testimonials before publishing.
        </p>
      </section>

      {/* BOOKING */}
      <section className="salon-booking" id="booking">
        <div className="booking-heading">
          <p className="eyebrow">RESERVE YOUR MOMENT</p>
          <h2>Your beauty experience<br /><i>starts here.</i></h2>
          <p>
            Share your appointment preferences. We will open WhatsApp
            with your booking request ready to send.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleBooking}>
          <label htmlFor="booking-name">Your name</label>
          <input
            id="booking-name"
            type="text"
            placeholder="Enter your name"
            value={booking.name}
            onChange={(event) =>
              setBooking({ ...booking, name: event.target.value })
            }
            required
          />

          <label htmlFor="booking-service">Choose a service</label>
          <select
            id="booking-service"
            value={booking.service}
            onChange={(event) =>
              setBooking({ ...booking, service: event.target.value })
            }
          >
            {services.map((service) => (
              <option key={service.number} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>

          <label htmlFor="booking-date">Preferred appointment date</label>
          <input
            id="booking-date"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={booking.date}
            onChange={(event) =>
              setBooking({ ...booking, date: event.target.value })
            }
          />

          <label htmlFor="booking-message">Additional message (optional)</label>
          <textarea
            id="booking-message"
            rows="4"
            placeholder="Tell us anything else..."
            value={booking.message}
            onChange={(event) =>
              setBooking({ ...booking, message: event.target.value })
            }
          />

          <button className="booking-submit" type="submit">
            SEND BOOKING REQUEST ↗
          </button>
        </form>
      </section>

      {/* CONTACT */}
      <section className="salon-contact" id="contact">
        <div className="section-heading">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>We would love to hear from you.</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <span>01</span>
            <h3>Visit Us</h3>
            <p>{salonConfig.address}</p>
            <small>{salonConfig.city}</small>
          </div>

          <div className="contact-card">
            <span>02</span>
            <h3>Call Us</h3>
            <p>{salonConfig.phone}</p>
            <small>{salonConfig.email}</small>
          </div>

          <div className="contact-card">
            <span>03</span>
            <h3>Opening Hours</h3>
            <p>{salonConfig.openingDays}</p>
            <small>{salonConfig.openingHours}</small>
          </div>
        </div>

        <a
          className="contact-whatsapp"
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
        >
          CHAT WITH US ON WHATSAPP ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer className="salon-footer">
        <h2>{salonConfig.name}</h2>
        <p>{salonConfig.tagline}</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#booking">Book an Appointment</a>
          <a href={salonConfig.instagram} target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </div>

        <p className="footer-credit">
          © {new Date().getFullYear()} {salonConfig.name}. All rights reserved.
        </p>
        <p className="velora-credit">
          Website crafted by VELORA Studio
        </p>
      </footer>

    </div>
  );
}

export default BeautySalon;
