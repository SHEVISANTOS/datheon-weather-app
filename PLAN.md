# PLAN — Task 3: Weather App

Required: search any city; show temperature, condition with dynamic icon,
humidity, wind speed, pressure; 5-day temperature forecast; loading spinner;
friendly error for an invalid city; mobile responsive.

Suggested approach (Datheon): async fetch() with try/catch; background
gradient that changes for sunny, rainy and nighttime; forecast cards with
Array.map().

## Features

1. [x] Search bar (Enter key + button)
2. [x] Fetch current weather (`/data/2.5/weather`, `units=metric`)
3. [x] Current weather card: city, temp, condition, icon, humidity, wind, pressure
4. [x] Loading spinner while fetching
5. [x] Error message for invalid city or network failure
6. [ ] 5-day forecast from `/data/2.5/forecast` (3-hourly data grouped into one entry per day),
   shown as cards with `Array.map()`: day, icon, high / low temperature
7. [ ] Background gradient that changes with the condition: sunny, cloudy, rainy,
   snow/thunder, and nighttime (from the icon code ending in `n`)
8. [ ] °C / °F toggle
9. [ ] Remember the last searched city in localStorage
10. [ ] Extra: recent-search chips (last 5 cities, click to search again)

## Structure

```
src/
├── components/  SearchBar.jsx  WeatherCard.jsx  Forecast.jsx  Spinner.jsx  ErrorMessage.jsx
├── services/    weatherApi.js   (all API calls live here)
├── App.jsx
└── index.css
```

## API notes

- Key comes from `import.meta.env.VITE_WEATHER_API_KEY` (set in `.env`, never committed).
- Search by city name with `?q={city}`. OpenWeather marks this as deprecated
  but it still works; the Geocoding API is the long-term replacement.
- Icons: `https://openweathermap.org/img/wn/{icon}@2x.png`
- UI states: idle, loading, success, error.

## Test before each commit

- Search a real city (Mwanza, London) with Enter and with the button
- Search nonsense ("asdfgh") and an empty box
- Turn off the network and search (friendly error, no crash)
- Phone width of 360px, light and dark mode

## Deploy

- [ ] Push to GitHub (datheon-weather-app)
- [ ] Vercel: add `VITE_WEATHER_API_KEY` under Environment Variables, then redeploy
- [ ] Live link in README and repo About section
