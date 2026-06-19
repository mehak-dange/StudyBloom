import {
  Home, BookOpen, Brain, Timer, FolderKanban,
  Trophy, User, LogOut, X, Code2, Coffee,
  Target, BarChart3, Library, Clock, FileText,
} from "lucide-react"
import { NavLink, useNavigate } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"

const navItems = [
  { name: "Dashboard",    path: "/dashboard",    icon: Home },
  { name: "Planner",      path: "/planner",      icon: BookOpen },
  { name: "Reminders",    path: "/reminders",    icon: Clock },
  { name: "Documents",    path: "/documents",    icon: FileText },
  { name: "Focus",        path: "/focus",        icon: Timer },
  { name: "Library",      path: "/library",      icon: Library },
  { name: "Projects",     path: "/projects",     icon: FolderKanban },
  { name: "Hackathons",   path: "/hackathons",   icon: Trophy },
  { name: "Aptitude",     path: "/aptitude",     icon: Brain },
  { name: "Weekly Goals", path: "/weekly-goals", icon: Target },
  { name: "Analytics",    path: "/analytics",    icon: BarChart3 },
  { name: "DSA Tracker",  path: "/dsa",          icon: Code2 },
  { name: "Java Tracker", path: "/java",         icon: Coffee },
  { name: "Profile",      path: "/profile",      icon: User },
]

function Sidebar({ isOpen = false, onClose }) {
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut(auth)
    navigate("/login")
  }

  function handleNav() {
    onClose?.()
  }

  return (
    <>
      {/* Dark overlay */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`
          fixed inset-0 z-30 bg-black/50 backdrop-blur-sm
          transition-opacity duration-300
          lg:hidden
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-40
          h-screen
          w-[75vw] max-w-[280px] min-w-[220px]
          bg-gradient-to-b from-[#241d37] to-[#1b1730]
          text-white shadow-2xl
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-white/10 flex-shrink-0">
          <h1 className="text-2xl font-black tracking-tight truncate">
            StudyBloom 🌸
          </h1>
          <button
            onClick={onClose}
            className="flex-shrink-0 rounded-xl p-2 hover:bg-white/10 active:bg-white/20 transition-colors lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-3">
          <div className="space-y-1">
            {navItems.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                onClick={handleNav}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 rounded-xl
                  transition-all duration-200 font-semibold text-[15px]
                  active:scale-95
                  ${isActive
                    ? "bg-[#ff8fab] text-white shadow-lg shadow-[#ff8fab]/30"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                <Icon size={20} strokeWidth={1.8} className="flex-shrink-0" />
                <span className="truncate">{name}</span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="flex-shrink-0 px-3 pb-4 pt-3 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="
              w-full flex items-center justify-center gap-3
              bg-gradient-to-r from-pink-400 to-rose-500
              hover:brightness-110 active:scale-95
              transition-all duration-200
              py-3.5 rounded-xl font-bold
            "
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar