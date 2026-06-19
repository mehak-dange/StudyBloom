import { useCallback } from "react"
import { useSyncedUserState } from "./useSyncedUserState"

// Each notification: { id, type, title, message, timestamp, read }
// Types: "streak" | "achievement" | "reminder" | "goal" | "milestone"

export function useNotifications() {
  const [notifications, setNotifications] = useSyncedUserState("notifications", [])

  // Add a new notification — functional updater prevents stale closure issues
  const addNotification = useCallback(({ type = "reminder", title, message }) => {
    const newNotif = {
      id: Date.now().toString(),
      type,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    }
    setNotifications((prev) => {
      const list = Array.isArray(prev) ? prev : []
      // Prevent duplicates: don't add the same title+message within 10 minutes
      const tenMinutesAgo = Date.now() - 10 * 60 * 1000
      const isDuplicate = list.some(
        (n) =>
          n.title === title &&
          n.message === message &&
          new Date(n.timestamp).getTime() > tenMinutesAgo
      )
      if (isDuplicate) return list
      // Keep max 30 notifications — drop oldest
      return [newNotif, ...list].slice(0, 30)
    })
  }, [setNotifications])

  // Mark all as read
  const markAllRead = useCallback(() => {
    setNotifications((prev) =>
      (Array.isArray(prev) ? prev : []).map((n) => ({ ...n, read: true }))
    )
  }, [setNotifications])

  // Delete a single notification
  const deleteNotification = useCallback((id) => {
    setNotifications((prev) =>
      (Array.isArray(prev) ? prev : []).filter((n) => n.id !== id)
    )
  }, [setNotifications])

  // Clear all
  const clearAll = useCallback(() => {
    setNotifications([])
  }, [setNotifications])

  const unreadCount = (Array.isArray(notifications) ? notifications : [])
    .filter((n) => !n.read).length

  return {
    notifications: Array.isArray(notifications) ? notifications : [],
    unreadCount,
    addNotification,
    markAllRead,
    deleteNotification,
    clearAll,
  }
}

// Emoji map for notification types
export function notifEmoji(type) {
  switch (type) {
    case "streak":      return "🔥"
    case "achievement": return "🏆"
    case "milestone":   return "💎"
    case "goal":        return "🌿"
    case "reminder":    return "📚"
    default:            return "✨"
  }
}

// Human-readable relative time
export function timeAgo(isoString) {
  const diff = Date.now() - new Date(isoString).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1)  return "just now"
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24)  return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}