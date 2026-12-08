import { Close } from "@/components/icons"
import { useLanguage, LANGUAGES, Language } from "@/contexts/LanguageContext"
import { Theme, THEMES, useTheme } from "@/contexts/ThemeContext"
import { translateText } from "@/features/translation/translation"

type Props = {
  isOpen: boolean
  handleClose: () => void
}

const Settings = ({ isOpen, handleClose }: Props) => {
  const { setTheme } = useTheme()
  const { language, setLanguage } = useLanguage()

  const handleThemeSelect = (theme: Theme) => {
    setTheme(theme)
    handleClose()
  }

  const handleLanguageSelect = (language: Language) => {
    setLanguage(language)
    handleClose()
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      onClick={handleClose}
    >
      <div
        className="bg-neutral-50 p-6 rounded shadow-lg w-full max-w-md mx-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between">
          <h2 className="text-lg font-bold mb-4">{translateText('settings', 'selectTheme', language)}</h2>
          <div onClick={handleClose}>
            <Close />
          </div>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-2 w-full">
          <button
            className="py-2 w-full rounded font-medium bg-azureish-white text-tertiary"
            onClick={() => handleThemeSelect(THEMES[0])}
          >
            {translateText('settings', 'azureishWhite', language)}
          </button>
          <button
            className="py-2 w-full rounded font-medium bg-mint text-tertiary"
            onClick={() => handleThemeSelect(THEMES[1])}
          >
            {translateText('settings', 'mint', language)}
          </button>
          <button
            className="py-2 w-full rounded font-medium bg-bubblegum text-tertiary"
            onClick={() => handleThemeSelect(THEMES[2])}
          >
            {translateText('settings', 'bubblegum', language)}
          </button>
          <button
            className="py-2 w-full rounded font-medium bg-lemon-yellow text-tertiary"
            onClick={() => handleThemeSelect(THEMES[3])}
          >
            {translateText('settings', 'lemonYellow', language)}
          </button>
        </div>
        <h2 className="text-lg font-bold mb-4">{translateText('settings', 'selectLanguage', language)}</h2>
        <div className="mb-4 grid grid-cols-2 gap-2 w-full">
          {Object.values(LANGUAGES).map(({ code, label }) => (
            <button
              key={code}
              onClick={() => handleLanguageSelect(code)}
              className={`py-2 font-light text-primary-text ${language === code ? 'font-normal underline decoration-1' : ''}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Settings