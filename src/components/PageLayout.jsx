import Sidebar from "./Sidebar"
import { useTheme } from "../context/ThemeContext"
import { Menu } from "lucide-react"
import { useState } from "react"

function PageLayout({ children, title }) {

  const { darkMode } = useTheme()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)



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

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />



      <div className="min-w-0 flex-1 min-h-screen p-4 sm:p-6 lg:ml-0">

        {/* PAGE HEADER */}

        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-2xl bg-white/80 p-3 text-[#241d37] shadow-md dark:bg-[#352f44] dark:text-white lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={22} />
          </button>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            {title}
          </h1>

        </div>



        {children}

      </div>

    </div>
  )
}

export default PageLayout