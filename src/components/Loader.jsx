import { useEffect, useRef, useState } from 'react'
import './Loader.css'

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame
    let start = performance.now()
    const duration = 1800

    const tick = (now) => {
      const elapsed = now - start
      const p = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setProgress(Math.round(eased * 100))

      if (p < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          if (loaderRef.current) {
            loaderRef.current.classList.add('loader--exit')
          }
          setTimeout(() => onComplete(), 600)
        }, 300)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [onComplete])

  return (
    <div ref={loaderRef} className="loader">
      <div className="loader-inner">
        <div className="loader-brand">
          <span className="loader-name">URVESH RANE</span>
          <span className="loader-role">Software Developer</span>
        </div>
        <div className="loader-bar-track">
          <div className="loader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="loader-percent">{progress}%</span>
      </div>
    </div>
  )
}
