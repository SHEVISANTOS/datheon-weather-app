import { useState, useEffect } from 'react'
import './ThemeToggle.css'

// Use the saved choice first; if there is none, follow the device setting.
function getStartingTheme() {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
  if (prefersLight) {
    return 'light'
  }
  return 'dark'
}

function ThemeToggle() {
  // Passing the function (not calling it) makes React run it only once
  const [theme, setTheme] = useState(getStartingTheme)

  // Every time the theme changes, put it on <html> so the CSS switches colours
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    let newTheme = 'dark'
    if (theme === 'dark') {
      newTheme = 'light'
    }
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  const isDark = theme === 'dark'
  const buttonLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={buttonLabel}
      title={buttonLabel}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          // Sun: shown in dark mode, click for light
          <>
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </>
        ) : (
          // Moon: shown in light mode, click for dark
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        )}
      </svg>
    </button>
  )
}

export default ThemeToggle
