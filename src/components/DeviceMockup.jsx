import { useEffect, useRef } from 'react'
import config from '../config'
import Accordion from './Accordion'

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

export default function DeviceMockup() {
  const tabletRef = useFadeIn()
  const phoneRef = useFadeIn()

  return (
    <div className="relative flex items-center justify-center min-h-[600px] lg:min-h-screen px-6 sm:px-10 lg:px-16 py-12 lg:py-0 overflow-hidden">
      {/* Tablet */}
      <div
        ref={tabletRef}
        className="fade-in-right relative w-full max-w-sm lg:max-w-md"
      >
        <div className="bg-black rounded-[32px] p-3 shadow-2xl">
          {/* Tablet bezel top */}
          <div className="flex justify-center mb-2">
            <div className="w-24 h-1.5 bg-gray-700 rounded-full" />
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden">
            <div className="p-4 sm:p-5">
              {/* Status bar */}
              <div className="flex justify-between items-center mb-4 text-[10px] text-gray-500 dark:text-gray-400">
                <span className="font-semibold">9:41</span>
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-2.5" viewBox="0 0 14 10" fill="currentColor">
                    <rect x="0.5" y="3.5" width="3" height="6" rx="0.5" />
                    <rect x="4.5" y="2" width="3" height="8" rx="0.5" />
                    <rect x="8.5" y="0.5" width="3" height="9" rx="0.5" />
                    <rect x="12" y="0" width="2" height="2" rx="1" />
                  </svg>
                  <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M6 0C4.5 0 3 1.5 3 3v2H2v7h8V5H9V3c0-1.5-1.5-3-3-3zm0 1.5c.8 0 1.5.7 1.5 1.5v2h-3V3c0-.8.7-1.5 1.5-1.5z" />
                  </svg>
                </div>
              </div>

              {/* Library Title */}
              <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">
                {config.tabletUI.libraryTitle}
              </h3>

              {/* Quick Actions */}
              <div className="mb-4">
                <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Quick Actions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {config.tabletUI.quickActions.map((action) => (
                    <span
                      key={action}
                      className="px-2.5 py-1 bg-gold/15 text-gold-800 dark:text-gold-300 rounded-full text-[11px] font-medium"
                    >
                      {action}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recent Updates */}
              <div className="mb-4">
                <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Recent Updates
                </p>
                <div className="space-y-1.5">
                  {config.tabletUI.recentUpdates.map((update, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-[11px] text-gray-700 dark:text-gray-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-1" />
                      {update}
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Features Accordion */}
              <div>
                <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Upcoming Features
                </p>
                <Accordion items={config.features} />
              </div>
            </div>
          </div>

          {/* Tablet bezel bottom */}
          <div className="flex justify-center mt-2">
            <div className="w-8 h-8 rounded-full border-2 border-gray-600" />
          </div>
        </div>
      </div>

      {/* Floating Notification: New insight */}
      <div className="hidden sm:block absolute top-[15%] -left-2 lg:left-4 animate-float">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg px-3 py-2 text-[11px] font-medium text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 whitespace-nowrap">
          <span className="text-gold mr-1">&#9679;</span> New insight ready
        </div>
      </div>

      {/* Floating Notification: Streak */}
      <div className="hidden sm:block absolute top-[40%] -right-1 lg:right-6 animate-float-delayed">
        <div className="bg-gold shadow-lg rounded-lg px-3 py-2 text-[11px] font-bold text-black whitespace-nowrap">
          &#x1F525; 3-day streak!
        </div>
      </div>
    </div>
  )
}
