// Helper functions for date and formatting

/**
 * Get default due date (7 days from now)
 */
export const getDefaultDueDate = (): string => {
  const date = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  return date.toISOString().split("T")[0]
}

/**
 * Format date to readable format (short month, day)
 */
export const formatDate = (dateString: string, locale = "en-US"): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString(locale, { month: "short", day: "numeric" })
}

/**
 * Check if a date is in the past
 */
export const isDatePast = (dateString: string): boolean => {
  return new Date(dateString) < new Date()
}

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  return /^\S+@\S+\.\S+$/.test(email)
}
