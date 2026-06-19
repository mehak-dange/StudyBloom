import { Trash2, Edit2, Clock } from "lucide-react"
import { useTheme } from "../context/ThemeContext"
import { safeGetDate } from "../hooks/useReminders"

export default function ReminderCard({
  reminder,
  onToggle,
  onEdit,
  onDelete,
  categoryMap = {},
  priorityMap = {},
}) {
  const { darkMode } = useTheme()

  const category = categoryMap[reminder.category] || {
    name: reminder.category,
    emoji: "📌",
    color: "#90caf9",
  }

  const priority = priorityMap[reminder.priority] || {
    label: reminder.priority,
    color: "#90caf9",
    bgColor: "#e3f2fd",
  }

  const reminderDate = safeGetDate(reminder.date, reminder.time)
  const now = new Date()
  const isOverdue = reminderDate < now && !reminder.completed && reminderDate.getTime() !== 0
  const isToday = safeGetDate(reminder.date, "").toLocaleDateString() === new Date().toLocaleDateString()

  // Dynamic priority styling colors
  const priorityStyles = {
    Low: {
      border: darkMode ? "border-blue-900/40" : "border-blue-200",
      bg: darkMode ? "bg-gradient-to-br from-[#1e293b]/70 to-[#0f172a]/70" : "bg-gradient-to-br from-blue-50/60 to-white/90",
      badgeBg: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400",
    },
    Medium: {
      border: darkMode ? "border-amber-900/40" : "border-amber-200",
      bg: darkMode ? "bg-gradient-to-br from-[#2d251e]/70 to-[#1c1510]/70" : "bg-gradient-to-br from-amber-50/60 to-white/90",
      badgeBg: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
    },
    High: {
      border: darkMode ? "border-red-900/40" : "border-red-200",
      bg: darkMode ? "bg-gradient-to-br from-[#3b1e2c]/70 to-[#230f18]/70" : "bg-gradient-to-br from-red-50/60 to-white/90",
      badgeBg: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400",
    },
  }[reminder.priority] || {
    border: darkMode ? "border-[#3b3255]" : "border-[#ffd6de]",
    bg: darkMode ? "bg-[#2a243d]/70" : "bg-white/95",
    badgeBg: "bg-[#ffe5ec] text-[#7a5230]",
  }

  return (
    <div
      className={`
        rounded-[25px] sm:rounded-[30px] p-4 sm:p-5 border-2 transition-all duration-300
        hover:scale-[1.01] hover:shadow-lg active:scale-[0.99] backdrop-blur-md
        ${reminder.completed
          ? darkMode ? "bg-[#2a243d]/40 opacity-50 border-[#3b3255]" : "bg-[#f5f5f5]/80 opacity-60 border-[#e5e5e5]"
          : isOverdue
            ? darkMode ? "bg-gradient-to-br from-[#3b2a2a]/60 to-[#2c1a1a]/60 border-[#ff8fab] shadow-lg shadow-red-950/10" : "bg-gradient-to-br from-[#fff5f5]/80 to-[#ffeef2]/80 border-[#ff8fab] shadow-lg shadow-red-100/50"
            : isToday
              ? darkMode ? "bg-gradient-to-br from-[#2a3d2a]/60 to-[#1b2b1b]/60 border-[#10b981] shadow-lg shadow-green-950/10" : "bg-gradient-to-br from-[#f0fdf4]/80 to-[#dcfce7]/80 border-[#10b981] shadow-lg shadow-green-100/50"
              : `${priorityStyles.bg} ${priorityStyles.border}`
        }
      `}
    >
      {/* Top row — checkbox + title + priority badge */}
      <div className="flex items-start gap-3 mb-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(reminder.id)}
          className={`
            flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center
            transition-all active:scale-90 mt-0.5
            ${reminder.completed
              ? "bg-[#10b981] border-[#10b981]"
              : isOverdue
                ? "border-[#ff8fab]"
                : "border-[#ff8fab] hover:bg-[#ff8fab]/10"
            }
          `}
        >
          {reminder.completed && <span className="text-white text-sm font-black">✓</span>}
        </button>

        {/* Title + category */}
        <div className="flex-1 min-w-0">
          <h3 className={`
            font-black text-sm sm:text-base leading-snug
            ${reminder.completed ? "line-through opacity-50" : ""}
          `}>
            {reminder.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm">{category.emoji}</span>
            <span className="text-[11px] sm:text-xs font-bold opacity-50">
              {category.name}
            </span>
          </div>
        </div>

        {/* Priority badge */}
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black leading-none ${priorityStyles.badgeBg}`}>
            {priority.label}
          </span>
          {reminder.repeat && reminder.repeat !== "none" && (
            <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-pink-100 dark:bg-pink-950/40 text-[#ff8fab] border border-[#ff8fab]/30 uppercase">
              🔁 {reminder.repeat}
            </span>
          )}
        </div>
      </div>

      {/* Description if exists */}
      {reminder.description && (
        <p className="text-xs sm:text-sm opacity-70 mb-3 leading-snug line-clamp-2">
          {reminder.description}
        </p>
      )}

      {/* Date + time + status */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1 text-[11px] sm:text-xs opacity-60">
          <Clock size={14} />
          <span className="font-bold">
            {safeGetDate(reminder.date, "").toLocaleDateString()} at {reminder.time}
          </span>
        </div>
        {isOverdue && !reminder.completed && (
          <span className="text-[10px] font-black text-[#ff8fab] bg-[#ffe5ec] dark:bg-[#3b2a2a] px-2 py-0.5 rounded-full">
            OVERDUE
          </span>
        )}
        {isToday && !reminder.completed && (
          <span className="text-[10px] font-black text-[#10b981] bg-[#d1fae5] dark:bg-[#1f2937] px-2 py-0.5 rounded-full">
            TODAY
          </span>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(reminder)}
          className="flex-1 flex items-center justify-center gap-1 p-2 rounded-xl text-[#90caf9] bg-[#e3f2fd]/40 dark:bg-[#1e2a3d]/40 hover:bg-[#bbdefb]/60 dark:hover:bg-[#2d3f5e]/60 active:scale-95 transition-all text-xs sm:text-sm font-bold border border-blue-300/30"
        >
          <Edit2 size={14} />
          Edit
        </button>
        <button
          onClick={() => onDelete(reminder.id)}
          className="flex-1 flex items-center justify-center gap-1 p-2 rounded-xl text-[#ff8fab] bg-[#ffe5ec]/40 dark:bg-[#3b2a2a]/40 hover:bg-[#ffc8d8]/60 dark:hover:bg-[#4b3335]/60 active:scale-95 transition-all text-xs sm:text-sm font-bold border border-red-300/30"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  )
}