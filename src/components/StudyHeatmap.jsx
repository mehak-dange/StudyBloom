import { useMemo } from "react"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { useTheme } from "../context/ThemeContext"

// Generates a 12-week (84-day) GitHub-style heatmap from plannerProgressHistory.
// Each cell = one day. Color intensity = tasks completed that day (0–4 levels).
// Uses only existing Firestore data — no new keys.

function getIntensityClass(count, darkMode) {
  if (count === 0) return darkMode ? "bg-[#2a243d]" : "bg-[#f0f0f0]"
  if (count <= 2)  return "bg-[#ffc8d8]"
  if (count <= 5)  return "bg-[#ff8fab]"
  if (count <= 8)  return "bg-[#ff5580]"
  return "bg-[#cc2255]"
}

function formatDate(date) {
  return date.toLocaleDateString()
}

export default function StudyHeatmap() {
  const { darkMode } = useTheme()
  const [plannerHistory] = useSyncedUserState("plannerProgressHistory", {})

  // Build 84 days of data (12 weeks) ending today
  const { weeks, totalDays, activeDays, maxStreak } = useMemo(() => {
    const days = []
    const today = new Date()

    // Start from 83 days ago
    const start = new Date(today)
    start.setDate(start.getDate() - 83)

    // Pad start to previous Sunday for clean grid alignment
    const startDay = start.getDay() // 0=Sun
    start.setDate(start.getDate() - startDay)

    let currentStreak = 0
    let maxS = 0
    let active = 0

    for (let i = 0; i < 84; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      const key = formatDate(d)
      const count = Number(plannerHistory[key] || 0)
      if (count > 0) {
        active++
        currentStreak++
        maxS = Math.max(maxS, currentStreak)
      } else {
        currentStreak = 0
      }
      days.push({ date: d, key, count, isFuture: d > today })
    }

    // Group into 12 weeks of 7 days
    const w = []
    for (let i = 0; i < 84; i += 7) {
      w.push(days.slice(i, i + 7))
    }

    return { weeks: w, totalDays: 84, activeDays: active, maxStreak: maxS }
  }, [plannerHistory])

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

  // Get month labels for the top of the heatmap
  const monthLabels = useMemo(() => {
    const labels = []
    let lastMonth = -1
    weeks.forEach((week, wi) => {
      const month = week[0].date.getMonth()
      if (month !== lastMonth) {
        labels.push({ wi, label: months[month] })
        lastMonth = month
      }
    })
    return labels
  }, [weeks])

  return (
    <div className={`rounded-[30px] sm:rounded-[40px] p-5 sm:p-8 border-2 shadow-md ${darkMode ? "bg-[#2a243d] border-[#3b3255]" : "bg-white border-[#ffd6de]"}`}>

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black">Study Heatmap 🗓</h2>
          <p className="opacity-60 text-sm mt-1">Your activity over the last 12 weeks</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-black text-[#ff8fab]">{activeDays}</p>
            <p className="text-xs opacity-60 font-bold">Active Days</p>
          </div>
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-black text-[#ff8fab]">{maxStreak}</p>
            <p className="text-xs opacity-60 font-bold">Best Streak</p>
          </div>
        </div>
      </div>

      {/* GRID — horizontally scrollable on narrow phones */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[320px]">

          {/* Month labels */}
          <div className="flex mb-1 ml-6">
            {weeks.map((_, wi) => {
              const label = monthLabels.find((m) => m.wi === wi)
              return (
                <div key={wi} className="flex-1 text-[9px] sm:text-[10px] font-bold opacity-50 text-center">
                  {label ? label.label : ""}
                </div>
              )
            })}
          </div>

          {/* Day grid */}
          <div className="flex gap-1">
            {/* Day-of-week labels */}
            <div className="flex flex-col gap-1 mr-1">
              {["S","M","T","W","T","F","S"].map((d, i) => (
                <div key={i} className="w-4 h-3 sm:h-3.5 text-[8px] sm:text-[9px] opacity-40 font-bold flex items-center">
                  {i % 2 === 0 ? d : ""}
                </div>
              ))}
            </div>

            {/* Week columns */}
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1 flex-1">
                {week.map((day, di) => (
                  <div
                    key={di}
                    title={`${day.date.toDateString()}: ${day.count} tasks`}
                    className={`
                      w-full aspect-square rounded-sm sm:rounded
                      transition-all duration-200
                      ${day.isFuture ? "opacity-20" : ""}
                      ${getIntensityClass(day.count, darkMode)}
                    `}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] opacity-50">Less</span>
            {[0, 2, 5, 8, 10].map((n) => (
              <div
                key={n}
                className={`w-3 h-3 rounded-sm ${getIntensityClass(n, darkMode)}`}
              />
            ))}
            <span className="text-[10px] opacity-50">More</span>
          </div>
        </div>
      </div>
    </div>
  )
}