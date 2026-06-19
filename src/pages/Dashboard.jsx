import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState, useRef } from "react"
import PageLayout from "../components/PageLayout"
import { useTheme } from "../context/ThemeContext"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { useNotifications } from "../hooks/useNotifications"
import { useAchievements } from "../hooks/useAchievements"
import { useMotivationalQuote } from "../hooks/useMotivationalQuote"
import { useReminders } from "../hooks/useReminders"
import { useToast } from "../components/ToastProvider"
import StreakCard from "../components/StreakCard"
import AchievementBadges from "../components/AchievementBadges"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"

function Skeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-2xl bg-[#ffd6de] dark:bg-[#3b3255] ${className}`} />
}

function StatCard({ value, label, hydrated, cardStyle }) {
  return (
    <div className={`${cardStyle} border p-5 sm:p-6 rounded-3xl text-center shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300`}>
      {hydrated ? (
        <p className="text-4xl sm:text-5xl font-black">{value}</p>
      ) : (
        <Skeleton className="h-12 w-16 mx-auto" />
      )}
      <p className="mt-2 text-sm sm:text-base font-bold opacity-80">{label}</p>
    </div>
  )
}

function QuickAddReminder() {
  const { darkMode } = useTheme()
  const { addReminder, CATEGORIES } = useReminders()
  const { addToast } = useToast()
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Study")

  const handleQuickAdd = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    const todayStr = new Date().toISOString().split("T")[0]
    addReminder({
      title,
      description: "Quick added from Dashboard",
      date: todayStr,
      time: "18:00",
      priority: "Medium",
      category,
    })

    setTitle("")
    addToast({
      type: "success",
      title: "Reminder Added",
      message: `"${title}" scheduled for today at 6:00 PM!`,
    })
  }

  return (
    <form
      onSubmit={handleQuickAdd}
      className={`rounded-[30px] p-5 sm:p-6 border-2 flex flex-col justify-between h-full shadow-lg ${
        darkMode ? "bg-[#2a243d] border-[#3b3255] text-white" : "bg-white border-[#ffd6de] text-[#7a5230]"
      }`}
    >
      <div>
        <h3 className="text-xl font-black mb-2 flex items-center gap-1.5">⚡ Quick Add Reminder</h3>
        <p className="text-xs opacity-65 mb-4">Create a task due today at 6:00 PM.</p>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Revise DSA, study chemistry..."
          className={`w-full p-3 rounded-xl border-2 mb-3 text-sm focus:outline-none focus:border-[#ff8fab] transition-all ${
            darkMode
              ? "bg-[#1e1b2e] border-[#3b3255] text-white placeholder-white/30"
              : "bg-[#fffaf5] border-[#ffd6de] text-[#7a5230] placeholder-black/30"
          }`}
        />

        <div className="grid grid-cols-2 gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`w-full p-2.5 rounded-xl border-2 text-xs focus:outline-none focus:border-[#ff8fab] transition-all ${
              darkMode ? "bg-[#1e1b2e] border-[#3b3255] text-white" : "bg-[#fffaf5] border-[#ffd6de] text-[#7a5230]"
            }`}
          >
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.emoji} {c.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={!title.trim()}
            className="w-full bg-[#ff8fab] hover:bg-[#ff7aa2] text-white font-black text-xs py-2.5 rounded-xl transition-all active:scale-95 disabled:opacity-50 shadow-md shadow-[#ff8fab]/20"
          >
            Add Reminder 🌸
          </button>
        </div>
      </div>
    </form>
  )
}

function UpcomingExams({ reminders, categories }) {
  const { darkMode } = useTheme()
  const examList = reminders
    .filter((r) => !r.completed && (r.category === "Exam" || r.category === "Internal"))
    .sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))
    .slice(0, 3)

  const categoryMap = Object.fromEntries(categories.map((c) => [c.name, c]))

  return (
    <div
      className={`rounded-[30px] p-5 sm:p-6 border-2 flex flex-col justify-between h-full shadow-lg ${
        darkMode ? "bg-[#2a243d] border-[#3b3255] text-white" : "bg-white border-[#ffd6de] text-[#7a5230]"
      }`}
    >
      <div>
        <h3 className="text-xl font-black mb-3 flex items-center gap-1.5">📝 Exams & Internals</h3>
        <p className="text-xs opacity-65 mb-4">Upcoming exams/assessments in your schedule.</p>

        {examList.length === 0 ? (
          <div className="text-center py-6">
            <span className="text-3xl block mb-2">🎉</span>
            <p className="text-xs font-bold opacity-60">All tests cleared! Good job.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {examList.map((r) => {
              const cat = categoryMap[r.category] || { emoji: "📝" }
              const isToday = new Date(r.date).toLocaleDateString() === new Date().toLocaleDateString()
              return (
                <div
                  key={r.id}
                  className={`flex items-start justify-between gap-2 p-2.5 rounded-2xl border-2 ${
                    darkMode ? "bg-[#1e1b2e] border-[#3b3255]" : "bg-[#fffaf5] border-[#ffd6de]"
                  }`}
                >
                  <div className="min-w-0">
                    <h4 className="font-black text-xs sm:text-sm truncate">{r.title}</h4>
                    <p className="text-[10px] sm:text-[11px] opacity-60 mt-0.5">
                      {cat.emoji} {r.category} · {new Date(r.date).toLocaleDateString()} at {r.time}
                    </p>
                  </div>
                  {isToday && (
                    <span className="text-[9px] font-black text-white bg-[#ff8fab] px-2 py-0.5 rounded-full flex-shrink-0 animate-pulse">
                      TODAY
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function Dashboard() {
  const navigate = useNavigate()
  const { darkMode, setDarkMode } = useTheme()
  const [time, setTime] = useState(new Date())

  const [profileImage, setProfileImage, profileHydrated] = useSyncedUserState("profileImage", "")
  const [projects,    ,                 projectsHydrated] = useSyncedUserState("projects", [])
  const [books,       ,                 booksHydrated]    = useSyncedUserState("books", [])
  const [hackathons,  ,                 hackathonsHydrated] = useSyncedUserState("hackathons", [])
  const [streak]                                          = useSyncedUserState("streak", 0)
  const [lastActiveDate]                                  = useSyncedUserState("lastActiveDate", "")

  const { reminders, hydrated: remindersHydrated, computed, CATEGORIES } = useReminders()
  const { addNotification } = useNotifications()
  const { unlockedIds }     = useAchievements()
  const todayQuote          = useMotivationalQuote()

  // Track notifications sent this session to prevent spamming
  const notifSentRef = useRef({ streak: false, reminder: false, unlockedCount: 0 })

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  // ── Notification triggers ──────────────────────────────────────────────────
  useEffect(() => {
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString()

    // Streak warning - run once
    if (!notifSentRef.current.streak && lastActiveDate === yesterday) {
      addNotification({
        type: "streak",
        title: "Streak at Risk! 🔥",
        message: `Your ${streak}-day streak will break if you don't study today!`,
      })
      notifSentRef.current.streak = true
    }

    // Daily quote notification - run once
    if (!notifSentRef.current.reminder && todayQuote) {
      addNotification({
        type: "reminder",
        title: "Daily Reminder 📚",
        message: todayQuote,
      })
      notifSentRef.current.reminder = true
    }
  }, [lastActiveDate, streak, todayQuote, addNotification])

  // Achievement unlock triggers
  useEffect(() => {
    const currentCount = unlockedIds.size
    if (currentCount > notifSentRef.current.unlockedCount && notifSentRef.current.unlockedCount > 0) {
      addNotification({
        type: "achievement",
        title: "New Achievement Unlocked! 🏆",
        message: "Check your profile to see your new badge.",
      })
    }
    notifSentRef.current.unlockedCount = currentCount
  }, [unlockedIds.size, addNotification])

  async function handleLogout() {
    await signOut(auth)
    navigate("/login")
  }

  function uploadImage(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => setProfileImage(reader.result)
    reader.readAsDataURL(file)
  }

  const cardStyle = darkMode ? "bg-[#2a243d] border-[#3b3255]" : "bg-white border-[#ffd6de]"
  const featureCardStyle = "rounded-3xl border p-5 sm:p-6 shadow-lg active:scale-95 hover:scale-[1.02] hover:shadow-xl transition-all duration-300"

  return (
    <PageLayout title="Dashboard 🌸">
      {/* ── PROFILE CARD ────────────────────────────────────────────────────── */}
      <div className={`border rounded-[35px] sm:rounded-[40px] p-6 sm:p-8 shadow-xl transition-all duration-300 ${cardStyle}`}>
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
          {!profileHydrated ? (
            <Skeleton className="w-20 h-20 sm:w-28 sm:h-28 rounded-full flex-shrink-0" />
          ) : profileImage ? (
            <img src={profileImage} alt="Profile" className="w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-[#ff8fab] flex-shrink-0" />
          ) : (
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-[#ffd6de] flex items-center justify-center text-4xl sm:text-5xl flex-shrink-0">🌸</div>
          )}

          <div className="flex-1 min-w-0 text-center sm:text-left">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">Welcome Mikku ✨</h2>
            <p className="mt-2 text-sm sm:text-base opacity-75">Stay consistent and bloom daily 💖</p>
            {Number(streak) > 0 && (
              <div className="mt-3 inline-flex items-center gap-2 bg-[#ffe8d6] text-orange-700 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black shadow-sm animate-bounce-subtle">
                🔥 {streak} day streak
              </div>
            )}
            <label className="mt-4 inline-block bg-gradient-to-r from-pink-400 to-rose-500 hover:brightness-105 text-white px-5 py-3 rounded-xl font-bold cursor-pointer shadow-md text-sm active:scale-95 transition-all block w-fit mx-auto sm:mx-0">
              Upload Photo
              <input type="file" accept="image/*" hidden onChange={uploadImage} />
            </label>
          </div>

          <div className="text-center flex-shrink-0">
            <p className="text-lg sm:text-2xl font-black">{time.toLocaleDateString()}</p>
            <p className="mt-1 text-base sm:text-xl font-bold opacity-80">{time.toLocaleTimeString()}</p>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="mt-3 bg-gradient-to-r from-violet-500 to-indigo-500 hover:brightness-105 text-white px-4.5 py-2.5 rounded-xl font-bold shadow-md text-xs active:scale-95 transition-all"
            >
              {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        </div>
      </div>

      {/* ── DAILY QUOTE CARD ────────────────────────────────────────────────── */}
      <div className={`border rounded-3xl p-5 sm:p-6 shadow-md mt-5 transition-all duration-300 ${cardStyle}`}>
        <div className="flex items-start gap-3">
          <span className="text-2xl flex-shrink-0">💬</span>
          <div className="min-w-0">
            <p className="text-[10px] font-black opacity-45 mb-1 tracking-widest uppercase">TODAY'S INSPIRATION</p>
            <p className="text-sm sm:text-base font-bold italic leading-relaxed opacity-90">
              "{todayQuote}"
            </p>
          </div>
        </div>
      </div>

      {/* ── STREAK & WIDGETS GRID ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        {/* Streak Card */}
        <div className="lg:col-span-1">
          <StreakCard />
        </div>

        {/* Quick Add Widget */}
        <div className="lg:col-span-1">
          <QuickAddReminder />
        </div>

        {/* Upcoming Exams Widget */}
        <div className="lg:col-span-1">
          <UpcomingExams reminders={reminders} categories={CATEGORIES} />
        </div>
      </div>

      {/* ── PRODUCTIVITY ANALYTICS WIDGETS ──────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
        <StatCard value={projects.length} label="Projects Built 🚀" hydrated={projectsHydrated} cardStyle={cardStyle} />
        <StatCard value={hackathons.length} label="Hackathons Entered 🏆" hydrated={hackathonsHydrated} cardStyle={cardStyle} />
        <StatCard value={books.length} label="Books Read 📚" hydrated={booksHydrated} cardStyle={cardStyle} />
        <StatCard value={computed.totalCompleted} label="Reminders Completed ✅" hydrated={remindersHydrated} cardStyle={cardStyle} />
      </div>

      {/* ── INTERACTIVE PLANNER & BADGES ────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        <div className={`border rounded-[35px] sm:rounded-[40px] p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col justify-between ${cardStyle}`}>
          <div className="absolute right-4 top-4 text-6xl sm:text-7xl opacity-40">🧸</div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight pr-16">Start Your Day ✨</h2>
            <p className="mt-3 text-sm sm:text-base opacity-75 pr-12 leading-relaxed">
              Plan, log, and cross out tasks. Keep study sessions organized and build consistent routines.
            </p>
          </div>
          <Link to="/planner" className="block mt-6 bg-gradient-to-r from-pink-400 to-purple-500 hover:brightness-105 text-white py-3.5 rounded-2xl text-center text-sm sm:text-base font-bold shadow-md active:scale-95 transition-all">
            Open Planner 💖
          </Link>
        </div>

        <div>
          <AchievementBadges compact />
        </div>
      </div>

      {/* ── FEATURE GRID ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5">
        {[
          { to: "/projects",    emoji: "🚀", label: "Projects",      sub: "Build portfolio projects",    bg: "bg-[#ffe5ec] dark:bg-[#352f44]" },
          { to: "/documents",   emoji: "📄", label: "Documents",     sub: "Manage your documents",       bg: "bg-[#fff0cc] dark:bg-[#352f44]" },
          { to: "/hackathons",  emoji: "🏆", label: "Hackathons",    sub: "Track competitions",          bg: "bg-[#fff0cc] dark:bg-[#352f44]" },
          { to: "/library",     emoji: "📚", label: "Library",       sub: "Reading journey",             bg: "bg-[#efe7ff] dark:bg-[#352f44]" },
          { to: "/weekly-goals",emoji: "🌿", label: "Weekly Goals",  sub: "Weekly consistency",          bg: "bg-[#e6fff2] dark:bg-[#352f44]" },
          { to: "/aptitude",    emoji: "🧠", label: "Aptitude",      sub: "Placement prep",              bg: "bg-[#ffe8d6] dark:bg-[#352f44]" },
          { to: "/roadmap",     emoji: "🎯", label: "Roadmap",       sub: "Semester roadmap",            bg: "bg-[#e5f4ff] dark:bg-[#352f44]" },
          { to: "/dsa",         emoji: "💻", label: "DSA Tracker",   sub: "Data structures",             bg: "bg-[#ffe5ec] dark:bg-[#352f44]" },
          { to: "/java",        emoji: "☕", label: "Java Tracker",  sub: "Java learning",               bg: "bg-[#fff0cc] dark:bg-[#352f44]" },
          { to: "/focus",       emoji: "⏳", label: "Focus Mode",    sub: "Pomodoro timer",              bg: "bg-[#e5f4ff] dark:bg-[#352f44]" },
        ].map(({ to, emoji, label, sub, bg }) => (
          <Link key={to} to={to} className={`${featureCardStyle} ${bg} text-center`}>
            <div className="text-4xl sm:text-5xl">{emoji}</div>
            <h2 className="mt-3 text-base sm:text-lg font-black leading-tight">{label}</h2>
            <p className="mt-1 text-xs opacity-70 leading-snug">{sub}</p>
          </Link>
        ))}
      </div>

      {/* ── LOGOUT BUTTON ───────────────────────────────────────────────────── */}
      <button
        onClick={handleLogout}
        className="w-full mt-6 bg-gradient-to-r from-[#ff6b81] to-[#ff4d6d] hover:brightness-105 text-white py-4 rounded-2xl text-base sm:text-lg font-bold shadow-lg active:scale-95 transition-all"
      >
        Logout 💔
      </button>
    </PageLayout>
  )
}

export default Dashboard