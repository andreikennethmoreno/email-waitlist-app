import ThemeToggle from './components/ThemeToggle'
import Hero from './components/Hero'
import DeviceMockup from './components/DeviceMockup'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-charcoal text-gray-900 dark:text-white transition-colors duration-300">
      <ThemeToggle />

      <main className="min-h-screen grid lg:grid-cols-2">
        <Hero />
        <DeviceMockup />
      </main>
    </div>
  )
}
