import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Summary.css'

gsap.registerPlugin(ScrollTrigger)

export default function Summary() {
  const sectionRef = useRef(null)
  const wordsRef = useRef(null)
  const detailsRef = useRef(null)

  useEffect(() => {
    const words = wordsRef.current.querySelectorAll('.summary-word')
    gsap.fromTo(words, { opacity: 0.08, y: 8 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.025, ease: 'power2.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', end: 'center 40%', scrub: 0.5 },
    })

    gsap.fromTo(detailsRef.current.children, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: detailsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
    })
  }, [])

  const text =
    'I am a results-driven Computer Science graduate who builds performant web applications and AI-powered solutions. With hands-on experience in full-stack development and a proven track record of delivering measurable improvements, I bring technical depth, strong problem-solving skills, and a collaborative mindset to every team I join.'
  const words = text.split(' ')

  return (
    <section ref={sectionRef} id="about" className="summary">
      <div className="summary-inner">
        <div className="summary-label-row">
          <span className="section-index">01</span>
          <span className="section-label">About Me</span>
          <span className="section-line" />
        </div>

        <p ref={wordsRef} className="summary-text">
          {words.map((word, i) => (
            <span key={i} className="summary-word">{word}{' '}</span>
          ))}
        </p>

        <div ref={detailsRef} className="summary-details-grid">
          <div className="summary-detail-card">
            <span className="summary-detail-icon">🎓</span>
            <div className="summary-detail-content">
              <span className="summary-detail-title">B.Tech in Computer Science</span>
              <span className="summary-detail-sub">Ajeenkya DY Patil University, Pune</span>
            </div>
          </div>
          <div className="summary-detail-card">
            <span className="summary-detail-icon">💻</span>
            <div className="summary-detail-content">
              <span className="summary-detail-title">Full-Stack Developer</span>
              <span className="summary-detail-sub">Java • Python • JavaScript • React</span>
            </div>
          </div>
          <div className="summary-detail-card">
            <span className="summary-detail-icon">🏆</span>
            <div className="summary-detail-content">
              <span className="summary-detail-title">IEEE Student Branch Chair</span>
              <span className="summary-detail-sub">Led 20+ volunteers, +30% event growth</span>
            </div>
          </div>
        </div>

        <div className="summary-aside">
          <div className="summary-aside-item">
            <span className="summary-aside-number">7.66</span>
            <span className="summary-aside-label">CGPA</span>
          </div>
          <div className="summary-aside-item">
            <span className="summary-aside-number">+18%</span>
            <span className="summary-aside-label">Site Performance Improved</span>
          </div>
          <div className="summary-aside-item">
            <span className="summary-aside-number">+30%</span>
            <span className="summary-aside-label">Event Attendance Increased</span>
          </div>
          <div className="summary-aside-item">
            <span className="summary-aside-number">20+</span>
            <span className="summary-aside-label">Volunteers Supervised</span>
          </div>
        </div>
      </div>
    </section>
  )
}
