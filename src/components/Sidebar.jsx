import {
  Home,
  BookOpen,
  Brain,
  Timer,
  FolderKanban,
  Trophy,
  User,
  LogOut,
} from "lucide-react"

import {
  NavLink,
  useNavigate,
} from "react-router-dom"

import {
  signOut,
} from "firebase/auth"

import { auth } from "../firebase"

function Sidebar() {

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
  ]

  return (

    <div className="w-[270px] min-h-screen bg-[#241d37] text-white shadow-2xl p-6 flex flex-col justify-between">

      <div>

        <h1 className="text-4xl font-black text-center mb-10">
          StudyBloom 🌸
        </h1>

        <div className="space-y-4">

          {
            navItems.map((item) => (

              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 p-4 rounded-2xl transition-all font-bold text-lg

                  ${
                    isActive
                      ? "bg-[#90caf9] text-black"
                      : "hover:bg-[#352f44]"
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
        className="bg-pink-400 hover:bg-pink-500 transition-all p-4 rounded-2xl font-black flex items-center justify-center gap-3"
      >
        <LogOut size={20} />
        Logout
      </button>

    </div>
  )
}

export default Sidebar
