import { Link, useNavigate } from "react-router-dom"

import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"

import { useTheme } from "../context/ThemeContext"



function Dashboard() {

  const navigate = useNavigate()

  const { darkMode, setDarkMode } = useTheme()



  const [time, setTime] = useState(
    new Date()
  )



  const [profileImage, setProfileImage] =
    useState(
      localStorage.getItem("profileImage") || ""
    )



  const projects =
    JSON.parse(
      localStorage.getItem("projects")
    ) || []



  const books =
    JSON.parse(
      localStorage.getItem("books")
    ) || []



  const hackathons =
    JSON.parse(
      localStorage.getItem("hackathons")
    ) || []



  useEffect(() => {

    const interval = setInterval(() => {

      setTime(new Date())

    }, 1000)



    return () => clearInterval(interval)

  }, [])





  function handleLogout() {

    localStorage.removeItem("isLoggedIn")

    navigate("/")

  }





  function uploadImage(e) {

    const file = e.target.files[0]

    const reader = new FileReader()



    reader.onloadend = () => {

      localStorage.setItem(
        "profileImage",
        reader.result
      )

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





  return (

    <PageLayout title="Dashboard 🌸">

      {/* TOP SECTION */}

      <div className="flex flex-col lg:flex-row gap-8">

        {/* PROFILE CARD */}

        <div

          className={`

            flex-1
            border-2
            rounded-[40px]
            p-8
            shadow-md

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

                <h2 className="text-4xl font-black">
                  Welcome Mikku ✨
                </h2>

                <p className="mt-3 opacity-70">
                  Stay consistent and bloom daily 💖
                </p>



                <label className="mt-5 inline-block bg-[#ff8fab] text-white px-5 py-3 rounded-2xl font-black cursor-pointer">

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

                className="mt-5 bg-[#ff8fab] text-white px-5 py-3 rounded-2xl font-black"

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

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        {/* START YOUR DAY */}

        <div

          className={`

            border-2
            rounded-[40px]
            p-8
            shadow-md
            relative
            overflow-hidden

            ${cardStyle}

          `}
        >

          <div className="absolute right-5 top-5 text-7xl">
            🧸
          </div>



          <h2 className="text-4xl font-black">
            Start Your Day ✨
          </h2>



          <p className="mt-4 text-lg opacity-80">
            Track your productivity journey every day 🌸
          </p>



          <Link

            to="/planner"

            className="block mt-8 bg-[#ff8fab] text-white py-4 rounded-[25px] text-center text-xl font-black"

          >

            Open Planner 💖

          </Link>

        </div>





        {/* DAILY QUOTE */}

        <div

          className={`

            border-2
            rounded-[40px]
            p-8
            shadow-md
            relative
            overflow-hidden

            ${cardStyle}

          `}
        >

          <div className="absolute right-5 top-5 text-7xl">
            🎀
          </div>



          <h2 className="text-4xl font-black">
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

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {/* PROJECTS */}

        <Link

          to="/projects"

          className="bg-[#ffe5ec] dark:bg-[#3b3255] rounded-[35px] p-8 shadow-md text-center"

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

          className="bg-[#fff0cc] dark:bg-[#3b3255] rounded-[35px] p-8 shadow-md text-center"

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

          className="bg-[#efe7ff] dark:bg-[#3b3255] rounded-[35px] p-8 shadow-md text-center"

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

          to="/weeklygoals"

          className="bg-[#e6fff2] dark:bg-[#3b3255] rounded-[35px] p-8 shadow-md text-center"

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

          className="bg-[#ffe8d6] dark:bg-[#3b3255] rounded-[35px] p-8 shadow-md text-center"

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

          className="bg-[#e5f4ff] dark:bg-[#3b3255] rounded-[35px] p-8 shadow-md text-center"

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

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className={`${cardStyle} border-2 p-8 rounded-[35px] text-center`}>

          <p className="text-6xl font-black">
            {projects.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Projects 🚀
          </p>

        </div>



        <div className={`${cardStyle} border-2 p-8 rounded-[35px] text-center`}>

          <p className="text-6xl font-black">
            {hackathons.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Hackathons 🏆
          </p>

        </div>



        <div className={`${cardStyle} border-2 p-8 rounded-[35px] text-center`}>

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

        className="w-full mt-12 bg-[#ff6b81] text-white py-5 rounded-[30px] text-2xl font-black"

      >

        Logout 💔

      </button>

    </PageLayout>
  )
}

export default Dashboard