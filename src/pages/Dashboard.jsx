import { Link, useNavigate } from "react-router-dom"

import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"

import { useTheme } from "../context/ThemeContext"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"



function Dashboard() {

  const navigate = useNavigate()

  const { darkMode, setDarkMode } = useTheme()



  const [time, setTime] = useState(
    new Date()
  )



  const [profileImage, setProfileImage, profileHydrated] = useSyncedUserState("profileImage", "")



  const [projects, , projectsHydrated] = useSyncedUserState("projects", [])



  const [books, , booksHydrated] = useSyncedUserState("books", [])



  const [hackathons, , hackathonsHydrated] = useSyncedUserState("hackathons", [])



  useEffect(() => {

    const interval = setInterval(() => {

      setTime(new Date())

    }, 1000)



    return () => clearInterval(interval)

  }, [])





  async function handleLogout() {
    await signOut(auth)
    navigate("/login")
  }





  function uploadImage(e) {

    const file = e.target.files[0]

    const reader = new FileReader()



    reader.onloadend = () => {

      setProfileImage(reader.result)

    }



    if (file) {

      reader.readAsDataURL(file)

    }

  }





  const cardStyle =

    darkMode

      ?

      "bg-[#2a243d] border-[#3b3255]"

      :

      "bg-white border-[#ffd6de]"

  const featureCardStyle =
    "rounded-3xl border p-6 sm:p-7 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200"

  if (!profileHydrated || !projectsHydrated || !booksHydrated || !hackathonsHydrated) {
    return (
      <PageLayout title="Dashboard 🌸">
        <div className="bg-white dark:bg-[#2a243d] rounded-3xl border p-8 shadow-xl">
          <p className="text-xl font-bold opacity-80">Syncing dashboard...</p>
        </div>
      </PageLayout>
    )
  }





  return (

    <PageLayout title="Dashboard 🌸">

      {/* TOP SECTION */}

      <div className="flex flex-col lg:flex-row gap-6">

        {/* PROFILE CARD */}

        <div

          className={`

            flex-1
            border
            rounded-3xl
            p-6 sm:p-8
            shadow-xl

            ${cardStyle}

          `}
        >

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            {/* LEFT */}

            <div className="flex items-center gap-6">

              {

                profileImage

                  ?

                  <img

                    src={profileImage}

                    alt=""

                    className="w-28 h-28 rounded-full object-cover border-4 border-[#ff8fab]"

                  />

                  :

                  <div className="w-28 h-28 rounded-full bg-[#ffd6de] flex items-center justify-center text-5xl">

                    🌸

                  </div>

              }



              <div>

                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  Welcome Mikku ✨
                </h2>

                <p className="mt-3 opacity-70">
                  Stay consistent and bloom daily 💖
                </p>



                <label className="mt-5 inline-block bg-gradient-to-r from-pink-400 to-rose-500 text-white px-5 py-3 rounded-xl font-bold cursor-pointer shadow-md hover:brightness-110 transition-all">

                  Upload Photo

                  <input
                    type="file"
                    hidden
                    onChange={uploadImage}
                  />

                </label>

              </div>

            </div>



            {/* RIGHT */}

            <div className="text-center">

              <p className="text-2xl font-black">

                {time.toLocaleDateString()}

              </p>

              <p className="mt-2 text-xl">

                {time.toLocaleTimeString()}

              </p>



              <button

                onClick={() =>
                  setDarkMode(!darkMode)
                }

                className="mt-5 bg-gradient-to-r from-violet-500 to-indigo-500 text-white px-5 py-3 rounded-xl font-bold shadow-md hover:brightness-110 transition-all"

              >

                {

                  darkMode

                    ?

                    "☀ Light"

                    :

                    "🌙 Dark"

                }

              </button>

            </div>

          </div>

        </div>

      </div>





      {/* PRODUCTIVITY CARDS */}

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        {/* START YOUR DAY */}

        <div

          className={`

            border
            rounded-3xl
            p-6 sm:p-8
            shadow-lg
            relative
            overflow-hidden

            ${cardStyle}

          `}
        >

          <div className="absolute right-5 top-5 text-7xl">
            🧸
          </div>



          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Start Your Day ✨
          </h2>



          <p className="mt-4 text-lg opacity-80">
            Track your productivity journey every day 🌸
          </p>



          <Link

            to="/planner"

            className="block mt-8 bg-gradient-to-r from-pink-400 to-purple-500 text-white py-4 rounded-2xl text-center text-lg font-bold shadow-md hover:brightness-110 transition-all"

          >

            Open Planner 💖

          </Link>

        </div>





        {/* DAILY QUOTE */}

        <div

          className={`

            border
            rounded-3xl
            p-6 sm:p-8
            shadow-lg
            relative
            overflow-hidden

            ${cardStyle}

          `}
        >

          <div className="absolute right-5 top-5 text-7xl">
            🎀
          </div>



          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Daily Reminder 🌿
          </h2>



          <div className="mt-8 rounded-[30px] bg-[#fff0f3] dark:bg-[#3b3255] p-6">

            <p className="italic text-xl font-bold">

              “Small progress every day creates big success.” ✨

            </p>

          </div>

        </div>

      </div>





      {/* FEATURE BUTTONS */}

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">

        {/* PROJECTS */}

        <Link

          to="/projects"

          className={`${featureCardStyle} bg-[#ffe5ec] dark:bg-[#3b3255] text-center`}

        >

          <div className="text-7xl">
            🚀
          </div>

          <h2 className="mt-5 text-3xl font-black">
            Projects
          </h2>

          <p className="mt-3 opacity-70">
            Build portfolio projects
          </p>

        </Link>





        {/* HACKATHONS */}

        <Link

          to="/hackathons"

          className={`${featureCardStyle} bg-[#fff0cc] dark:bg-[#3b3255] text-center`}

        >

          <div className="text-7xl">
            🏆
          </div>

          <h2 className="mt-5 text-3xl font-black">
            Hackathons
          </h2>

          <p className="mt-3 opacity-70">
            Track competitions & certificates
          </p>

        </Link>





        {/* LIBRARY */}

        <Link

          to="/library"

          className={`${featureCardStyle} bg-[#efe7ff] dark:bg-[#3b3255] text-center`}

        >

          <div className="text-7xl">
            📚
          </div>

          <h2 className="mt-5 text-3xl font-black">
            Library
          </h2>

          <p className="mt-3 opacity-70">
            Reading & learning journey
          </p>

        </Link>





        {/* WEEKLY GOALS */}

        <Link

          to="/weekly-goals"
          onClick={() => navigate("/weekly-goals")}
          className={`${featureCardStyle} bg-[#e6fff2] dark:bg-[#3b3255] text-center`}

        >

          <div className="text-7xl">
            🌿
          </div>

          <h2 className="mt-5 text-3xl font-black">
            Weekly Goals
          </h2>

          <p className="mt-3 opacity-70">
            Achieve weekly consistency
          </p>

        </Link>





        {/* APTITUDE */}

        <Link

          to="/aptitude"

          className={`${featureCardStyle} bg-[#ffe8d6] dark:bg-[#3b3255] text-center`}

        >

          <div className="text-7xl">
            🧠
          </div>

          <h2 className="mt-5 text-3xl font-black">
            Aptitude
          </h2>

          <p className="mt-3 opacity-70">
            Placement preparation tracker
          </p>

        </Link>





        {/* ROADMAP */}

        <Link

          to="/roadmap"

          className={`${featureCardStyle} bg-[#e5f4ff] dark:bg-[#3b3255] text-center`}

        >

          <div className="text-7xl">
            🎯
          </div>

          <h2 className="mt-5 text-3xl font-black">
            Semester Roadmap
          </h2>

          <p className="mt-3 opacity-70">
            Long-term placement roadmap
          </p>

        </Link>

      </div>





      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className={`${cardStyle} border p-6 sm:p-8 rounded-3xl text-center shadow-lg`}>

          <p className="text-6xl font-black">
            {projects.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Projects 🚀
          </p>

        </div>



        <div className={`${cardStyle} border p-6 sm:p-8 rounded-3xl text-center shadow-lg`}>

          <p className="text-6xl font-black">
            {hackathons.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Hackathons 🏆
          </p>

        </div>



        <div className={`${cardStyle} border p-6 sm:p-8 rounded-3xl text-center shadow-lg`}>

          <p className="text-6xl font-black">
            {books.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Books 📚
          </p>

        </div>

      </div>





      {/* LOGOUT */}

      <button

        onClick={handleLogout}

        className="w-full mt-10 bg-gradient-to-r from-[#ff6b81] to-[#ff4d6d] text-white py-4 rounded-2xl text-xl font-bold shadow-lg hover:brightness-110 transition-all"

      >

        Logout 💔

      </button>

    </PageLayout>
  )
}

export default Dashboard