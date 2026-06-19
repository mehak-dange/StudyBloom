import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Menu, ChevronLeft } from "lucide-react"
import Sidebar from "./Sidebar"
import BottomNav from "./BottomNav"
import NotificationCenter from "./NotificationCenter"
import { useTheme } from "../context/ThemeContext"

const BACK_ROUTES = {
  "/planner":          "/dashboard",
  "/focus":            "/dashboard",
  "/library":          "/dashboard",
  "/projects":         "/dashboard",
  "/hackathons":       "/dashboard",
  "/aptitude":         "/dashboard",
  "/profile":          "/dashboard",
  "/weekly-goals":     "/dashboard",
  "/analytics":        "/dashboard",
  "/dsa":              "/dashboard",
  "/java":             "/dashboard",
  "/roadmap":          "/dashboard",
  "/profileanalytics": "/profile",
  "/weeklyanalytics":  "/weekly-goals",
}

function PageLayout({ children, title }) {
  const { darkMode } = useTheme()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()
  const backPath  = BACK_ROUTES[location.pathname]

  return (
    <div
      className={`
        flex min-h-screen w-full overflow-x-hidden
        ${darkMode
          ? "bg-[#1e1b2e] text-[#f8eaff]"
          : "bg-[#fffaf5] text-[#7a5230]"
        }
      `}
    >
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="min-w-0 flex-1 flex flex-col min-h-screen">

        {/* ── STICKY MOBILE HEADER ──────────────────────────────────────────── */}
        <header
          className={`
            sticky top-0 z-20
            flex items-center gap-3
            px-4 py-3
            border-b lg:hidden
            backdrop-blur-md
            ${darkMode
              ? "bg-[#1e1b2e]/95 border-[#352f44]"
              : "bg-[#fffaf5]/95 border-[#ffd6de]"
            }
          `}
        >
          {/* Back or hamburger */}
          {backPath ? (
            <button
              onClick={() => navigate(backPath)}
              className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl transition-colors active:scale-95 ${darkMode ? "bg-[#352f44] text-white" : "bg-white text-[#241d37] shadow-sm"}`}
              aria-label="Go back"
            >
              <ChevronLeft size={22} />
            </button>
          ) : (
            <button
              onClick={() => setIsSidebarOpen(true)}
              className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl transition-colors active:scale-95 ${darkMode ? "bg-[#352f44] text-white" : "bg-white text-[#241d37] shadow-sm"}`}
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>
          )}

          {/* Title */}
          {title && (
            <h1 className="flex-1 min-w-0 text-xl font-black tracking-tight truncate">
              {title}
            </h1>
          )}

          {/* Notification bell — always visible in mobile header */}
          <div className="flex-shrink-0">
            <NotificationCenter />
          </div>
        </header>

        {/* ── PAGE CONTENT ──────────────────────────────────────────────────── */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">

          {/* Desktop title + notification bell row */}
          {title && (
            <div className="hidden lg:flex items-center justify-between mb-8">
              <h1 className="text-4xl xl:text-5xl font-black tracking-tight">
                {title}
              </h1>
              <NotificationCenter />
            </div>
          )}

          {children}
        </main>
      </div>

      <BottomNav />
    </div>
  )
}

export default PageLayout