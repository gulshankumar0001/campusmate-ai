import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { GetStartedModal } from './components/modals/GetStartedModal'
import { ModulePreviewModal } from './components/modals/ModulePreviewModal'
import {
  AIAssistantPreview,
  type AIAssistantHandle,
} from './components/sections/AIAssistantPreview'
import { CampusServicesSection } from './components/sections/CampusServicesSection'
import { CTASection } from './components/sections/CTASection'
import { FeaturesSection } from './components/sections/FeaturesSection'
import { HeroSection } from './components/sections/HeroSection'
import { HowItWorksSection } from './components/sections/HowItWorksSection'
import { StatsSection } from './components/sections/StatsSection'
import { Toast } from './components/ui'
import type { CampusModule } from './data/campusData'

export function App() {
  const [getStartedOpen, setGetStartedOpen] = useState(false)
  const [selectedModule, setSelectedModule] = useState<CampusModule | null>(
    null,
  )
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const assistantRef = useRef<AIAssistantHandle>(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
  }, [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = window.setTimeout(() => setToastMessage(null), 4200)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleQuickPrompt = useCallback(
    (prompt: string) => {
      scrollToSection('assistant-preview')
      assistantRef.current?.triggerPrompt(prompt)
    },
    [scrollToSection],
  )

  const handleOnboardingComplete = useCallback(
    (profile: { name: string; role: string; department: string }) => {
      setGetStartedOpen(false)
      assistantRef.current?.activateProfile(`${profile.name} (${profile.role})`)
      scrollToSection('assistant-preview')
      showToast(
        `Welcome, ${profile.name}! ${profile.role} workspace synced for ${profile.department}.`,
      )
    },
    [scrollToSection, showToast],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-slate-900">
        {/* Smooth Top Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"
        />

        <Navbar
          onOpenGetStarted={() => setGetStartedOpen(true)}
          onSelectModule={(mod) => setSelectedModule(mod)}
          onNavigateSection={scrollToSection}
        />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <HeroSection
            onGetStarted={() => setGetStartedOpen(true)}
            onExploreCampus={() => scrollToSection('services')}
            onQuickPrompt={handleQuickPrompt}
          />

          <StatsSection />

          <FeaturesSection
            onTryAssistant={() => scrollToSection('assistant-preview')}
          />

          <HowItWorksSection onGetStarted={() => setGetStartedOpen(true)} />

          <AIAssistantPreview ref={assistantRef} />

          <CampusServicesSection
            onSelectModule={(mod) => setSelectedModule(mod)}
          />

          <CTASection
            onGetStarted={() => setGetStartedOpen(true)}
            onTryAssistant={() => scrollToSection('assistant-preview')}
          />
        </motion.main>

        <Footer
          onNavigateSection={scrollToSection}
          onSelectModule={(mod) => setSelectedModule(mod)}
          onShowToast={showToast}
        />

        <GetStartedModal
          open={getStartedOpen}
          onClose={() => setGetStartedOpen(false)}
          onComplete={handleOnboardingComplete}
        />

        <ModulePreviewModal
          module={selectedModule}
          onClose={() => setSelectedModule(null)}
          onAskAboutModule={handleQuickPrompt}
        />

        <Toast
          message={toastMessage}
          onDismiss={() => setToastMessage(null)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
