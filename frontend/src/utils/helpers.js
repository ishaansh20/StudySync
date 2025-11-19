import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format date to readable string
 */
export function formatDate(date, format = "default") {
  const d = new Date(date);

  if (format === "default") {
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  if (format === "full") {
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  if (format === "time") {
    return d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return d.toLocaleDateString();
}

/**
 * Get greeting based on time
 */
export function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

/**
 * Calculate days until exam
 */
export function daysUntil(date) {
  const today = new Date();
  const target = new Date(date);
  const diffTime = target - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

/**
 * Format minutes to hours and minutes
 */
export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/**
 * Get difficulty color
 */
export function getDifficultyColor(difficulty) {
  const colors = {
    easy: "text-green-600 bg-green-100",
    medium: "text-yellow-600 bg-yellow-100",
    hard: "text-red-600 bg-red-100",
  };
  return colors[difficulty] || colors.medium;
}

/**
 * Get priority color
 */
export function getPriorityColor(priority) {
  const colors = {
    low: "text-blue-600 bg-blue-100",
    medium: "text-yellow-600 bg-yellow-100",
    high: "text-red-600 bg-red-100",
  };
  return colors[priority] || colors.medium;
}

/**
 * Truncate text
 */
export function truncate(text, length = 50) {
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
}

/**
 * Get initials from name
 */
export function getInitials(name) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value, total) {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Generate random color
 */
export function getRandomColor() {
  const colors = [
    "from-purple-500 to-purple-700",
    "from-pink-500 to-rose-600",
    "from-blue-500 to-cyan-600",
    "from-orange-500 to-red-600",
    "from-green-500 to-emerald-600",
    "from-indigo-500 to-blue-700",
    "from-yellow-500 to-orange-600",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}
