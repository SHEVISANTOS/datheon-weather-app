import UnitToggle from './UnitToggle.jsx'
import { convertTemp, formatWind } from '../utils/units.js'
import './WeatherCard.css'

// "scattered clouds" -> "Scattered clouds"
function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function WeatherCard({ weather, unit, onUnitChange }) {
  // The API sends a list of conditions; the first one is the main one
  const condition = weather.weather[0]
  const iconUrl = 'https://openweathermap.org/img/wn/' + condition.icon + '@2x.png'
  // Night icons end in "n"; the moon is dark grey, so it gets a light circle
  let iconClass = 'weather-icon'
  if (condition.icon.endsWith('n')) {
    iconClass = 'weather-icon weather-icon-night'
  }

  // Converted for display; the data itself stays in °C (see utils/units.js)
  const temperature = convertTemp(weather.main.temp, unit)
  const feelsLike = convertTemp(weather.main.feels_like, unit)
  const wind = formatWind(weather.wind.speed, unit)

  return (
    <article className="weather-card">
      <div className="weather-header">
        <h2 className="weather-city">
          {weather.name}
          {weather.sys.country && <span className="weather-country">, {weather.sys.country}</span>}
        </h2>
        <UnitToggle unit={unit} onChange={onUnitChange} />
      </div>

      <div className="weather-main">
        <img
          className={iconClass}
          src={iconUrl}
          alt={condition.description}
          width="100"
          height="100"
        />

        <div>
          <p className="weather-temp">{temperature}°{unit}</p>
          <p className="weather-condition">{capitalize(condition.description)}</p>
          <p className="weather-feels">Feels like {feelsLike}°{unit}</p>
        </div>
      </div>

      <ul className="weather-details">
        <li className="detail">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {/* Water drop */}
            <path d="M12 2.7s-6 6.6-6 11.3a6 6 0 0 0 12 0c0-4.7-6-11.3-6-11.3z" />
          </svg>
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{weather.main.humidity}%</span>
        </li>

        <li className="detail">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {/* Wind lines */}
            <path d="M3 8h11a3 3 0 1 0-3-3" />
            <path d="M3 12h16a3 3 0 1 1-3 3" />
            <path d="M3 16h7" />
          </svg>
          <span className="detail-label">Wind</span>
          <span className="detail-value">{wind}</span>
        </li>

        <li className="detail">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {/* Gauge */}
            <path d="M4 18a8 8 0 1 1 16 0" />
            <path d="M12 18l4-5" />
          </svg>
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{weather.main.pressure} hPa</span>
        </li>
      </ul>
    </article>
  )
}

export default WeatherCard
