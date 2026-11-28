import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    id: 'isearch',
    org: 'I SEARCH',
    type: 'Professional',
    role: 'Full-Stack Web Development Intern',
    period: 'Jun — Jul 2023',
    description: 'Designed and developed responsive web interfaces using HTML5, CSS3, and JavaScript. Integrated third-party REST APIs to extend platform functionality and streamline data workflows.',
    achievements: [
      'Improved site load performance by 18% through code optimization and asset management',
      'Built mobile-first responsive layouts serving 1000+ daily users',
      'Successfully integrated payment and analytics APIs into production',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Responsive Design'],
    metric: '+18%',
    metricLabel: 'Performance Improvement',
  },
  {
    id: 'ieee',
    org: 'IEEE ADYPU Student Branch',
    type: 'Leadership',
    role: 'Chair & Treasurer',
    period: '2023 — 2024',
    description: 'Led strategic planning and financial management for the university IEEE chapter. Directed a team of 20+ volunteers to organize technical workshops, hackathons, and industry networking events.',
    achievements: [
      'Increased event attendance by 30% through targeted outreach campaigns',
      'Managed annual budget and secured sponsorships for 10+ technical events',
      'Supervised 20+ volunteers across event logistics and marketing teams',
    ],
    tags: ['Leadership', 'Strategic Planning', 'Team Management', 'Budgeting', 'Event Coordination'],
    metric: '+30%',
    metricLabel: 'Attendance Growth',
  },
]

export default function Experience() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('.exp-card')
    cards.forEach((card, i) => {
      gsap.fromTo(card, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 82%', toggleActions: 'play none none reverse' },
      })
    })
  }, [])

  return (
    <section ref={sectionRef} id="experience" className="experience">
      <div className="experience-inner">
        <div className="summary-label-row">
          <span className="section-index">02</span>
          <span className="section-label">Experience</span>
          <span className="section-line" />
        </div>

        <div className="exp-grid">
          {experiences.map((exp, index) => (
            <article key={exp.id} className={`exp-card exp-card--${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="exp-card-header">
                <div className="exp-card-org-wrap">
                  <span className="exp-card-number">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="exp-card-org">{exp.org}</h3>
                    <span className="exp-card-type">{exp.type}</span>
                  </div>
                </div>
                <span className="exp-card-period">{exp.period}</span>
              </div>

              <h4 className="exp-card-role">{exp.role}</h4>
              <p className="exp-card-desc">{exp.description}</p>

              <div className="exp-achievements">
                <span className="exp-achievements-title">Key Achievements</span>
                <ul className="exp-achievements-list">
                  {exp.achievements.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>

              <div className="exp-card-footer">
                <div className="exp-card-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="exp-tag">{tag}</span>
                  ))}
                </div>
                <div className="exp-card-metric">
                  <span className="exp-metric-value">{exp.metric}</span>
                  <span className="exp-metric-label">{exp.metricLabel}</span>
                </div>
              </div>

              <div className="exp-card-glow" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
