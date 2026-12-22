// Helpers for the "recent searches" list.
// Each item looks like { query: 'Mwanza,TZ', label: 'Mwanza, TZ' }:
//   query is what we send to the API (city + country, so it finds the same place again)
//   label is what the chip shows
// These functions never change the list they get; they always return a new one.

export const MAX_RECENT = 5

// Build a recent item from the API's answer, using its tidy spelling
export function makeRecentItem(currentWeather) {
  const name = currentWeather.name
  const country = currentWeather.sys.country

  if (!country) {
    return { query: name, label: name }
  }
  return { query: name + ',' + country, label: name + ', ' + country }
}

// Put the city at the front. If it is already in the list, it moves instead of
// appearing twice. The list never grows past MAX_RECENT.
export function addRecentCity(list, newItem) {
  const others = list.filter(
    (item) => item.query.toLowerCase() !== newItem.query.toLowerCase(),
  )
  return [newItem, ...others].slice(0, MAX_RECENT)
}

export function removeRecentCity(list, query) {
  return list.filter((item) => item.query !== query)
}

// Saved data could be edited by hand; keep only items with the right shape
export function isValidRecentItem(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.query === 'string' &&
    typeof item.label === 'string'
  )
}
