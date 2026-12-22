import { useState, useEffect } from 'react'

// Reads a saved value. Falls back to initialValue when nothing is saved yet,
// or when the saved text is broken (for example, edited by hand).
function readSavedValue(key, initialValue) {
  try {
    const savedText = localStorage.getItem(key)
    if (savedText === null) {
      return initialValue
    }

    const savedValue = JSON.parse(savedText)

    // Expecting a list but found something else? Start fresh.
    if (Array.isArray(initialValue) && !Array.isArray(savedValue)) {
      return initialValue
    }

    // Expecting text but found a number or an object? Start fresh.
    if (typeof savedValue !== typeof initialValue) {
      return initialValue
    }

    return savedValue
  } catch {
    // JSON.parse throws on broken text, and localStorage can be blocked
    return initialValue
  }
}

// Works like useState, but also remembers the value in the browser,
// so it survives a page refresh.
//
//   const [unit, setUnit] = useLocalStorage('weather-unit', 'C')
function useLocalStorage(key, initialValue) {
  // The arrow function makes React read localStorage only on the first render
  const [value, setValue] = useState(() => readSavedValue(key, initialValue))

  // Save every time the value changes. localStorage only stores text,
  // so the value is turned into JSON first.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked (some private browsing modes):
      // the app keeps working, it just will not remember.
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
