import { useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import WeatherCard from './components/WeatherCard.jsx'
import Spinner from './components/Spinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'
import Forecast from './components/Forecast.jsx'
import { getCurrentWeather, getForecast } from './services/weatherApi.js'
import { groupForecastByDay } from './utils/groupForecast.js'
import { getWeatherMood } from './utils/weatherMood.js'
import './App.css'

function App() {
  // status is one of: 'idle' (nothing searched yet), 'loading', 'success', 'error'
  const [status, setStatus] = useState('idle')
  const [weather, setWeather] = useState(null)
  // The next 5 days, already grouped (see utils/groupForecast.js)
  const [forecastDays, setForecastDays] = useState([])
  // error is null, or { type, message } when a search fails
  const [error, setError] = useState(null)
  // 'C' or 'F'. Only changes how numbers are shown, so no new request is needed.
  const [unit, setUnit] = useState('C')
  // Remembered so the "Try again" button can repeat the search
  const [lastCity, setLastCity] = useState('')

  async function handleSearch(city) {
    setLastCity(city)
    setStatus('loading')
    setError(null)

    try {
      // Start both requests at the same time and wait until both have answered.
      // If either one fails, we jump to catch.
      const results = await Promise.all([getCurrentWeather(city), getForecast(city)])
      const currentData = results[0]
      const forecastData = results[1]

      setWeather(currentData)
      setForecastDays(groupForecastByDay(forecastData))
      setStatus('success')
    } catch (caughtError) {
      // Errors from weatherApi.js have a type; anything unexpected counts as 'other'
      let type = 'other'
      if (caughtError.type) {
        type = caughtError.type
      }
      setError({ type: type, message: caughtError.message })
      setStatus('error')
    }
  }

  function handleRetry() {
    handleSearch(lastCity)
  }

  // The background follows the weather. While a new search loads we keep the
  // old background (weather still holds the last result), so it does not flicker.
  let mood = 'default'
  if (status === 'success' || status === 'loading') {
    mood = getWeatherMood(weather)
  }

  return (
    <div className="app" data-mood={mood}>
      <Header />

      <main className="app-layout">
        <section className="panel" aria-label="Search">
          <SearchBar onSearch={handleSearch} isLoading={status === 'loading'} />
        </section>

        <section className="panel" aria-live="polite">
          {status === 'idle' && (
            <p className="placeholder-text">Search a city to see its weather.</p>
          )}

          {status === 'loading' && <Spinner />}

          {status === 'error' && (
            <ErrorMessage type={error.type} message={error.message} onRetry={handleRetry} />
          )}

          {status === 'success' && <WeatherCard weather={weather} unit={unit} onUnitChange={setUnit} />}
        </section>

        {status === 'success' && forecastDays.length > 0 && (
          <div className="panel">
            <Forecast days={forecastDays} unit={unit} />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
