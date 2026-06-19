import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { useTheme } from "../context/ThemeContext"

// Milestones with their reward labels
const MILESTONES = [
  { days: 3,   emoji: "🔥", label: "On Fire",        color: "#ffe8d6", border: "#fdba74" },
  { days: 7,   emoji: "⚡", label: "Week Warrior",   color: "#e5f4ff", border: "#93c5fd" },
  { days: 30,  emoji: "💎", label: "Diamond Streak", color: "#efe7ff", border: "#c084fc" },
  { days: 100, emoji: "👑", label: "Legend",         color: "#fff0cc", border: "#fbbf24" },
]

function getMilestoneStatus(streak) {
  const s = Number(streak)
  const reached = MILESTONES.filter((m) => s >= m.days)
  const next    = MILESTONES.find((m) => s < m.days)
  return { reached, next }
}

export default function StreakCard() {
  const { darkMode } = useTheme()
  const [streak]         = useSyncedUserState("streak", 0)
  const [lastActiveDate] = useSyncedUserState("lastActiveDate", "")

  const today      = new Date().toLocaleDateString()
  const yesterday  = new Date(Date.now() - 86400000).toLocaleDateString()
  const isActiveToday    = lastActiveDate === today
  const wasActiveYesterday = lastActiveDate === yesterday
  // Streak at risk: last activity was yesterday but nothing done today yet
  const streakAtRisk = wasActiveYesterday && !isActiveToday

  const { reached, next } = getMilestoneStatus(streak)

  // Progress to next milestone
  const nextTarget  = next?.days ?? MILESTONES[MILESTONES.length - 1].days
  const prevTarget  = reached.length > 0 ? reached[reached.length - 1].days : 0
  const progress    = Math.min(100, Math.round(
    ((Number(streak) - prevTarget) / (nextTarget - prevTarget)) * 100
  ))

  return (
    <div className={`rounded-[35px] sm:rounded-[40px] p-5 sm:p-8 border-2 shadow-md ${darkMode ? "bg-[#2a243d] border-[#3b3255]" : "bg-white border-[#ffd6de]"}`}>

      {/* TOP ROW */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black">Daily Streak 🔥</h2>
          <p className="opacity-60 text-sm mt-1">
            {isActiveToday
              ? "You studied today! Keep it up ✨"
              : streakAtRisk
                ? "⚠️ Study today to keep your streak!"
                : "Study daily to build your streak 🌸"
            }
          </p>
        </div>
        <div className="text-center flex-shrink-0">
          {/* Animated pulse on the number when streak is active */}
          <p className={`text-5xl sm:text-6xl font-black ${isActiveToday ? "text-[#ff8fab]" : ""}`}>
            {streak}
          </p>
          <p className="text-xs font-bold opacity-60">days</p>
        </div>
      </div>

      {/* STREAK AT RISK WARNING */}
      {streakAtRisk && (
        <div className="mt-4 bg-[#fff3cd] border border-[#ffc107] rounded-2xl px-4 py-3 flex items-center gap-3">
          <span className="text-xl">⚠️</span>
          <p className="text-sm font-bold text-[#856404]">
            Your streak is at risk! Complete a task today to save it.
          </p>
        </div>
      )}

      {/* PROGRESS TO NEXT MILESTONE */}
      {next && (
        <div className="mt-5">
          <div className="flex justify-between text-xs opacity-60 mb-1.5 font-bold">
            <span>{streak} days</span>
            <span>Next: {next.emoji} {next.label} at {next.days} days</span>
          </div>
          <div className={`w-full rounded-full h-3 overflow-hidden ${darkMode ? "bg-[#3b3255]" : "bg-[#ffe5ec]"}`}>
            <div
              className="h-3 rounded-full bg-gradient-to-r from-[#ff8fab] to-[#ff5580] transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs opacity-40 mt-1 text-right">{next.days - Number(streak)} days to go</p>
        </div>
      )}

      {/* MILESTONE BADGES */}
      <div className="grid grid-cols-4 gap-2 mt-5">
        {MILESTONES.map((m) => {
          const isReached = Number(streak) >= m.days
          return (
            <div
              key={m.days}
              title={`${m.label} — ${m.days} day streak`}
              className={`
                rounded-2xl p-2.5 text-center border-2
                transition-all duration-300
                ${isReached ? "shadow-md" : "opacity-40 grayscale"}
              `}
              style={{
                backgroundColor: isReached ? m.color : darkMode ? "#2a243d" : "#f5f5f5",
                borderColor: isReached ? m.border : darkMode ? "#3b3255" : "#e5e5e5",
              }}
            >
              <div className="text-xl sm:text-2xl">{m.emoji}</div>
              <p className="text-[9px] sm:text-[10px] font-black mt-1 leading-tight">{m.label}</p>
              <p className="text-[8px] opacity-60">{m.days}d</p>
            </div>
          )
        })}
      </div>

      {/* STATS ROW */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { label: "Today", value: isActiveToday ? "✓" : "—", active: isActiveToday },
          { label: "Best",  value: `${streak}d`,                active: false },
          { label: "Badges", value: reached.length,             active: reached.length > 0 },
        ].map(({ label, value, active }) => (
          <div
            key={label}
            className={`rounded-2xl p-3 text-center ${darkMode ? "bg-[#352f44]" : "bg-[#fff0f6]"}`}
          >
            <p className={`text-lg sm:text-xl font-black ${active ? "text-[#ff8fab]" : ""}`}>{value}</p>
            <p className="text-[10px] opacity-60 font-bold mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}