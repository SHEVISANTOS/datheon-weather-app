import './ErrorMessage.css'

// A short heading for each kind of error from weatherApi.js
const TITLES = {
  'not-found': 'City not found',
  network: 'No connection',
  'api-key': 'Service not available',
  other: 'Something went wrong',
}

function ErrorMessage({ type, message, onRetry }) {
  const title = TITLES[type] || TITLES.other

  // Searching again can help after a network or server problem,
  // but not when the city name is wrong or the key is not working yet.
  const canRetry = type === 'network' || type === 'other'

  return (
    <div className="error-box" role="alert">
      <svg className="error-icon" viewBox="0 0 24 24" aria-hidden="true">
        {/* Warning triangle */}
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>

      <div className="error-content">
        <p className="error-title">{title}</p>
        <p className="error-text">{message}</p>

        {canRetry && (
          <button type="button" className="retry-button" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorMessage
