import ThemeToggle from './ThemeToggle.jsx'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div>
          <h1 className="header-title">
            Weather<span className="title-dot">.</span>
          </h1>
          <p className="header-subtitle">Current weather and 5-day forecast for any city</p>
        </div>

        <ThemeToggle />
      </div>
    </header>
  )
}

export default Header
