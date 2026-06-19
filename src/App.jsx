import { Routes, Route, Navigate } from "react-router-dom"
import { useEffect, useState, useRef } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./firebase"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import DailyPlanner from "./pages/DailyPlanner"
import FocusMode from "./pages/FocusMode"
import Profile from "./pages/Profile"
import Library from "./pages/Library"
import Projects from "./pages/Projects"
import Hackathons from "./pages/Hackathons"
import Aptitude from "./pages/Aptitude"
import SemesterRoadmap from "./pages/SemesterRoadmap"
import Documents from "./pages/Documents"
import WeeklyGoals from "./pages/WeeklyGoals"
import Analytics from "./pages/Analytics"
import DSA from "./pages/DSA"
import JavaTracker from "./pages/JavaTracker"
import ProfileAnalytics from "./pages/ProfileAnalytics"
import Reminders from "./pages/Reminders"

import { useReminders, safeGetDate } from "./hooks/useReminders"
import { useNotifications } from "./hooks/useNotifications"
import { useToast } from "./components/ToastProvider"
import { LocalNotifications } from "@capacitor/local-notifications"
import { Capacitor } from "@capacitor/core"

function GlobalNotificationManager() {
  const { reminders } = useReminders()
  const { addNotification } = useNotifications()
  const { addToast } = useToast()
  const notifiedRef = useRef(new Set())

  // Request browser & native permissions on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission()
    }
    if (Capacitor.isNativePlatform()) {
      LocalNotifications.requestPermissions().then((res) => {
        if (res.display === "granted") {
          // Set presentation options so notifications show up even when app is active
          LocalNotifications.registerActionTypes({ types: [] })
        }
      })
    }
  }, [])

  // Sync native scheduled notifications with reminders
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return

    const syncNativeNotifications = async () => {
      try {
        // Create standard channel
        await LocalNotifications.createChannel({
          id: "studybloom_reminders",
          name: "StudyBloom Reminders",
          description: "Notifications for study tasks and reminders",
          importance: 5, // high importance for alert/sound
          visibility: 1, // public
          sound: "default",
          vibration: true,
        })

        const pending = await LocalNotifications.getPending()
        const pendingIds = new Set(pending.notifications.map((n) => n.id))

        const now = new Date()
        const toSchedule = []
        const activeIds = new Set()

        reminders.forEach((r) => {
          if (r.completed) return

          const reminderDateTime = safeGetDate(r.date, r.time)
          const intId = parseInt(r.id.slice(-6)) || Math.floor(Math.random() * 100000)
          activeIds.add(intId)

          // If the scheduled time has passed and it is NOT a repeating reminder, skip it
          if (reminderDateTime <= now && (!r.repeat || r.repeat === "none")) {
            return
          }

          if (!pendingIds.has(intId)) {
            const notification = {
              id: intId,
              title: `StudyBloom: ${r.title}`,
              body: r.description || `Scheduled for ${r.time}`,
              channelId: "studybloom_reminders",
              extra: { reminderId: r.id },
              sound: "default",
            }

            if (r.repeat && r.repeat !== "none") {
              // For repeating notifications, adjust starting time if it already passed today
              let startAt = new Date(reminderDateTime)
              if (startAt <= now) {
                if (r.repeat === "daily") {
                  startAt.setDate(startAt.getDate() + 1)
                } else if (r.repeat === "weekly") {
                  startAt.setDate(startAt.getDate() + 7)
                }
              }
              notification.schedule = {
                at: startAt,
                repeats: true,
                every: r.repeat === "daily" ? "day" : "week",
              }
            } else {
              notification.schedule = { at: reminderDateTime }
            }

            toSchedule.push(notification)
          }
        })

        // Cancel notifications that are no longer active (deleted or completed)
        const toCancel = []
        pending.notifications.forEach((n) => {
          // Keep the test notification ID 999999 out of sync cancels
          if (n.id !== 999999 && !activeIds.has(n.id)) {
            toCancel.push({ id: n.id })
          }
        })

        if (toCancel.length > 0) {
          await LocalNotifications.cancel({ notifications: toCancel })
        }

        if (toSchedule.length > 0) {
          await LocalNotifications.schedule({ notifications: toSchedule })
        }
      } catch (err) {
        console.error("Error syncing native notifications:", err)
      }
    }

    syncNativeNotifications()
  }, [reminders])

  // Sync notifiedRef with the active reminders list
  useEffect(() => {
    for (const id of notifiedRef.current) {
      const r = reminders.find(rem => rem.id === id)
      if (!r || r.completed) {
        notifiedRef.current.delete(id)
      } else {
        const reminderDateTime = safeGetDate(r.date, r.time)
        if (reminderDateTime > new Date()) {
          notifiedRef.current.delete(id) // Clear so it triggers again if rescheduled to future
        }
      }
    }
  }, [reminders])

  // Reminder due checker interval (for in-app toasts/alerts when app is open)
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date()
      reminders.forEach((r) => {
        if (r.completed) return

        const reminderDateTime = safeGetDate(r.date, r.time)
        const diff = now - reminderDateTime // positive if date has passed

        // If it is due now (due within the last 2 minutes) and not yet notified
        if (diff >= 0 && diff < 120000 && !notifiedRef.current.has(r.id)) {
          notifiedRef.current.add(r.id)

          // 1. Browser Notification (if allowed and on web)
          if (!Capacitor.isNativePlatform() && "Notification" in window && Notification.permission === "granted") {
            new Notification(`StudyBloom: ${r.title}`, {
              body: r.description || `Due at ${r.time}`,
              icon: "/favicon.ico",
            })
          }

          // 2. In-App Toast
          addToast({
            type: "warning",
            title: `Reminder: ${r.title}`,
            message: r.description || `Due at ${r.time}`,
          })

          // 3. In-App Notification Center
          addNotification({
            type: "reminder",
            title: `Reminder: ${r.title}`,
            message: r.description || `Due at ${r.time}`,
          })
        }
      })
    }

    const interval = setInterval(checkReminders, 15000) // Check every 15s
    checkReminders()

    return () => clearInterval(interval)
  }, [reminders, addToast, addNotification])

  return null
}

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  function ProtectedRoute({ children }) {
    if (!user) {
      return <Navigate to="/login" />
    }
    return (
      <>
        <GlobalNotificationManager />
        {children}
      </>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-4xl font-black">
        Loading 🌸
      </div>
    )
  }

  return (
    <Routes>
      {/* AUTH */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* MAIN PAGES */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/planner" element={<ProtectedRoute><DailyPlanner /></ProtectedRoute>} />
      <Route path="/documents" element={<ProtectedRoute><Documents /></ProtectedRoute>} />
      <Route path="/focus" element={<ProtectedRoute><FocusMode /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/library" element={<ProtectedRoute><Library /></ProtectedRoute>} />
      <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
      <Route path="/hackathons" element={<ProtectedRoute><Hackathons /></ProtectedRoute>} />
      <Route path="/aptitude" element={<ProtectedRoute><Aptitude /></ProtectedRoute>} />
      <Route path="/roadmap" element={<ProtectedRoute><SemesterRoadmap /></ProtectedRoute>} />

      {/* REMINDERS */}
      <Route path="/reminders" element={<ProtectedRoute><Reminders /></ProtectedRoute>} />
      <Route path="/remainder" element={<ProtectedRoute><Navigate to="/reminders" replace /></ProtectedRoute>} />

      {/* NEW ROUTES */}
      <Route path="/weekly-goals" element={<ProtectedRoute><WeeklyGoals /></ProtectedRoute>} />
      <Route path="/weeklygoals" element={<ProtectedRoute><WeeklyGoals /></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
      <Route path="/weeklyanalytics" element={<ProtectedRoute><WeeklyGoals /></ProtectedRoute>} />
      <Route path="/profileanalytics" element={<ProtectedRoute><ProfileAnalytics /></ProtectedRoute>} />
      <Route path="/dsa" element={<ProtectedRoute><DSA /></ProtectedRoute>} />
      <Route path="/java" element={<ProtectedRoute><JavaTracker /></ProtectedRoute>} />

      {/* DEFAULT */}
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
    </Routes>
  )
}

export default App