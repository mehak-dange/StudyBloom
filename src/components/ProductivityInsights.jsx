import { useMemo } from "react"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { useTheme } from "../context/ThemeContext"

// All insights are computed from existing Firestore keys — no new data needed.

function InsightCard({ emoji, label, value, sub, color, darkMode }) {
  return (
    <div
      className={`rounded-[25px] sm:rounded-[30px] p-4 sm:p-6 border-2 ${darkMode ? "border-opacity-30" : ""}`}
      style={{ backgroundColor: color, borderColor: color }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className={`text-xs sm:text-sm font-bold opacity-60 ${darkMode ? "text-white" : ""}`}>{label}</p>
          <p className={`text-2xl sm:text-3xl font-black mt-1 leading-tight ${darkMode ? "text-white" : ""}`}>{value}</p>
          {sub && <p className={`text-xs opacity-50 mt-1 ${darkMode ? "text-white" : ""}`}>{sub}</p>}
        </div>
        <span className="text-2xl sm:text-3xl flex-shrink-0">{emoji}</span>
      </div>
    </div>
  )
}

export default function ProductivityInsights() {
  const { darkMode } = useTheme()

  const [projects]       = useSyncedUserState("projects", [])
  const [books]          = useSyncedUserState("books", [])
  const [hackathons]     = useSyncedUserState("hackathons", [])
  const [streak]         = useSyncedUserState("streak", 0)
  const [plannerHistory] = useSyncedUserState("plannerProgressHistory", {})
  const [weeklyHistory]  = useSyncedUserState("weeklyGoalHistory", {})
  const [dsaTopics]      = useSyncedUserState("dsaTopics", [])
  const [javaTopics]     = useSyncedUserState("javaTopics", [])

  const insights = useMemo(() => {
    const plannerEntries = Object.entries(plannerHistory || {})
    const weeklyEntries  = Object.entries(weeklyHistory || {})

    // Total planner tasks completed across all days
    const totalPlannerTasks = plannerEntries.reduce((a, [, v]) => a + Number(v), 0)

    // Most productive day of week
    const dayTotals = { Sun:0, Mon:0, Tue:0, Wed:0, Thu:0, Fri:0, Sat:0 }
    const dayNames  = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]
    plannerEntries.forEach(([dateStr, count]) => {
      const d = new Date(dateStr)
      if (!isNaN(d)) {
        dayTotals[dayNames[d.getDay()]] += Number(count)
      }
    })
    const mostProductiveDay = Object.entries(dayTotals)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || "—"

    // Weekly consistency: how many of the last 7 days had activity
    const last7 = Array.from({ length: 7 }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - i)
      return d.toLocaleDateString()
    })
    const activeLast7 = last7.filter((k) => Number(plannerHistory?.[k] || 0) > 0).length
    const consistency = `${activeLast7}/7 days`

    // Total study sessions (days with any planner activity)
    const totalSessions = plannerEntries.filter(([, v]) => Number(v) > 0).length

    // DSA completion
    const dsaCompleted  = (dsaTopics  || []).filter((t) => t.completed).length
    const dsaTotal      = (dsaTopics  || []).length
    const javaCompleted = (javaTopics || []).filter((t) => t.completed).length
    const javaTotal     = (javaTopics || []).length

    // Streak milestone text
    let streakMilestone = "Keep going! 💪"
    const s = Number(streak)
    if (s >= 100) streakMilestone = "Legend status! 👑"
    else if (s >= 30) streakMilestone = "Diamond streak! 💎"
    else if (s >= 7)  streakMilestone = "Week warrior! ⚡"
    else if (s >= 3)  streakMilestone = "On fire! 🔥"

    // Total weekly goals completed
    const totalGoals = weeklyEntries.reduce((a, [, v]) => a + Number(v), 0)

    return {
      totalPlannerTasks,
      mostProductiveDay,
      consistency,
      totalSessions,
      dsaCompleted,
      dsaTotal,
      javaCompleted,
      javaTotal,
      streakMilestone,
      totalGoals,
    }
  }, [plannerHistory, weeklyHistory, dsaTopics, javaTopics, streak])

  const cards = [
    {
      emoji: "📅",
      label: "Study Sessions",
      value: insights.totalSessions,
      sub: "Days with planner activity",
      color: darkMode ? "#3b3255" : "#fff0f6",
    },
    {
      emoji: "✅",
      label: "Planner Tasks Done",
      value: insights.totalPlannerTasks,
      sub: "Total tasks completed ever",
      color: darkMode ? "#2a3d2a" : "#e6fff2",
    },
    {
      emoji: "🌟",
      label: "Most Productive Day",
      value: insights.mostProductiveDay,
      sub: "Day with most tasks completed",
      color: darkMode ? "#3d3a2a" : "#fff9e6",
    },
    {
      emoji: "📊",
      label: "Weekly Consistency",
      value: insights.consistency,
      sub: "Active days this week",
      color: darkMode ? "#2a2d3d" : "#e5f4ff",
    },
    {
      emoji: "🔥",
      label: "Current Streak",
      value: `${streak} days`,
      sub: insights.streakMilestone,
      color: darkMode ? "#3d2a2a" : "#fff0e6",
    },
    {
      emoji: "📚",
      label: "Books Completed",
      value: books.length,
      sub: "Books in your library",
      color: darkMode ? "#2d2a3d" : "#efe7ff",
    },
    {
      emoji: "🚀",
      label: "Projects Built",
      value: projects.length,
      sub: "Portfolio projects",
      color: darkMode ? "#3d2a30" : "#ffe5ec",
    },
    {
      emoji: "🏆",
      label: "Hackathons",
      value: hackathons.length,
      sub: "Competitions participated",
      color: darkMode ? "#3d3520" : "#fff0cc",
    },
    {
      emoji: "💻",
      label: "DSA Progress",
      value: `${insights.dsaCompleted}/${insights.dsaTotal}`,
      sub: "Topics completed",
      color: darkMode ? "#202d3d" : "#e5f4ff",
    },
    {
      emoji: "☕",
      label: "Java Progress",
      value: `${insights.javaCompleted}/${insights.javaTotal}`,
      sub: "Topics completed",
      color: darkMode ? "#3d3520" : "#fff9e6",
    },
    {
      emoji: "🌿",
      label: "Weekly Goals",
      value: insights.totalGoals,
      sub: "Total goals completed ever",
      color: darkMode ? "#1e2d20" : "#e6fff2",
    },
    {
      emoji: "🏗",
      label: "Portfolio Score",
      value: projects.length + hackathons.length + books.length,
      sub: "Projects + Hackathons + Books",
      color: darkMode ? "#2a3d3d" : "#e5fffe",
    },
  ]

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-2xl sm:text-3xl font-black">Productivity Insights 🧠</h2>
        <p className="opacity-60 text-sm mt-1">Smart analysis of your study patterns ✨</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {cards.map((card, i) => (
          <InsightCard key={i} {...card} darkMode={darkMode} />
        ))}
      </div>
    </div>
  )
}