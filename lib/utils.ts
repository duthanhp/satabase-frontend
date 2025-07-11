import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Utility function to normalize height display format
export function normalizeHeight(height: string | number): string {
  if (!height) return "—"

  const heightStr = String(height).trim()

  // If it's already in the correct format (contains both ' and ")
  if (heightStr.includes("'") && heightStr.includes('"')) {
    return heightStr
  }

  // Handle decimal format like "6.0" or "6.5"
  if (heightStr.includes(".")) {
    const [feet, decimal] = heightStr.split(".")
    const inches = Math.round(Number.parseFloat(`0.${decimal}`) * 12)
    return inches === 0 ? `${feet}'` : `${feet}'${inches}"`
  }

  // Handle dash format like "6-10"
  if (heightStr.includes("-")) {
    const [feet, inches] = heightStr.split("-")
    return inches === "0" ? `${feet}'` : `${feet}'${inches}"`
  }

  // Handle space format like "6 10"
  if (heightStr.includes(" ")) {
    const [feet, inches] = heightStr.split(" ")
    return inches === "0" ? `${feet}'` : `${feet}'${inches}"`
  }

  // Handle just feet (single number)
  if (/^\d+$/.test(heightStr)) {
    return `${heightStr}'`
  }

  // If we can't parse it, return as-is
  return heightStr
}

// Date formatting utilities
export function formatDate(dateString: string | Date): string {
  if (!dateString) return "—"

  try {
    const date = typeof dateString === "string" ? new Date(dateString) : dateString

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "Invalid Date"
    }

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch (error) {
    console.error("Error formatting date:", error)
    return "Invalid Date"
  }
}

export function formatDateTime(dateString: string | Date): string {
  if (!dateString) return "—"

  try {
    const date = typeof dateString === "string" ? new Date(dateString) : dateString

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "Invalid Date"
    }

    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  } catch (error) {
    console.error("Error formatting date time:", error)
    return "Invalid Date"
  }
}

export function formatRelativeDate(dateString: string | Date): string {
  if (!dateString) return "—"

  try {
    const date = typeof dateString === "string" ? new Date(dateString) : dateString

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "Invalid Date"
    }

    const now = new Date()
    const diffInMs = now.getTime() - date.getTime()
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))

    if (diffInDays === 0) {
      return "Today"
    } else if (diffInDays === 1) {
      return "Yesterday"
    } else if (diffInDays < 7) {
      return `${diffInDays} days ago`
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7)
      return `${weeks} week${weeks > 1 ? "s" : ""} ago`
    } else {
      return formatDate(date)
    }
  } catch (error) {
    console.error("Error formatting relative date:", error)
    return "Invalid Date"
  }
}

// Currency formatting
export function formatCurrency(amount: number): string {
  if (typeof amount !== "number" || isNaN(amount)) {
    return "$0.00"
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

// Number formatting
export function formatNumber(num: number): string {
  if (typeof num !== "number" || isNaN(num)) {
    return "0"
  }

  return new Intl.NumberFormat("en-US").format(num)
}

// Percentage formatting
export function formatPercentage(num: number, decimals = 1): string {
  if (typeof num !== "number" || isNaN(num)) {
    return "0%"
  }

  return `${(num * 100).toFixed(decimals)}%`
}

// Slug generation
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, "") // Remove leading/trailing hyphens
}

// Text truncation
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) {
    return text
  }

  return text.substring(0, maxLength).trim() + "..."
}
