// The API always gives us metric values (°C and metres per second).
// These helpers convert them for display when the user picks °F.
// unit is 'C' or 'F'.

// A whole-number temperature in the chosen unit: 24.6°C -> 25 or 76
export function convertTemp(celsius, unit) {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32)
  }
  return Math.round(celsius)
}

// Wind as text: km/h with °C, mph with °F (the usual pairing)
export function formatWind(metresPerSecond, unit) {
  if (unit === 'F') {
    return Math.round(metresPerSecond * 2.237) + ' mph'
  }
  return Math.round(metresPerSecond * 3.6) + ' km/h'
}
