import { createContext, useContext, useState, ReactNode, useEffect } from "react"
import { loadFromLocalStorage, saveToLocalStorage } from "@/shared/localStorage"
import { LOCALSTORAGE_KEYS } from "@/shared/constants"

export const LANGUAGES = {
  en: { code: 'en', label: 'English' },
  sv: { code: 'sv', label: 'Svenska' }
} as const

export type Language = keyof typeof LANGUAGES


type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

const isLanguage = (value: string): value is Language => value in LANGUAGES

const getInitialLanguage = (): Language => {
  const storedLanguage = loadFromLocalStorage<Language>(LOCALSTORAGE_KEYS.LANGUAGE_OPTION)
  if (storedLanguage !== null && isLanguage(storedLanguage)) {
    return LANGUAGES[storedLanguage].code
  }
  return LANGUAGES.sv.code
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(getInitialLanguage())

  useEffect(() => {
    saveToLocalStorage(LOCALSTORAGE_KEYS.LANGUAGE_OPTION, language)
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}