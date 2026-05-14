import { useState } from 'react'

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="space-y-1.5">
      {items.map((item, index) => (
        <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between px-3 py-2.5 text-left text-xs font-medium text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <span>{item.title}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-300 flex-shrink-0 ml-2 ${
                openIndex === index ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="px-3 py-2.5 text-[11px] text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-900 leading-relaxed">
              <span className="text-gold font-semibold mr-1.5">{item.milestone}:</span>
              {item.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
