import { useEffect, useState } from 'react'

const QUERY = '(prefers-color-scheme: dark)'

function getSystemDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia(QUERY).matches
}

/** 订阅系统明暗变化，供「跟随系统」模式使用。 */
export function useSystemDark() {
  const [systemDark, setSystemDark] = useState(getSystemDark)

  useEffect(() => {
    if (!window.matchMedia) return undefined
    const media = window.matchMedia(QUERY)
    const handleChange = (event) => setSystemDark(event.matches)
    setSystemDark(media.matches)
    if (media.addEventListener) {
      media.addEventListener('change', handleChange)
      return () => media.removeEventListener('change', handleChange)
    }
    media.addListener(handleChange)
    return () => media.removeListener(handleChange)
  }, [])

  return systemDark
}
