import { Link } from "react-router-dom"

import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"



function Profile() {

  const [profilePhoto, setProfilePhoto, profilePhotoHydrated] = useSyncedUserState("profilePhoto", "")



  const [username, setUsername, usernameHydrated] = useSyncedUserState("username", "Mikku 🌸")



  const [streak, , streakHydrated] = useSyncedUserState("streak", 0)





  const [projects, , projectsHydrated] = useSyncedUserState("projects", [])



  const [books, , booksHydrated] = useSyncedUserState("books", [])



  const [hackathons, , hackathonsHydrated] = useSyncedUserState("hackathons", [])





  function uploadProfile(e) {

    const file = e.target.files[0]



    if (!file) return



    const reader = new FileReader()



    reader.onloadend = () => {

      setProfilePhoto(reader.result)

    }



    reader.readAsDataURL(file)

  }





  async function logout() {
    await signOut(auth)
    window.location.href = "/login"
  }

  if (
    !profilePhotoHydrated ||
    !usernameHydrated ||
    !streakHydrated ||
    !projectsHydrated ||
    !booksHydrated ||
    !hackathonsHydrated
  ) {
    return (
      <PageLayout title="My Profile 🌸">
        <div className="bg-white dark:bg-[#2a243d] rounded-[45px] p-8 shadow-md border-2 border-[#ffd6de]">
          <p className="text-xl font-bold opacity-80">Syncing profile...</p>
        </div>
      </PageLayout>
    )
  }





  return (

    <PageLayout title="My Profile 🌸">

      {/* PROFILE CARD */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[45px] p-8 shadow-md border-2 border-[#ffd6de]">

        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* IMAGE */}

          <div className="text-center">

            {

              profilePhoto

                ?

                <img

                  src={profilePhoto}

                  alt=""

                  className="w-[180px] h-[180px] rounded-full object-cover border-4 border-[#ff8fab]"

                />

                :

                <div className="w-[180px] h-[180px] rounded-full bg-[#ffe5ec] flex items-center justify-center text-7xl">

                  🌸

                </div>

            }





            <label className="mt-6 inline-block bg-[#ff8fab] text-white px-6 py-4 rounded-2xl font-black cursor-pointer">

              Upload Photo 📸

              <input
                type="file"
                hidden
                onChange={uploadProfile}
              />

            </label>

          </div>





          {/* DETAILS */}

          <div className="flex-1">

            <input

              type="text"

              value={username}

              onChange={(e) =>
                setUsername(e.target.value)
              }

              className="text-5xl font-black bg-transparent outline-none w-full"

            />



            <p className="mt-4 text-xl opacity-70">
              Future Software Engineer 🚀
            </p>





            {/* STREAK */}

            <div className="mt-8 bg-[#fff0f6] dark:bg-[#3b3255] rounded-[30px] p-6">

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-3xl font-black">
                    Daily Streak 🔥
                  </h2>



                  <p className="mt-2 opacity-70">
                    Stay consistent every day 🌸
                  </p>

                </div>



                <div className="text-center">

                  <p className="text-6xl font-black">
                    {streak}
                  </p>

                  <p className="font-bold">
                    Days
                  </p>

                </div>

              </div>


            </div>

          </div>

        </div>

      </div>





      {/* SUMMARY */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {/* PROJECTS */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 text-center shadow-md border-2 border-[#ffd6de]">

          <p className="text-6xl font-black">
            {projects.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Projects 🚀
          </p>

        </div>





        {/* BOOKS */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 text-center shadow-md border-2 border-[#ffd6de]">

          <p className="text-6xl font-black">
            {books.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Books 📚
          </p>

        </div>





        {/* HACKATHONS */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 text-center shadow-md border-2 border-[#ffd6de]">

          <p className="text-6xl font-black">
            {hackathons.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Hackathons 🏆
          </p>

        </div>

      </div>





      {/* BUTTONS */}

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <Link

          to="/profileanalytics"

          className="bg-[#ff8fab] text-white py-5 rounded-[30px] text-center text-xl font-black shadow-md"

        >

          Open Analytics 📈

        </Link>



        <button

          onClick={logout}

          className="bg-[#ffe5ec] dark:bg-[#3b3255] py-5 rounded-[30px] text-xl font-black shadow-md"

        >

          Logout 🚪

        </button>

      </div>

    </PageLayout>
  )
}

export default Profile