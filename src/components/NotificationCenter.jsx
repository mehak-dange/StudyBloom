import { useState, useRef, useEffect } from "react"
import { Bell, X, Trash2, CheckCheck } from "lucide-react"
import { useNotifications, notifEmoji, timeAgo } from "../hooks/useNotifications"
import { useTheme } from "../context/ThemeContext"

export default function NotificationCenter() {
  const { darkMode } = useTheme()
  const { notifications, unreadCount, markAllRead, deleteNotification, clearAll } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)
  const panelRef = useRef(null)

  // Close panel when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen])

  // Mark all read when panel opens
  function handleOpen() {
    setIsOpen((prev) => {
      if (!prev) markAllRead()
      return !prev
    })
  }

  const typeColors = {
    streak:      "bg-[#ffe8d6] text-orange-600",
    achievement: "bg-[#fff0cc] text-yellow-700",
    milestone:   "bg-[#e5f4ff] text-blue-600",
    goal:        "bg-[#e6fff2] text-green-700",
    reminder:    "bg-[#ffe5ec] text-pink-600",
  }

  return (
    <div className="relative" ref={panelRef}>
      {/* ── BELL BUTTON ───────────────────────────────────────────────────── */}
      <button
        onClick={handleOpen}
        className={`
          relative flex items-center justify-center
          w-10 h-10 rounded-xl
          transition-all duration-200 active:scale-95
          ${darkMode ? "bg-[#352f44] text-white" : "bg-white text-[#241d37] shadow-sm border border-[#ffd6de]"}
        `}
        aria-label="Notifications"
      >
        <Bell size={18} strokeWidth={1.8} />
        {/* Unread badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-[#ff8fab] text-white text-[10px] font-black rounded-full flex items-center justify-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* ── DROPDOWN PANEL ────────────────────────────────────────────────── */}
      {isOpen && (
        <div
          className={`
            absolute right-0 top-12 z-50
            w-[320px] sm:w-[380px]
            rounded-[24px] shadow-2xl
            border overflow-hidden
            ${darkMode
              ? "bg-[#241d37] border-[#352f44] text-white"
              : "bg-white border-[#ffd6de] text-[#241d37]"
            }
          `}
        >
          {/* HEADER */}
          <div className={`flex items-center justify-between px-5 py-4 border-b ${darkMode ? "border-[#352f44]" : "border-[#ffd6de]"}`}>
            <div className="flex items-center gap-2">
              <Bell size={16} />
              <h3 className="font-black text-lg">Notifications</h3>
              {notifications.length > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${darkMode ? "bg-[#352f44]" : "bg-[#fff0f6]"}`}>
                  {notifications.length}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs opacity-60 hover:opacity-100 flex items-center gap-1 transition-opacity"
                  title="Clear all"
                >
                  <Trash2 size={13} />
                  Clear
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${darkMode ? "hover:bg-[#352f44]" : "hover:bg-[#fff0f6]"}`}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* NOTIFICATION LIST */}
          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                <span className="text-5xl mb-3">🔔</span>
                <p className="font-bold opacity-60">No notifications yet</p>
                <p className="text-xs opacity-40 mt-1">Complete tasks to earn notifications ✨</p>
              </div>
            ) : (
              <div className="p-3 space-y-2">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`
                      flex items-start gap-3 p-3 rounded-2xl
                      transition-all duration-200 group
                      ${darkMode ? "hover:bg-[#352f44]" : "hover:bg-[#fff0f6]"}
                    `}
                  >
                    {/* Type icon */}
                    <span className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-base ${typeColors[notif.type] || typeColors.reminder}`}>
                      {notifEmoji(notif.type)}
                    </span>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-sm leading-tight">{notif.title}</p>
                      <p className="text-xs opacity-70 mt-0.5 leading-snug">{notif.message}</p>
                      <p className="text-[10px] opacity-40 mt-1">{timeAgo(notif.timestamp)}</p>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => deleteNotification(notif.id)}
                      className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* FOOTER */}
          {notifications.length > 0 && (
            <div className={`px-5 py-3 border-t flex items-center justify-center ${darkMode ? "border-[#352f44]" : "border-[#ffd6de]"}`}>
              <button
                onClick={markAllRead}
                className="text-xs opacity-60 hover:opacity-100 flex items-center gap-1 transition-opacity"
              >
                <CheckCheck size={12} />
                Mark all read
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}