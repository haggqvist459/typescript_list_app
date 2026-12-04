import { Close } from "@/components"
import { useLanguage, LANGUAGES } from "@/contexts/LanguageContext"
import { Theme, THEMES, useTheme } from "@/contexts/ThemeContext"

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

  const handleLanguageSelect = () => {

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
          <h2 className="text-lg font-bold mb-4">Select Theme</h2>
          <div onClick={handleClose}>
            <Close />
          </div>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-2 w-full">
          <button
            className="py-2 w-full rounded font-medium bg-azureish-white text-tertiary"
            onClick={() => handleThemeSelect(THEMES[0])}
          >
            Azureish White
          </button>
          <button
            className="py-2 w-full rounded font-medium bg-mint text-tertiary"
            onClick={() => handleThemeSelect(THEMES[1])}
          >
            Mint
          </button>
          <button
            className="py-2 w-full rounded font-medium bg-bubblegum text-tertiary"
            onClick={() => handleThemeSelect(THEMES[2])}
          >
            Bubblegum
          </button>
          <button
            className="py-2 w-full rounded font-medium bg-lemon-yellow text-tertiary"
            onClick={() => handleThemeSelect(THEMES[3])}
          >
            Lemon Yellow
          </button>
        </div>
        <h2 className="text-lg font-bold mb-4">Select Language</h2>
        <div className="mb-4 grid grid-cols-2 gap-2 w-full">
          {Object.values(LANGUAGES).map(({ code, label }) => (
            <button
              key={code}
              onClick={() => {
                setLanguage(code)
                handleClose()
              }}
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