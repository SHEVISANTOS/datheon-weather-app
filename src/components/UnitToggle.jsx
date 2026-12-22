import './UnitToggle.css'

function UnitToggle({ unit, onChange }) {
  return (
    <div className="unit-toggle" role="group" aria-label="Temperature unit">
      {/* aria-pressed tells screen readers which button is switched on */}
      <button type="button" aria-pressed={unit === 'C'} onClick={() => onChange('C')}>
        °C
      </button>
      <button type="button" aria-pressed={unit === 'F'} onClick={() => onChange('F')}>
        °F
      </button>
    </div>
  )
}

export default UnitToggle
