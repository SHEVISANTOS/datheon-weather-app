// The forecast API sends 40 entries, one every 3 hours.
// This turns them into one summary per day: { date, dayName, min, max, icon, description }.

// Turn a time from the API into the city's own local time.
// dt is seconds since 1970 (UTC); timezone is the city's offset from UTC in seconds.
// The result is a Date we read with getUTC... methods, so the computer's own
// timezone does not get mixed in.
function toCityTime(dt, timezone) {
  return new Date((dt + timezone) * 1000)
}

// "2026-12-23" from a Date read in UTC
function toDateKey(date) {
  return date.toISOString().slice(0, 10)
}

// "Wed" from "2026-12-23"
function getDayName(dateKey) {
  const date = new Date(dateKey + 'T12:00:00Z')
  return date.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })
}

export function groupForecastByDay(forecastData) {
  const timezone = forecastData.city.timezone
  const nowInCity = toCityTime(Math.floor(Date.now() / 1000), timezone)
  const todayKey = toDateKey(nowInCity)

  // One object per date, in the order the dates appear
  const days = []

  for (const entry of forecastData.list) {
    const cityTime = toCityTime(entry.dt, timezone)
    const dateKey = toDateKey(cityTime)

    // Today is already shown in the big weather card
    if (dateKey === todayKey) {
      continue
    }

    // Find this date's summary, or start a new one
    let day = days.find((item) => item.date === dateKey)
    if (!day) {
      day = {
        date: dateKey,
        dayName: getDayName(dateKey),
        min: entry.main.temp_min,
        max: entry.main.temp_max,
        icon: entry.weather[0].icon,
        description: entry.weather[0].description,
        // How far this entry is from midday; the closest one gives the day's icon
        hoursFromMidday: Math.abs(cityTime.getUTCHours() - 12),
      }
      days.push(day)
    }

    // Keep the lowest and highest temperature of the day
    if (entry.main.temp_min < day.min) {
      day.min = entry.main.temp_min
    }
    if (entry.main.temp_max > day.max) {
      day.max = entry.main.temp_max
    }

    // An entry closer to midday describes the day better
    const hoursFromMidday = Math.abs(cityTime.getUTCHours() - 12)
    if (hoursFromMidday < day.hoursFromMidday) {
      day.hoursFromMidday = hoursFromMidday
      day.icon = entry.weather[0].icon
      day.description = entry.weather[0].description
    }
  }

  // The API covers about 5 days from now, so we show at most 5
  return days.slice(0, 5)
}
