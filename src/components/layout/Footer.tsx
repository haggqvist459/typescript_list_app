import { useState } from 'react'
import CogWheel from '../icons/CogWheel'
import Settings from '../ui/Settings'
import { useLanguage } from '@/contexts/LanguageContext'
import { translateText } from '@/features/translation/translation'

const Footer = () => {

  const [showSettings, setShowSettings] = useState(false)
  const { language } = useLanguage()

  return (
    <footer className='flex justify-center items-center mt-2 relative'>
      <div className="absolute left-5" onClick={() => setShowSettings(true)}>
        <CogWheel size='size-5'/>
      </div>
      <a href="https://github.com/haggqvist459/typescript_list_app" target='_blank' className='underline text-sm text-tertiary'>{translateText('footer', 'github', language)}</a>
      <Settings handleClose={() => setShowSettings(false)} isOpen={showSettings} />
    </footer>
  )
}

export default Footer