// Import React tools we need
import { createContext, useContext, useEffect, useState } from 'react'

// 🧠 Create the Theme Context (this will hold our theme state)
const ThemeContext = createContext()

// 🎯 Custom hook to use theme anywhere in our app
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// 🌙 Theme Provider Component (wraps our entire app)
export const ThemeProvider = ({ children }) => {
  // 💾 Check if user has a saved theme preference, otherwise use 'light'
  const [theme, setTheme] = useState(() => {
    // Try to get saved theme from browser storage
    const savedTheme = localStorage.getItem('portfolio-theme')
    // If no saved theme, check if user prefers dark mode by default
    if (!savedTheme) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return savedTheme
  })

  // 🔄 Function to toggle between light and dark mode
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    // Save the new theme preference
    localStorage.setItem('portfolio-theme', newTheme)
  }

  // 🎨 Apply theme to HTML element whenever theme changes
  useEffect(() => {
    const root = window.document.documentElement
    // Remove previous theme class
    root.classList.remove('light', 'dark')
    // Add current theme class
    root.classList.add(theme)
  }, [theme]) // This runs whenever 'theme' changes

  // 📦 Provide theme data and functions to all child components
  const value = {
    theme,           // Current theme ('light' or 'dark')
    toggleTheme,     // Function to switch themes
    isDark: theme === 'dark'  // Boolean for easy checking
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}