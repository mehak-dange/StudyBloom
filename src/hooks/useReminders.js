import { useCallback, useMemo, useEffect } from "react"
import { useSyncedUserState } from "./useSyncedUserState"

const CATEGORIES = [
  { name: "DSA", emoji: "🌳", color: "#ff8fab" },
  { name: "Java", emoji: "☕", color: "#90caf9" },
  { name: "English Practice", emoji: "🗣️", color: "#fbbf24" },
  { name: "Aptitude", emoji: "🧠", color: "#10b981" },
  { name: "Reading", emoji: "📚", color: "#8b5cf6" },
  { name: "Hackathons", emoji: "🏆", color: "#ec4899" },
  { name: "Weekly Goals", emoji: "🎯", color: "#6366f1" },
  { name: "Exams / Internals", emoji: "📝", color: "#f59e0b" },
]

const PRIORITIES = {
  Low: { label: "Low", color: "#90caf9", bgColor: "#e3f2fd" },
  Medium: { label: "Medium", color: "#fbbf24", bgColor: "#fef3c7" },
  High: { label: "High", color: "#ff8fab", bgColor: "#ffe5ec" },
}

// Crash-proof date parsing helper
export function safeGetDate(dateStr, timeStr) {
  if (!dateStr) return new Date(0)
  try {
    const dStr = timeStr ? `${dateStr}T${timeStr}` : dateStr
    const d = new Date(dStr)
    return isNaN(d.getTime()) ? new Date(0) : d
  } catch (e) {
    return new Date(0)
  }
}

export function useReminders() {
  const [reminders, setReminders, hydrated] = useSyncedUserState("reminders", [])

  // Auto-seed default coach reminders if hydrated and reminders list is empty
  useEffect(() => {
    if (hydrated && (!reminders || reminders.length === 0)) {
      const todayStr = new Date().toISOString().split("T")[0]
      const defaultReminders = [
        {
          id: "seed-dsa",
          title: "Good Morning 🌞 Time for DSA Practice",
          description: "Let's crack some coding problems! Trees and Graphs await.",
          date: todayStr,
          time: "09:00",
          priority: "High",
          category: "DSA",
          repeat: "daily",
          completed: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: "seed-java",
          title: "Practice Java for 30 mins ☕",
          description: "Keep coding in Java. Work on multithreading or collections.",
          date: todayStr,
          time: "14:00",
          priority: "Medium",
          category: "Java",
          repeat: "daily",
          completed: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: "seed-hackathon",
          title: "Hackathon work pending today 🏆",
          description: "Don't miss the deadline. Work on UI design or backend APIs.",
          date: todayStr,
          time: "18:00",
          priority: "High",
          category: "Hackathons",
          repeat: "daily",
          completed: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: "seed-english",
          title: "Practice English speaking today 🗣️",
          description: "Spend 15 mins speaking, reading aloud, or writing to improve fluency.",
          date: todayStr,
          time: "20:00",
          priority: "Medium",
          category: "English Practice",
          repeat: "daily",
          completed: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: "seed-reading",
          title: "Read your book before sleep 📚",
          description: "Read 10 pages of your current book to wind down.",
          date: todayStr,
          time: "21:30",
          priority: "Low",
          category: "Reading",
          repeat: "daily",
          completed: false,
          createdAt: new Date().toISOString(),
        },
      ]
      setReminders(defaultReminders)
    }
  }, [hydrated, reminders, setReminders])

  // Add reminder
  const addReminder = useCallback(
    ({ title, description, date, time, priority = "Medium", category = "DSA", repeat = "none" }) => {
      const newReminder = {
        id: Date.now().toString(),
        title,
        description: description || "",
        date: date || new Date().toISOString().split("T")[0],
        time: time || "09:00",
        priority,
        category,
        repeat,
        completed: false,
        createdAt: new Date().toISOString(),
      }
      setReminders((prev) => {
        const list = Array.isArray(prev) ? prev : []
        return [newReminder, ...list]
      })
      return newReminder
    },
    [setReminders]
  )

  // Update reminder
  const updateReminder = useCallback(
    (id, updates) => {
      setReminders((prev) =>
        (Array.isArray(prev) ? prev : []).map((r) =>
          r.id === id ? { ...r, ...updates } : r
        )
      )
    },
    [setReminders]
  )

  // Delete reminder
  const deleteReminder = useCallback(
    (id) => {
      setReminders((prev) =>
        (Array.isArray(prev) ? prev : []).filter((r) => r.id !== id)
      )
    },
    [setReminders]
  )

  // Toggle completed
  const toggleCompleted = useCallback(
    (id) => {
      setReminders((prev) =>
        (Array.isArray(prev) ? prev : []).map((r) =>
          r.id === id ? { ...r, completed: !r.completed } : r
        )
      )
    },
    [setReminders]
  )

  // Safe reminders array
  const safeReminders = useMemo(
    () => (Array.isArray(reminders) ? reminders : []),
    [reminders]
  )

  const computed = useMemo(() => {
    const now = new Date()
    const todayDateStr = new Date().toLocaleDateString()

    const upcoming = []
    const overdue = []
    const today_reminders = []
    const completed_reminders = []

    safeReminders.forEach((r) => {
      if (r.completed) {
        completed_reminders.push(r)
        return
      }

      const reminderDate = safeGetDate(r.date, "")
      const reminderDateTime = safeGetDate(r.date, r.time)

      if (reminderDate.toLocaleDateString() === todayDateStr) {
        today_reminders.push(r)
      } else if (reminderDateTime < now && reminderDateTime.getTime() !== 0) {
        overdue.push(r)
      } else {
        upcoming.push(r)
      }
    })

    // Crash-proof sorting
    upcoming.sort((a, b) => safeGetDate(a.date, a.time) - safeGetDate(b.date, b.time))
    today_reminders.sort((a, b) => safeGetDate(a.date, a.time) - safeGetDate(b.date, b.time))
    overdue.sort((a, b) => safeGetDate(b.date, b.time) - safeGetDate(a.date, a.time))

    return {
      all: safeReminders,
      upcoming,
      overdue,
      today: today_reminders,
      completed: completed_reminders,
      total: safeReminders.length,
      totalCompleted: completed_reminders.length,
    }
  }, [safeReminders])

  return {
    reminders: safeReminders,
    hydrated,
    addReminder,
    updateReminder,
    deleteReminder,
    toggleCompleted,
    computed,
    CATEGORIES,
    PRIORITIES,
  }
}