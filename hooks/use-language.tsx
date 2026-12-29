"use client"

import { createContext, useContext, useEffect, useState } from "react"
import data from "@/lib/data.json"

type Language = "en" | "es"
type Content = typeof data.en

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  content: Content
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  content: data.es,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Spanish is the default so the exported HTML already includes the text
  const [language, setLang] = useState<Language>("es")
  const content = data[language] as Content

  useEffect(() => {
    const stored = localStorage.getItem("language")
    if (stored === "es" || stored === "en") setLang(stored)
    else if (navigator.language.split("-")[0] !== "es") setLang("en")
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (lang: Language) => {
    localStorage.setItem("language", lang)
    setLang(lang)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)