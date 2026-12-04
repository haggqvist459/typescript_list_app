import { useState } from 'react'
import { CogWheel, Settings } from "@/components"
import { useLanguage } from '@/contexts/LanguageContext'
import { translateText } from '@/i18n/translation'

const Footer = () => {

  const [showSettings, setShowSettings] = useState(false)
  const { language } = useLanguage()

  return (
    <footer className='flex justify-center items-center h-10 relative'>
      <div className="absolute left-5" onClick={() => setShowSettings(true)}>
        <CogWheel />
      </div>
      <a href="https://github.com/haggqvist459/typescript_list_app" target='_blank' className='underline text-sm text-tertiary'>{translateText('footer', 'github', language)}</a>
      <Settings handleClose={() => setShowSettings(false)} isOpen={showSettings} />
    </footer>
  )
}

export default Footer