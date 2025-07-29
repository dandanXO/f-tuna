'use client'
import { createContext, ReactNode, useContext } from 'react'

type TContext = {
  [k: string]: string
} | null
const LocaleContext = createContext<TContext>(null)

export const useLocale = () => {
  const content: TContext = useContext(LocaleContext)
  if (!content) {
    throw new Error('useContent must be used within a LocaleProvider')
  }
  return (
    k: string,
    placeholder?: { [k: string]: string | number } | undefined
  ) => {
    let text = content![k]
    if (placeholder && Object.keys(placeholder).length) {
      text = text.replace(/\{(\w+)\}/g, (match, key) => {
        if (placeholder[key] !== undefined) {
          return String(placeholder[key])
        }
        return match
      })
    }
    if (!text && process?.env?.NODE_ENV !== 'production') {
      text = `Locale key "${k}" not found`
    }
    return text
  }
}

type TProps = {
  lang: {
    [k: string]: string
  }
  children: ReactNode
}
export const LocaleProvider = (props: TProps) => {
  return (
    <LocaleContext.Provider value={props.lang}>
      {props.children}
    </LocaleContext.Provider>
  )
}

type TI18nProps = {
  k: string
  [k: string]: string | number
}

export const Locale = ({ k, ...placeholder }: TI18nProps) => {
  const t = useLocale()
  return t(k, placeholder)
}
