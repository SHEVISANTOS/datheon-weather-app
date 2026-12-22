// All calls to the OpenWeatherMap API live in this file.

import { groupForecastByDay } from '../utils/groupForecast.js'

const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// Vite reads this from the .env file (never hard-code the key)
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

// Make an Error that also says what kind of problem it was.
// type is one of: 'not-found', 'network', 'api-key', 'other'
function createError(type, message) {
  const error = new Error(message)
  error.type = type
  return error
}

// Turn an HTTP status code into an error a user can understand
function createErrorFromStatus(status) {
  if (status === 404) {
    return createError('not-found', 'Check the spelling and try again.')
  }
  if (status === 401) {
    return createError(
      'api-key',
      'The weather service did not accept the API key. New keys can take a couple of hours to start working.',
    )
  }
  if (status === 429) {
    return createError('other', 'Too many searches right now. Please wait a minute and try again.')
  }
  return createError('other', 'The weather service had a problem. Please try again.')
}

// Shared steps for every call: build the URL, fetch, check for errors.
// endpoint is 'weather' (right now) or 'forecast' (next 5 days).
async function fetchWeatherData(endpoint, city) {
  if (!API_KEY) {
    throw createError('api-key', 'No API key found. Add VITE_WEATHER_API_KEY to your .env file.')
  }

  // encodeURIComponent makes names with spaces safe, e.g. "Dar es Salaam"
  const url =
    BASE_URL +
    '/' +
    endpoint +
    '?q=' +
    encodeURIComponent(city) +
    '&units=metric&appid=' +
    API_KEY

  let response
  try {
    // await pauses here until the server answers
    response = await fetch(url)
  } catch {
    // fetch only fails like this when the request could not be sent at all
    throw createError('network', 'Check your internet connection and try again.')
  }

  // response.ok is false for errors like 404 (city not found)
  if (!response.ok) {
    throw createErrorFromStatus(response.status)
  }

  const data = await response.json()
  return data
}

// The weather right now for one city, in °C
export function getCurrentWeather(city) {
  return fetchWeatherData('weather', city)
}

// The forecast for one city: 40 entries, one every 3 hours, for 5 days
export function getForecast(city) {
  return fetchWeatherData('forecast', city)
}

// Everything the app shows for one city, fetched together.
// Both requests start at the same time; if either fails, this throws.
// Returns { current, forecastDays }.
export async function getCityWeather(city) {
  const results = await Promise.all([getCurrentWeather(city), getForecast(city)])
  return {
    current: results[0],
    forecastDays: groupForecastByDay(results[1]),
  }
}
