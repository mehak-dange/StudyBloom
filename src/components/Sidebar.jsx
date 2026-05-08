import {
  Home,
  BookOpen,
  Brain,
  Timer,
  FolderKanban,
  Trophy,
  User,
  LogOut,
  X,
  Code2,
  Coffee,
  Target,
  BarChart3,
} from "lucide-react"

import {
  NavLink,
  useNavigate,
} from "react-router-dom"

import {
  signOut,
} from "firebase/auth"

import { auth } from "../firebase"

function Sidebar({ isOpen = true, onClose }) {

  const navigate = useNavigate()

  async function handleLogout() {

    await signOut(auth)

    navigate("/login")
  }

  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <Home size={22} />,
    },
    {
      name: "Planner",
      path: "/planner",
      icon: <BookOpen size={22} />,
    },
    {
      name: "Focus",
      path: "/focus",
      icon: <Timer size={22} />,
    },
    {
      name: "Library",
      path: "/library",
      icon: <BookOpen size={22} />,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: <FolderKanban size={22} />,
    },
    {
      name: "Hackathons",
      path: "/hackathons",
      icon: <Trophy size={22} />,
    },
    {
      name: "Aptitude",
      path: "/aptitude",
      icon: <Brain size={22} />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <User size={22} />,
    },
    {
      name: "Weekly Goals",
      path: "/weekly-goals",
      icon: <Target size={22} />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={22} />,
    },
    {
      name: "DSA Tracker",
      path: "/dsa",
      icon: <Code2 size={22} />,
    },
    {
      name: "Java Tracker",
      path: "/java",
      icon: <Coffee size={22} />,
    },
  ]

  return (
    <>
      {isOpen && (
        <button
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          aria-label="Close sidebar overlay"
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-[280px] bg-gradient-to-b from-[#241d37] to-[#1b1730] text-white shadow-2xl p-4 sm:p-5 flex flex-col overflow-hidden transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
      <div className="mb-3 border-b border-white/10 pb-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-black tracking-tight">
            StudyBloom 🌸
          </h1>
          <button
            onClick={onClose}
            className="rounded-xl p-2 hover:bg-[#352f44] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="space-y-2">

          {
            navItems.map((item) => (

              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => onClose?.()}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-semibold text-[15px]

                  ${
                    isActive
                      ? "bg-[#90caf9] text-black shadow-lg shadow-[#90caf9]/30"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }
                  `
                }
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))
          }

        </div>

      </div>

      <button
        onClick={handleLogout}
        className="mt-3 bg-gradient-to-r from-pink-400 to-rose-500 hover:brightness-110 transition-all p-3.5 rounded-xl font-bold flex items-center justify-center gap-3"
      >
        <LogOut size={20} />
        Logout
      </button>

      </aside>
    </>
  )
}

export default Sidebar
