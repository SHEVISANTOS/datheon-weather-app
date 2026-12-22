// Pick one word that describes the weather, used to choose the page background.
// Returns: 'night', 'sunny', 'cloudy', 'rainy', 'stormy', 'snowy', 'misty' or 'default'.
export function getWeatherMood(weather) {
  // Nothing searched yet (or the search failed)
  if (!weather) {
    return 'default'
  }

  const condition = weather.weather[0]

  // The icon code ends in "n" at night in that city (e.g. "01n"),
  // so night wins over every other condition
  if (condition.icon.endsWith('n')) {
    return 'night'
  }

  // condition.main is the weather group, e.g. "Clear", "Rain", "Clouds"
  const group = condition.main

  if (group === 'Clear') {
    return 'sunny'
  }
  if (group === 'Clouds') {
    return 'cloudy'
  }
  if (group === 'Rain' || group === 'Drizzle') {
    return 'rainy'
  }
  if (group === 'Thunderstorm') {
    return 'stormy'
  }
  if (group === 'Snow') {
    return 'snowy'
  }

  // Everything else is in the "Atmosphere" group: Mist, Fog, Haze, Dust, Smoke...
  return 'misty'
}
