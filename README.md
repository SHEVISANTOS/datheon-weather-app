# Weather App — Datheon Internship (Task 3)

A weather dashboard for any city in the world: current temperature, conditions with a matching icon, humidity, wind, pressure and a 5-day forecast. The page background changes with the weather (sunny, rainy, cloudy, night and more). Built with React + Vite and the OpenWeatherMap API as Task 3 of the Datheon Full Stack Web Development internship.

🔗 **Live demo:** _coming soon_

## Screenshots

| Desktop (dark, rainy) | Desktop (light, sunny) |
|---|---|
| ![Desktop dark mode, rainy London](docs/screenshots/desktop-dark.png) | ![Desktop light mode, sunny Dodoma](docs/screenshots/desktop-light.png) |

| Mobile (dark, night) | Mobile (light, °F) | City not found |
|---|---|---|
| <img src="docs/screenshots/mobile-dark.png" alt="Mobile dark mode at night in Tokyo" width="240"> | <img src="docs/screenshots/mobile-light.png" alt="Mobile light mode in Fahrenheit" width="240"> | <img src="docs/screenshots/error-state.png" alt="City not found error" width="240"> |

## Features

- **Search any city** with the Enter key or the Search button; an empty search shows a hint instead of calling the API
- **Current weather card**: city and country, temperature, "feels like", condition, humidity, wind speed and pressure
- **Dynamic weather icons** from OpenWeatherMap (day and night versions)
- **5-day forecast** built from the 3-hourly forecast data, one card per day with the high and low temperature
- **Background gradient that follows the weather**: sunny, cloudy, rainy, stormy, snowy, misty and nighttime
- **Loading spinner** while fetching; the Search button is disabled so a double click cannot send two requests
- **Friendly errors** for an unknown city, no internet connection, an API key problem or a busy server, with a "Try again" button where it helps
- **°C / °F toggle** that converts instantly without a new request (wind switches between km/h and mph)
- **Remembers your last city** and unit choice, so the weather loads straight away on your next visit
- **Recent-search chips**: your last 5 cities, one click to search again, × to remove — my extra feature
- **Dark / light mode**, keyboard-friendly, and mobile-first (checked at 360px, 768px and 1280px)

## Tech stack

React 19, Vite, plain CSS (CSS variables, Flexbox, Grid), Fetch API with async/await, OpenWeatherMap API, localStorage, Oxlint

No extra npm packages — the small icons are inline SVGs.

## Getting started

You need a free API key from [OpenWeatherMap](https://openweathermap.org/api). New keys can take a couple of hours to start working.

```bash
git clone https://github.com/SHEVISANTOS/datheon-weather-app.git
cd datheon-weather-app
npm install
cp .env.example .env
```

Open `.env` and put your key after the `=` (no quotes, no spaces):

```
VITE_WEATHER_API_KEY=your_key_here
```

Then start the app:

```bash
npm run dev
```

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # check the code with Oxlint
```

**Deploying:** add `VITE_WEATHER_API_KEY` under the project's Environment Variables on Vercel (or Netlify), then redeploy.

**About the key:** `.env` is in `.gitignore`, so the key never goes to GitHub. But Vite puts every `VITE_` variable into the browser code, so anyone using the live site could find it. For a demo on a free key that is fine; to hide it completely, the API calls would need to move to a small server function.

## Project structure

```
src/
├── components/   one component per file, each with its own CSS file
│                 (SearchBar, RecentSearches, WeatherCard, UnitToggle, Forecast,
│                  ForecastDay, Spinner, ErrorMessage, Header, ThemeToggle)
├── services/     weatherApi.js — the only file that talks to the API
├── utils/        groupForecast.js, weatherMood.js, units.js, recentCities.js
├── hooks/        useLocalStorage.js — useState that also saves to the browser
├── App.jsx       holds the state (status, weather, unit, recent cities)
└── index.css     colour variables (dark + light)
docs/screenshots/ images used in this README
```

## How it works

**One place for API calls.** `services/weatherApi.js` builds the URL, calls `fetch` with `async/await`, and checks `response.ok`. Every failure is turned into an `Error` with a `type` (`not-found`, `network`, `api-key` or `other`) and a friendly message, so the components never deal with status codes. `getCityWeather(city)` starts the current-weather and forecast requests at the same time with `Promise.all`, so one spinner covers both.

**Four UI states.** `App.jsx` keeps a `status` that is always one of `idle`, `loading`, `success` or `error`, and shows exactly one thing for each: the start message, the spinner, the weather, or the error box. This keeps the screen from ever showing old weather together with a new error.

**Grouping the forecast.** The forecast endpoint returns 40 entries, one every 3 hours. `utils/groupForecast.js` loops through them, puts each entry under its date, and keeps the lowest and highest temperature of each day. The icon for a day comes from the entry closest to midday. Today is skipped because the big card already shows it. The cards are then drawn with `days.map(...)`.

**Derived values.** The background mood, the °F numbers and the filtered recent list are worked out on every render from state, not stored separately. The weather data in state is always in °C; `utils/units.js` converts it only for display, which is why switching units needs no new request.

## Challenges and what I learned

**Forecast days must use the city's time zone, not mine.** The API gives times in UTC. If I grouped the entries by UTC date, a day in Tokyo (UTC+9) or New York (UTC−5) would be cut at the wrong hour. The forecast includes the city's offset from UTC in seconds, so `toCityTime()` adds it before reading the date. I tested the grouping with sample data for Mwanza (UTC+3) and New York (UTC−5) and compared every card with a count I did by hand.

**Loading the remembered city at start-up.** My first version called `setStatus('loading')` inside a `useEffect`, and the linter warned that setting state directly in an effect causes an extra render. I changed it so `status` *starts* as `'loading'` when a city is saved, and the effect only fetches and sets state later in `.then()`. In development React's StrictMode runs effects twice on purpose, so `npm run dev` shows two requests on reload; the production build sends one.

**Making the icons visible on every background.** OpenWeatherMap's icons are white and grey, so the white cloud almost disappeared on the white card in light mode, and the dark grey moon disappeared on the dark card at night. I gave the icon a circle behind it, with its colour in a CSS variable for each theme, and a light circle for night icons.

**Not remembering mistakes.** The last city and the recent chips are saved only after a successful search, so a typo like "Mwamza" never comes back on the next visit. Chips search with the city and country code (`London,CA`), so clicking one finds the same place again rather than a different city with the same name.

## Author

**Mbogo Kategile Zabron**

- Portfolio: [mbogo-datheon-portfolio-two.vercel.app](https://mbogo-datheon-portfolio-two.vercel.app/)
- GitHub: [SHEVISANTOS](https://github.com/SHEVISANTOS)
- LinkedIn: [shevi-santos](https://www.linkedin.com/in/shevi-santos-785895293/)
