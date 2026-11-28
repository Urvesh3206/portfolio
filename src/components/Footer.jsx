import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Footer.css'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(ctaRef.current, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
    })
    gsap.fromTo(footerRef.current, { opacity: 0 }, {
      opacity: 1, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: footerRef.current, start: 'top 92%', toggleActions: 'play none none reverse' },
    })
  }, [])

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <div className="summary-label-row">
            <span className="section-index">06</span>
            <span className="section-label">Contact</span>
            <span className="section-line" />
          </div>

          <div ref={ctaRef} className="contact-content">
            <h2 className="contact-heading">
              Let's work <span className="contact-heading-accent">together</span>
            </h2>
            <p className="contact-subtext">
              I'm actively seeking full-time software development roles and internships.
              <br />
              Whether you have a question or just want to connect — my inbox is always open.
            </p>

            <div className="contact-actions">
              <a
                href="mailto:urveshrane3206@gmail.com?subject=Job%20Opportunity%20for%20Urvesh%20Rane"
                className="contact-btn contact-btn--primary"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M22 4L12 13 2 4"/>
                </svg>
                <span>urveshrane3206@gmail.com</span>
              </a>
              <a href="tel:+919373571631" className="contact-btn contact-btn--secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>+91 9373571631</span>
              </a>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/Urvesh3206" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                <div>
                  <span className="contact-social-label">GitHub</span>
                  <span className="contact-social-handle">@Urvesh3206</span>
                </div>
                <span className="contact-social-arrow">↗</span>
              </a>
              <a href="https://www.linkedin.com/in/urvesh-rane-984295339/" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                <div>
                  <span className="contact-social-label">LinkedIn</span>
                  <span className="contact-social-handle">Urvesh Rane</span>
                </div>
                <span className="contact-social-arrow">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bar */}
      <footer ref={footerRef} className="footer">
        <div className="footer-inner">
          <div className="footer-bottom">
            <span className="footer-copy">
              © {new Date().getFullYear()} Urvesh Rane — All rights reserved
            </span>
            <span className="footer-built">
              Crafted with React, Three.js & GSAP
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
