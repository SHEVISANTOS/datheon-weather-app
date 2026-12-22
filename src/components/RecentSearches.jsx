import './RecentSearches.css'

function RecentSearches({ cities, onSelect, onRemove, isLoading }) {
  // Nothing searched yet: show nothing at all
  if (cities.length === 0) {
    return null
  }

  return (
    <div className="recent">
      <p className="recent-title" id="recent-title">
        Recent
      </p>

      <ul className="recent-list" aria-labelledby="recent-title">
        {cities.map((city) => (
          <li key={city.query} className="recent-chip">
            <button
              type="button"
              className="recent-search"
              onClick={() => onSelect(city)}
              disabled={isLoading}
            >
              {city.label}
            </button>
            <button
              type="button"
              className="recent-remove"
              onClick={() => onRemove(city.query)}
              aria-label={'Remove ' + city.label}
              title={'Remove ' + city.label}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RecentSearches
