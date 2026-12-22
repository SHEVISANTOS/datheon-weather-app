import { convertTemp } from '../utils/units.js'
import './ForecastDay.css'

function ForecastDay({ day, unit }) {
  // A day card should show the daytime icon, even if the closest entry
  // was at night (e.g. "10n" -> "10d")
  const dayIcon = day.icon.replace('n', 'd')
  const iconUrl = 'https://openweathermap.org/img/wn/' + dayIcon + '@2x.png'

  return (
    <li className="forecast-day">
      <p className="forecast-name">{day.dayName}</p>
      <img src={iconUrl} alt={day.description} width="56" height="56" />
      <p className="forecast-temps">
        <span className="forecast-max">{convertTemp(day.max, unit)}°</span>
        <span className="forecast-min">{convertTemp(day.min, unit)}°</span>
      </p>
    </li>
  )
}

export default ForecastDay
