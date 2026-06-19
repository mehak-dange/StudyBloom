import {
  BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts"
import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import StudyHeatmap from "../components/StudyHeatmap"
import ProductivityInsights from "../components/ProductivityInsights"
import { useMotivationalQuote } from "../hooks/useMotivationalQuote"
import { useTheme } from "../context/ThemeContext"

function ProfileAnalytics() {
  const { darkMode } = useTheme()
  const [projects]       = useSyncedUserState("projects", [])
  const [books]          = useSyncedUserState("books", [])
  const [hackathons]     = useSyncedUserState("hackathons", [])
  const [plannerHistory] = useSyncedUserState("plannerProgressHistory", {})
  const [weeklyHistory]  = useSyncedUserState("weeklyGoalHistory", {})

  const todayQuote = useMotivationalQuote()

  const plannerTotal = Object.values(plannerHistory).reduce((a, b) => a + Number(b), 0)
  const weeklyTotal  = Object.values(weeklyHistory).reduce((a, b) => a + Number(b), 0)

  const chartData = [
    { name: "Projects",      value: projects.length },
    { name: "Books",         value: books.length },
    { name: "Hackathons",    value: hackathons.length },
    { name: "Planner",       value: plannerTotal },
    { name: "Weekly Goals",  value: weeklyTotal },
  ]

  return (
    <PageLayout title="Analytics 📈">

      {/* ── DAILY MOTIVATIONAL QUOTE ────────────────────────────────────────── */}
      <div className={`rounded-[30px] sm:rounded-[40px] p-5 sm:p-8 border-2 mb-6 ${darkMode ? "bg-[#2a243d] border-[#3b3255]" : "bg-white border-[#ffd6de]"}`}>
        <div className="flex items-start gap-4">
          <span className="text-3xl flex-shrink-0">💬</span>
          <div>
            <p className="text-xs font-bold opacity-50 mb-2">TODAY'S QUOTE</p>
            <p className="text-base sm:text-xl font-black leading-relaxed italic">
              "{todayQuote}"
            </p>
          </div>
        </div>
      </div>

      {/* ── PRODUCTIVITY SUMMARY ────────────────────────────────────────────── */}
      <div className={`rounded-[30px] sm:rounded-[40px] p-5 sm:p-8 border-2 mb-6 ${darkMode ? "bg-[#2a243d] border-[#ffd6de]" : "bg-white border-[#ffd6de]"}`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl sm:text-4xl font-black">Productivity Summary ✨</h2>
            <p className="mt-2 opacity-70 text-sm sm:text-base">Your complete growth dashboard 🌸</p>
          </div>
          <div className="text-5xl">📈</div>
        </div>
      </div>

      {/* ── STATS ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-6">
        {[
          { label: "Projects 🚀",   value: projects.length },
          { label: "Books 📚",      value: books.length },
          { label: "Hackathons 🏆", value: hackathons.length },
        ].map(({ label, value }) => (
          <div key={label} className={`rounded-[25px] sm:rounded-[35px] p-4 sm:p-8 shadow-md border-2 text-center ${darkMode ? "bg-[#2a243d] border-[#ffd6de]" : "bg-white border-[#ffd6de]"}`}>
            <p className="text-3xl sm:text-6xl font-black">{value}</p>
            <p className="mt-2 text-xs sm:text-xl font-bold">{label}</p>
          </div>
        ))}
      </div>

      {/* ── STUDY HEATMAP (new) ──────────────────────────────────────────────── */}
      <div className="mb-6">
        <StudyHeatmap />
      </div>

      {/* ── PRODUCTIVITY INSIGHTS (new) ──────────────────────────────────────── */}
      <div className="mb-6">
        <ProductivityInsights />
      </div>

      {/* ── ACTIVITY CHART ──────────────────────────────────────────────────── */}
      <div className={`rounded-[30px] sm:rounded-[40px] p-5 sm:p-8 shadow-md border-2 mb-6 ${darkMode ? "bg-[#2a243d] border-[#ffd6de]" : "bg-white border-[#ffd6de]"}`}>
        <h2 className="text-xl sm:text-3xl font-black mb-5">Activity Overview 🌿</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="5 5" stroke={darkMode ? "#3b3255" : "#f0e8f8"} />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} tickLine={false} />
            <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                fontSize: "13px",
              }}
            />
            <Bar dataKey="value" fill="#ff8fab" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── PRODUCTIVITY DETAILS ─────────────────────────────────────────────── */}
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
        <div className={`rounded-[30px] sm:rounded-[35px] p-5 sm:p-8 shadow-md border-2 ${darkMode ? "bg-[#2a243d] border-[#ffd6de]" : "bg-white border-[#ffd6de]"}`}>
          <h2 className="text-xl sm:text-3xl font-black">Daily Planner 📅</h2>
          <p className="text-4xl sm:text-6xl font-black mt-4">{plannerTotal}</p>
          <p className="mt-3 opacity-70 text-sm sm:text-lg">Total planner tasks completed 🌸</p>
        </div>
        <div className={`rounded-[30px] sm:rounded-[35px] p-5 sm:p-8 shadow-md border-2 ${darkMode ? "bg-[#2a243d] border-[#ffd6de]" : "bg-white border-[#ffd6de]"}`}>
          <h2 className="text-xl sm:text-3xl font-black">Weekly Goals 🌿</h2>
          <p className="text-4xl sm:text-6xl font-black mt-4">{weeklyTotal}</p>
          <p className="mt-3 opacity-70 text-sm sm:text-lg">Total weekly goals completed ✨</p>
        </div>
      </div>

    </PageLayout>
  )
}

export default ProfileAnalytics