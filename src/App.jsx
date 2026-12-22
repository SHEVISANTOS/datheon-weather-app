import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import WeatherCard from './components/WeatherCard.jsx'
import Spinner from './components/Spinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'
import RecentSearches from './components/RecentSearches.jsx'
import Forecast from './components/Forecast.jsx'
import { getCityWeather } from './services/weatherApi.js'
import { getWeatherMood } from './utils/weatherMood.js'
import useLocalStorage from './hooks/useLocalStorage.js'
import {
  makeRecentItem,
  addRecentCity,
  removeRecentCity,
  isValidRecentItem,
} from './utils/recentCities.js'
import './App.css'

function App() {
  // 'C' or 'F'. Only changes how numbers are shown, so no new request is needed.
  // Saved in the browser, so the choice is still there next visit.
  const [savedUnit, setUnit] = useLocalStorage('weather-unit', 'C')
  // Anything other than 'F' (e.g. a hand-edited value) counts as 'C'
  const unit = savedUnit === 'F' ? 'F' : 'C'
  // The last city that was found ('' = none). Saved only after a successful
  // search, so a typo is never remembered.
  const [savedCity, setSavedCity] = useLocalStorage('weather-last-city', '')
  // Up to 5 cities that were found, newest first (see utils/recentCities.js)
  const [savedRecent, setSavedRecent] = useLocalStorage('weather-recent', [])
  // Skip anything broken in storage (derived, not stored separately)
  const recentCities = savedRecent.filter(isValidRecentItem)
  // The text in the search box. Lives here so a chip click can fill it in.
  // On start it shows the remembered city, using the chip's tidy label if
  // there is one ("London, CA" instead of "London,CA").
  const [searchText, setSearchText] = useState(() => {
    const match = recentCities.find((item) => item.query === savedCity)
    if (match) {
      return match.label
    }
    return savedCity
  })

  // status is one of: 'idle' (nothing searched yet), 'loading', 'success', 'error'.
  // With a remembered city we start in 'loading', because the effect below
  // fetches it straight away.
  const [status, setStatus] = useState(savedCity !== '' ? 'loading' : 'idle')
  const [weather, setWeather] = useState(null)
  // The next 5 days, already grouped (see utils/groupForecast.js)
  const [forecastDays, setForecastDays] = useState([])
  // error is null, or { type, message } when a search fails
  const [error, setError] = useState(null)
  // Remembered so the "Try again" button can repeat the search
  const [lastCity, setLastCity] = useState(savedCity)

  // Show a successful result and remember the city for next time
  function showWeather(city, result) {
    setWeather(result.current)
    setForecastDays(result.forecastDays)
    setStatus('success')
    setSavedCity(city)
    setSavedRecent(addRecentCity(recentCities, makeRecentItem(result.current)))
  }

  // Show an error box. Errors from weatherApi.js have a type;
  // anything unexpected counts as 'other'.
  function showError(caughtError) {
    let type = 'other'
    if (caughtError.type) {
      type = caughtError.type
    }
    setError({ type: type, message: caughtError.message })
    setStatus('error')
  }

  // A new search from the search bar (or the Try again button)
  async function handleSearch(city) {
    setLastCity(city)
    setStatus('loading')
    setError(null)

    try {
      const result = await getCityWeather(city)
      showWeather(city, result)
    } catch (caughtError) {
      showError(caughtError)
    }
  }

  // When the app opens, load the weather for the remembered city (if any).
  // status already starts as 'loading' (see above), so we only fetch here.
  // The empty list [] means: run once, after the first render.
  // Note: in `npm run dev`, React's StrictMode runs this twice on purpose to
  // help find bugs, so you will see two requests. The live site runs it once.
  useEffect(() => {
    if (savedCity === '') {
      return
    }
    getCityWeather(savedCity)
      .then((result) => showWeather(savedCity, result))
      .catch(showError)
    // We only want this on start-up, not every time savedCity changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleRetry() {
    handleSearch(lastCity)
  }

  // A recent-search chip was clicked: show its name in the box and search it
  function handleRecentSelect(item) {
    setSearchText(item.label)
    handleSearch(item.query)
  }

  function handleRecentRemove(query) {
    setSavedRecent(removeRecentCity(recentCities, query))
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
          <SearchBar
            city={searchText}
            onCityChange={setSearchText}
            onSearch={handleSearch}
            isLoading={status === 'loading'}
          />
          <RecentSearches
            cities={recentCities}
            onSelect={handleRecentSelect}
            onRemove={handleRecentRemove}
            isLoading={status === 'loading'}
          />
        </section>

        <section className="panel" aria-live="polite">
          {status === 'idle' && (
            <p className="placeholder-text">Search a city to see its weather.</p>
          )}

          {status === 'loading' && <Spinner />}

          {status === 'error' && (
            <ErrorMessage type={error.type} message={error.message} onRetry={handleRetry} />
          )}

          {status === 'success' && (
            <WeatherCard weather={weather} unit={unit} onUnitChange={setUnit} />
          )}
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
