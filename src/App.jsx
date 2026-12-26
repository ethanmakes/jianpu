import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SCHEMES, getScheme } from './data/index.js'
import { getHitMap, searchScheme } from './lib/shuangpin.js'
import {
  PREF_KEYS,
  loadPreferences,
  savePreference,
} from './lib/storage.js'
import {
  THEMES,
  applyThemeToDocument,
  resolveThemeId,
} from './lib/themes.js'
import { useSystemDark } from './lib/useSystemDark.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SearchBox from './components/SearchBox.jsx'
import KeyboardPage from './components/KeyboardPage.jsx'
import IndexPage from './components/IndexPage.jsx'
import DesktopPage from './components/DesktopPage.jsx'
import ThemeModal from './components/ThemeModal.jsx'

const SCHEME_IDS = SCHEMES.map((scheme) => scheme.id)

const IS_MAC =
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad|iPod/i.test(
    (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      '',
  )

export default function App() {
  const initial = useMemo(() => loadPreferences(SCHEME_IDS), [])

  const [page, setPage] = useState('keyboard')
  const [schemeId, setSchemeId] = useState(initial.schemeId)
  const [sortMode, setSortMode] = useState(initial.sortMode)
  const [mode, setMode] = useState(initial.mode)
  const [skinLight, setSkinLight] = useState(initial.skinLight)
  const [skinDark, setSkinDark] = useState(initial.skinDark)

  const [themeOpen, setThemeOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef(null)

  const systemDark = useSystemDark()
  const scheme = getScheme(schemeId)
  const activeThemeId = resolveThemeId(mode, skinLight, skinDark, systemDark)
  const theme = THEMES[activeThemeId]

  const searchResult = useMemo(() => searchScheme(scheme, query), [scheme, query])
  const hitMap = useMemo(() => getHitMap(searchResult), [searchResult])

  // 把偏好写回 localStorage；任何一项变化都立即记住。
  useEffect(() => savePreference(PREF_KEYS.scheme, schemeId), [schemeId])
  useEffect(() => savePreference(PREF_KEYS.sort, sortMode), [sortMode])
  useEffect(() => savePreference(PREF_KEYS.mode, mode), [mode])
  useEffect(() => savePreference(PREF_KEYS.skinLight, skinLight), [skinLight])
  useEffect(() => savePreference(PREF_KEYS.skinDark, skinDark), [skinDark])

  // 皮肤变化（含跟随系统时的系统切换）立即反映到 <html>。
  useEffect(() => {
    applyThemeToDocument(activeThemeId)
  }, [activeThemeId])

  // 全局快捷键：Cmd+K（macOS）/ Ctrl+K（Windows、Linux）在任何页面唤出搜索。
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault()
        setThemeOpen(false)
        setSearchOpen(true)
        window.setTimeout(() => {
          searchRef.current?.focus()
          searchRef.current?.select()
        }, 0)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleNavigate = useCallback(
    (nextPage, options = {}) => {
      setPage(nextPage)
      if (options.fromSearch || nextPage !== page) {
        setSearchOpen(false)
      }
      if (nextPage !== page) {
        try {
          window.scrollTo({ top: 0, behavior: 'auto' })
        } catch {
          // 测试环境可能没有实现 scrollTo，忽略即可。
        }
      }
    },
    [page],
  )

  const handlePickScheme = useCallback((nextSchemeId) => {
    setSchemeId(nextSchemeId)
  }, [])

  const handlePickSkin = useCallback((themeId) => {
    const target = THEMES[themeId]
    if (!target) return
    if (target.tone === 'light') {
      setSkinLight(themeId)
      setMode('light')
    } else {
      setSkinDark(themeId)
      setMode('dark')
    }
  }, [])

  const handleModeChange = useCallback((nextMode) => {
    setMode(nextMode)
  }, [])

  const handleOpenTheme = useCallback(() => {
    setSearchOpen(false)
    setThemeOpen(true)
  }, [])

  const handleCloseTheme = useCallback(() => setThemeOpen(false), [])

  const handleClearSearch = useCallback(() => {
    setQuery('')
    setSearchOpen(false)
  }, [])

  // 搜索框只有一份：键盘页放在页头，索引页放进顶部工具栏。
  const searchBox = (
    <SearchBox
      scheme={scheme}
      query={query}
      onQueryChange={setQuery}
      open={searchOpen}
      onOpenChange={setSearchOpen}
      result={searchResult}
      inputRef={searchRef}
      onShowOnKeyboard={() => handleNavigate('keyboard', { fromSearch: true })}
      onPickScheme={handlePickScheme}
      page={page}
      isMac={IS_MAC}
    />
  )

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>

      <Header
        page={page}
        onNavigate={handleNavigate}
        search={page === 'index' ? null : searchBox}
        onOpenTheme={handleOpenTheme}
        theme={theme}
        mode={mode}
      />

      <main id="main-content" className="page-main">
        {page === 'keyboard' ? (
          <KeyboardPage
            scheme={scheme}
            onPickScheme={handlePickScheme}
            hitMap={hitMap}
            searchResult={searchResult}
            onQueryChange={setQuery}
            onClearSearch={handleClearSearch}
          />
        ) : page === 'index' ? (
          <IndexPage
            scheme={scheme}
            onPickScheme={handlePickScheme}
            sortMode={sortMode}
            onSortChange={setSortMode}
            onNavigateKeyboard={() => handleNavigate('keyboard')}
            search={searchBox}
          />
        ) : (
          <DesktopPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer />

      <ThemeModal
        open={themeOpen}
        onClose={handleCloseTheme}
        mode={mode}
        onModeChange={handleModeChange}
        skinLight={skinLight}
        skinDark={skinDark}
        activeThemeId={activeThemeId}
        onPickSkin={handlePickSkin}
        systemDark={systemDark}
      />
    </div>
  )
}
