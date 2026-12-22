import { useState } from 'react'
import './SearchBar.css'

// The text in the box (city) is owned by App, so App can fill it in
// when a recent-search chip is clicked. This component only shows it.
function SearchBar({ city, onCityChange, onSearch, isLoading }) {
  const [error, setError] = useState('')

  // A form submit happens on both Enter and a button click
  function handleSubmit(event) {
    event.preventDefault()

    const trimmedCity = city.trim()
    if (trimmedCity === '') {
      setError('Please type a city name')
      return
    }

    setError('')
    onSearch(trimmedCity)
  }

  function handleChange(event) {
    onCityChange(event.target.value)
    // Hide the hint as soon as the user starts typing again
    if (error !== '') {
      setError('')
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} noValidate role="search">
      <label htmlFor="city-input" className="visually-hidden">
        City name
      </label>

      <div className="search-row">
        <input
          id="city-input"
          type="text"
          value={city}
          onChange={handleChange}
          placeholder="Search a city, e.g. Mwanza"
          autoComplete="off"
          aria-invalid={error !== ''}
          aria-describedby={error !== '' ? 'city-error' : undefined}
        />
        {/* Disabled while loading, so a double click cannot send two requests */}
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Searching…' : 'Search'}
        </button>
      </div>

      {error !== '' && (
        <p id="city-error" className="search-error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

export default SearchBar
