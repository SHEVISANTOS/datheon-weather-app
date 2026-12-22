import ForecastDay from './ForecastDay.jsx'
import './Forecast.css'

function Forecast({ days, unit }) {
  return (
    <section className="forecast" aria-labelledby="forecast-title">
      <h2 id="forecast-title" className="forecast-title">
        5-day forecast
      </h2>

      {/* One card per day; key helps React keep track of each card */}
      <ul className="forecast-list">
        {days.map((day) => (
          <ForecastDay key={day.date} day={day} unit={unit} />
        ))}
      </ul>
    </section>
  )
}

export default Forecast
