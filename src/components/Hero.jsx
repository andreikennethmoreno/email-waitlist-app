import { useEffect, useRef } from 'react'
import config from '../config'
import EmailForm from './EmailForm'
import SocialIcons from './SocialIcons'

function useFadeIn() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

export default function Hero() {
  const ref = useFadeIn()

  return (
    <div
      ref={ref}
      className="fade-in-left flex flex-col justify-between min-h-[70vh] lg:min-h-screen px-6 sm:px-10 lg:px-16 py-12"
    >
      <div>
        <span className="text-sm font-bold text-gold uppercase tracking-[0.2em]">
          {config.app.name}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
          {config.app.tagline.split('.').map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && '.'}
              {i === 0 && <br />}
            </span>
          ))}
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg leading-relaxed">
          {config.app.description}
        </p>

        <div className="mb-3">
          <EmailForm />
        </div>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-12">
          {config.email.trustText}
        </p>
      </div>

      <div>
        <SocialIcons />
        <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
          {config.app.copyright}
        </p>
      </div>
    </div>
  )
}
