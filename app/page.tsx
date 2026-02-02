"use client";

import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Demo Banner */}
      <div className="demo-banner">
        ✨ This is a free redesign mockup created by Byldr — <a href="https://ryancwynar.github.io">Learn More</a>
      </div>

      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <a href="#" className="logo">Bergeron Plumbing</a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="tel:5614452115" className="nav-cta">📞 (561) 445-2115</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Delray Beach&apos;s Trusted Plumber for 25+ Years</h1>
          <p>Fast, reliable plumbing solutions for Palm Beach County. From emergency repairs to full bathroom remodels — we get the job done right, every time.</p>
          <div className="hero-buttons">
            <a href="tel:5614452115" className="btn btn-primary">Call Now: (561) 445-2115</a>
            <a href="#services" className="btn btn-secondary">View Services</a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="trust-badges">
          <div className="trust-badge">
            <span className="badge-icon">⭐</span>
            <span className="badge-text">40+ 5-Star Reviews</span>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">🛡️</span>
            <span className="badge-text">Licensed & Insured</span>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">⏰</span>
            <span className="badge-text">Emergency Service Available</span>
          </div>
          <div className="trust-badge">
            <span className="badge-icon">🏆</span>
            <span className="badge-text">BBB Accredited</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="section-container">
          <h2>Our Plumbing Services</h2>
          <p className="section-subtitle">Comprehensive residential & commercial plumbing for Palm Beach County</p>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔧</div>
              <h3>Drain Cleaning</h3>
              <p>Clogged drain? We provide fast drain cleaning, repair & replacement services to restore flow.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🚿</div>
              <h3>Bath & Kitchen Remodeling</h3>
              <p>Transform your bathroom or kitchen with expert plumbing installation and upgrades.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔥</div>
              <h3>Water Heaters</h3>
              <p>Installation, repair & maintenance for traditional and tankless water heaters.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔍</div>
              <h3>Leak Detection</h3>
              <p>Advanced leak detection technology to find and fix hidden leaks before they cause damage.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🚽</div>
              <h3>Toilet & Faucet Repair</h3>
              <p>Running toilet? Leaky faucet? We repair and replace all fixtures quickly and affordably.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Pipe Repair & Replacement</h3>
              <p>Water pipe repair, replacement, and repiping services for homes and businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <div className="about-content">
            <div className="about-text">
              <h2>Why Choose Bergeron Plumbing?</h2>
              <p>For over 25 years, Bergeron Plumbing has been the go-to plumber in Delray Beach and surrounding cities. Whether it&apos;s a quick faucet repair or a full sewer line replacement, we deliver reliable, professional service for both residential and commercial needs.</p>
              <ul className="about-list">
                <li><span className="check">✓</span> 25+ Years of Experience</li>
                <li><span className="check">✓</span> Licensed & Fully Insured</li>
                <li><span className="check">✓</span> Upfront, Honest Pricing</li>
                <li><span className="check">✓</span> Customer Satisfaction Guaranteed</li>
                <li><span className="check">✓</span> Emergency Service on Weekends</li>
              </ul>
            </div>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">25+</span>
                <span className="stat-label">Years in Business</span>
              </div>
              <div className="stat">
                <span className="stat-number">5000+</span>
                <span className="stat-label">Jobs Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">4.9★</span>
                <span className="stat-label">Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="reviews-section">
        <div className="section-container">
          <h2>What Our Customers Say</h2>
          <div className="reviews-grid">
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>&quot;Professional, on time, and did excellent work. They fixed a leak that another plumber couldn&apos;t find. Highly recommend!&quot;</p>
              <span className="reviewer">— Michael T., Delray Beach</span>
            </div>
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>&quot;We&apos;ve used Bergeron for years. Always reliable, fair prices, and the team is always courteous. The best plumber in Palm Beach County.&quot;</p>
              <span className="reviewer">— Susan K., Boca Raton</span>
            </div>
            <div className="review-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>&quot;Called on a Saturday for an emergency and they came right out. Fixed our water heater same day. Can&apos;t thank them enough!&quot;</p>
              <span className="reviewer">— Robert H., Boynton Beach</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="areas-section">
        <div className="section-container">
          <h2>Proudly Serving Palm Beach County</h2>
          <div className="areas-grid">
            <span>Delray Beach</span>
            <span>Boca Raton</span>
            <span>Boynton Beach</span>
            <span>Highland Beach</span>
            <span>Port St Lucie</span>
            <span>Lake Worth</span>
            <span>Palm Beach Gardens</span>
            <span>West Palm Beach</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Ready to schedule service or have questions? We&apos;re here to help!</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:5614452115">(561) 445-2115</a>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:Admin@bergeronplumbing.com">Admin@bergeronplumbing.com</a>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <strong>Address</strong>
                    <span>5562 Aspen Ridge Cir, Delray Beach, FL 33484</span>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕐</span>
                  <div>
                    <strong>Hours</strong>
                    <span>Mon-Fri: 8AM-5PM<br/>Sat-Sun: Emergency Only</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-cta">
              <h3>Need Plumbing Help?</h3>
              <p>Don&apos;t wait until a small problem becomes a big one. Call us today for fast, reliable service.</p>
              <a href="tel:5614452115" className="btn btn-primary btn-large">Call (561) 445-2115</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <span className="logo">Bergeron Plumbing</span>
            <p>Delray Beach&apos;s trusted plumber for over 25 years.</p>
          </div>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <p className="footer-copy">© 2026 Bergeron Plumbing Inc. All rights reserved. | Licensed & Insured</p>
        </div>
      </footer>

      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #1e40af;
          --primary-dark: #1e3a8a;
          --accent: #0ea5e9;
          --dark: #0f172a;
          --gray: #64748b;
          --light: #f8fafc;
          --white: #ffffff;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
          line-height: 1.6;
          color: var(--dark);
        }

        /* Demo Banner */
        .demo-banner {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: #f59e0b;
          color: white;
          text-align: center;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 500;
          z-index: 1001;
        }
        .demo-banner a {
          color: white;
          text-decoration: underline;
        }

        /* Navigation */
        nav {
          position: fixed;
          top: 36px;
          left: 0;
          right: 0;
          background: var(--white);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          z-index: 1000;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
          text-decoration: none;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: var(--dark);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: var(--primary);
        }

        .nav-cta {
          background: var(--primary);
          color: var(--white) !important;
          padding: 0.75rem 1.25rem;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: background 0.2s;
        }

        .nav-cta:hover {
          background: var(--primary-dark);
        }

        /* Hero Section */
        .hero {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          padding: 10rem 2rem 6rem;
          color: var(--white);
          text-align: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero h1 {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .hero p {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Buttons */
        .btn {
          display: inline-block;
          padding: 1rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s;
          cursor: pointer;
          border: none;
          font-size: 1rem;
        }

        .btn-primary {
          background: var(--accent);
          color: var(--white);
        }

        .btn-primary:hover {
          background: #0284c7;
          transform: translateY(-2px);
        }

        .btn-secondary {
          background: rgba(255,255,255,0.15);
          color: var(--white);
          border: 2px solid var(--white);
        }

        .btn-secondary:hover {
          background: var(--white);
          color: var(--primary);
        }

        .btn-large {
          padding: 1.25rem 2.5rem;
          font-size: 1.1rem;
        }

        /* Trust Section */
        .trust-section {
          background: var(--light);
          padding: 2rem;
        }

        .trust-badges {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .trust-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .badge-icon {
          font-size: 1.5rem;
        }

        .badge-text {
          font-weight: 600;
          color: var(--dark);
        }

        /* Section Styles */
        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        section h2 {
          font-size: 2.5rem;
          text-align: center;
          margin-bottom: 1rem;
          color: var(--dark);
        }

        .section-subtitle {
          text-align: center;
          color: var(--gray);
          font-size: 1.1rem;
          margin-bottom: 3rem;
        }

        /* Services Section */
        .services-section {
          padding: 5rem 2rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .service-card {
          background: var(--white);
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
        }

        .service-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .service-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          color: var(--dark);
        }

        .service-card p {
          color: var(--gray);
        }

        /* About Section */
        .about-section {
          padding: 5rem 2rem;
          background: var(--light);
        }

        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-text h2 {
          text-align: left;
          margin-bottom: 1.5rem;
        }

        .about-text p {
          color: var(--gray);
          margin-bottom: 2rem;
        }

        .about-list {
          list-style: none;
        }

        .about-list li {
          padding: 0.5rem 0;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .check {
          color: #22c55e;
          font-weight: bold;
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .stat {
          text-align: center;
          padding: 2rem;
          background: var(--white);
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--primary);
        }

        .stat-label {
          color: var(--gray);
          font-size: 0.9rem;
        }

        /* Reviews Section */
        .reviews-section {
          padding: 5rem 2rem;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .review-card {
          background: var(--white);
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        .stars {
          margin-bottom: 1rem;
        }

        .review-card p {
          color: var(--gray);
          font-style: italic;
          margin-bottom: 1rem;
        }

        .reviewer {
          font-weight: 600;
          color: var(--dark);
        }

        /* Service Areas */
        .areas-section {
          padding: 4rem 2rem;
          background: var(--primary);
          color: var(--white);
        }

        .areas-section h2 {
          color: var(--white);
        }

        .areas-grid {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem 2rem;
          margin-top: 2rem;
        }

        .areas-grid span {
          padding: 0.5rem 1rem;
          background: rgba(255,255,255,0.15);
          border-radius: 20px;
          font-weight: 500;
        }

        /* Contact Section */
        .contact-section {
          padding: 5rem 2rem;
          background: var(--light);
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        .contact-info h2 {
          text-align: left;
          margin-bottom: 1rem;
        }

        .contact-info > p {
          color: var(--gray);
          margin-bottom: 2rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .contact-icon {
          font-size: 1.5rem;
        }

        .contact-item strong {
          display: block;
          margin-bottom: 0.25rem;
        }

        .contact-item a {
          color: var(--primary);
          text-decoration: none;
        }

        .contact-item a:hover {
          text-decoration: underline;
        }

        .contact-cta {
          background: var(--white);
          padding: 3rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          text-align: center;
        }

        .contact-cta h3 {
          font-size: 1.75rem;
          margin-bottom: 1rem;
        }

        .contact-cta p {
          color: var(--gray);
          margin-bottom: 2rem;
        }

        /* Footer */
        footer {
          background: var(--dark);
          color: var(--white);
          padding: 3rem 2rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .footer-brand {
          margin-bottom: 1.5rem;
        }

        .footer-brand .logo {
          color: var(--white);
          font-size: 1.5rem;
        }

        .footer-brand p {
          color: var(--gray);
          margin-top: 0.5rem;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 1.5rem;
        }

        .footer-links a {
          color: var(--gray);
          text-decoration: none;
        }

        .footer-links a:hover {
          color: var(--white);
        }

        .footer-copy {
          color: var(--gray);
          font-size: 0.9rem;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .demo-banner {
            font-size: 0.7rem;
            padding: 0.4rem 0.75rem;
          }

          nav {
            top: 28px;
            padding: 0.5rem 0;
          }

          .nav-container {
            padding: 0.5rem 1rem;
          }

          .logo {
            font-size: 1rem;
          }

          .nav-links {
            display: none;
          }

          .nav-cta {
            padding: 0.5rem 0.75rem;
            font-size: 0.85rem;
            white-space: nowrap;
          }

          .hero {
            padding: 8rem 1.5rem 4rem;
          }

          .hero h1 {
            font-size: 2rem;
          }

          .hero p {
            font-size: 1rem;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }

          .trust-badges {
            gap: 1rem;
          }

          .trust-badge {
            font-size: 0.9rem;
          }

          section h2 {
            font-size: 1.75rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
          }

          .about-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .about-stats {
            grid-template-columns: 1fr;
          }

          .stat {
            padding: 1.5rem;
          }

          .stat-number {
            font-size: 2rem;
          }

          .reviews-grid {
            grid-template-columns: 1fr;
          }

          .contact-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .contact-cta {
            padding: 2rem;
          }

          .footer-links {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>
    </>
  );
}
