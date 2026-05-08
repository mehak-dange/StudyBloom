import Sidebar from "./Sidebar"
import { useTheme } from "../context/ThemeContext"

function PageLayout({ children, title }) {

  const { darkMode } = useTheme()



  return (

    <div

      className={`

        flex

        ${darkMode
          ? "bg-[#1e1b2e] text-[#f8eaff]"
          : "bg-[#fffaf5] text-[#7a5230]"
        }

      `}
    >

      <Sidebar darkMode={darkMode} />



      <div className="flex-1 min-h-screen p-6">

        {/* PAGE HEADER */}

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-5xl font-black">
            {title}
          </h1>

        </div>



        {children}

      </div>

    </div>
  )
}

export default PageLayout