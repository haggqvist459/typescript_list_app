import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { LOCALSTORAGE_KEYS } from "@/shared/constants"
import { loadFromLocalStorage, saveToLocalStorage } from "@/shared/localStorage"


export const THEMES = ["azureish-white", "mint", "bubblegum", "lemon-yellow"] as const

export type Theme = typeof THEMES[number]

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

type ThemeProviderProps = {
  children: ReactNode
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const isTheme = (value: string): value is Theme => THEMES.some(theme => theme === value)

const getInitialTheme = ():Theme =>{
 const storedTheme = loadFromLocalStorage<Theme>(LOCALSTORAGE_KEYS.THEME)
 if (storedTheme !== null && isTheme(storedTheme) ) {
  return storedTheme
 }
 return THEMES[0]
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)


  useEffect(() => {
    document.documentElement.dataset.theme = theme
    saveToLocalStorage(LOCALSTORAGE_KEYS.THEME, theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error(
      "useTheme must be used within a ThemeProvider"
    )
  }

  return context
}