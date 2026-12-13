import { useEffect, useState } from 'react'
import {
  LuChevronDown,
  LuGlobe,
  LuMenu,
  LuMoon,
  LuSun,
  LuX,
} from 'react-icons/lu'
import { copy, type Language } from '@/app/content'

export function Header({
  language,
  onLanguage,
}: {
  language: Language
  onLanguage: (language: Language) => void
}) {
  const t = copy[language]
  const [active, setActive] = useState('projects')
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(true)

  useEffect(() => {
    setDark(localStorage.getItem('theme') !== 'light')
    function update() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      const current = Array.from(document.querySelectorAll('main section'))
        .reverse()
        .find((el) => el.getBoundingClientRect().top <= 120)
      const target = document.getElementById(location.hash.slice(1))
      const visibleTarget =
        target?.matches('main section') &&
        target.getBoundingClientRect().top >= 0
      setActive(
        atEnd
          ? visibleTarget && target
            ? target.id
            : 'contact'
          : (current?.id ?? 'projects'),
      )
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <header
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a className="logo" href="#projects" onClick={() => setOpen(false)}>
          Marcos Paulo Rodrigues <span>{t.role}</span>
        </a>
        <nav id="navigation" className={open ? 'expanded' : ''}>
          {Object.entries(t.nav).map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="preferences">
          <label>
            <LuGlobe />
            {language.toUpperCase()}
            <LuChevronDown />
            <select
              aria-label={t.language}
              value={language}
              onChange={(e) => onLanguage(e.target.value as Language)}
            >
              <option value="pt">Português</option>
              <option value="en">English</option>
            </select>
          </label>
          <button
            aria-label={dark ? t.light : t.dark}
            onClick={() => {
              localStorage.setItem('theme', dark ? 'light' : 'dark')
              setDark(!dark)
            }}
          >
            {dark ? <LuSun /> : <LuMoon />}
          </button>
          <button
            className="menu-toggle"
            aria-label="Menu"
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}
