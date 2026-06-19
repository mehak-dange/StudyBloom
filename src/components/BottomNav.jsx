import { NavLink } from "react-router-dom"
import { Home, BookOpen, Library, BarChart3, User } from "lucide-react"
import { useTheme } from "../context/ThemeContext"

// BottomNav is visible ONLY on mobile (hidden on lg and above).
// It provides instant one-tap access to the 5 most-used pages,
// mirroring what native apps do. The active tab gets the pink accent.
// Each tap target is generously sized (min 48px) for comfortable touch.

const tabs = [
  { path: "/dashboard", label: "Home",     icon: Home },
  { path: "/planner",   label: "Planner",  icon: BookOpen },
  { path: "/library",   label: "Library",  icon: Library },
  { path: "/analytics", label: "Stats",    icon: BarChart3 },
  { path: "/profile",   label: "Profile",  icon: User },
]

export default function BottomNav() {
  const { darkMode } = useTheme()

  return (
    // hidden on lg+ so it never shows on desktop/sidebar layout
    <nav
      className={`
        fixed bottom-0 left-0 right-0 z-40
        flex items-center justify-around
        px-2 py-2
        border-t
        lg:hidden
        ${darkMode
          ? "bg-[#1e1b2e] border-[#352f44]"
          : "bg-white border-[#ffd6de]"
        }
      `}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 8px)" }}
    >
      {tabs.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) => `
            flex flex-col items-center justify-center
            min-w-[56px] py-1 px-2 rounded-2xl
            transition-all duration-200 gap-0.5
            ${isActive
              ? "text-[#ff8fab]"
              : darkMode ? "text-white/50" : "text-[#7a5230]/50"
            }
          `}
        >
          {({ isActive }) => (
            <>
              <span
                className={`
                  flex items-center justify-center w-10 h-8 rounded-xl transition-all duration-200
                  ${isActive
                    ? darkMode
                      ? "bg-[#ff8fab]/20"
                      : "bg-[#fff0f6]"
                    : ""
                  }
                `}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
              </span>
              <span className={`text-[10px] font-bold leading-none ${isActive ? "opacity-100" : "opacity-60"}`}>
                {label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}