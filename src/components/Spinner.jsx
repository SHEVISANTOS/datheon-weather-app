import './Spinner.css'

function Spinner() {
  return (
    // role="status" lets screen readers announce the loading text
    <div className="spinner-wrapper" role="status">
      <span className="spinner" aria-hidden="true"></span>
      <p className="spinner-text">Loading weather…</p>
    </div>
  )
}

export default Spinner
