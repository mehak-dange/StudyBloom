import { Link } from "react-router-dom"
import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"
import AchievementBadges from "../components/AchievementBadges"
import StreakCard from "../components/StreakCard"

function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse rounded-2xl bg-[#ffd6de] dark:bg-[#3b3255] ${className}`} />
  )
}

function Profile() {
  const [profileImage, setProfileImage, profileHydrated] = useSyncedUserState("profileImage", "")
  const [username,     setUsername,     usernameHydrated] = useSyncedUserState("username", "Mikku 🌸")
  const [projects,     ,               projectsHydrated]  = useSyncedUserState("projects", [])
  const [books,        ,               booksHydrated]     = useSyncedUserState("books", [])
  const [hackathons,   ,               hackathonsHydrated] = useSyncedUserState("hackathons", [])

  function uploadProfile(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => setProfileImage(reader.result)
    reader.readAsDataURL(file)
  }

  async function logout() {
    await signOut(auth)
    window.location.href = "/login"
  }

  return (
    <PageLayout title="My Profile 🌸">

      {/* ── PROFILE CARD ────────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-[#2a243d] rounded-[35px] sm:rounded-[45px] p-5 sm:p-8 shadow-md border-2 border-[#ffd6de]">
        <div className="flex flex-col items-center sm:flex-row sm:items-start gap-6 sm:gap-10">

          {/* Avatar */}
          <div className="flex flex-col items-center flex-shrink-0">
            {!profileHydrated ? (
              <Skeleton className="w-28 h-28 sm:w-[160px] sm:h-[160px] rounded-full" />
            ) : profileImage ? (
              <img
                src={profileImage}
                alt=""
                className="w-28 h-28 sm:w-[160px] sm:h-[160px] rounded-full object-cover border-4 border-[#ff8fab]"
              />
            ) : (
              <div className="w-28 h-28 sm:w-[160px] sm:h-[160px] rounded-full bg-[#ffe5ec] flex items-center justify-center text-5xl sm:text-7xl">
                🌸
              </div>
            )}
            <label className="mt-4 inline-block bg-[#ff8fab] text-white px-5 py-3 rounded-2xl font-black cursor-pointer text-sm sm:text-base active:scale-95 transition-all">
              Upload Photo 📸
              <input type="file" accept="image/*" hidden onChange={uploadProfile} />
            </label>
          </div>

          {/* Username + bio */}
          <div className="flex-1 min-w-0 w-full text-center sm:text-left">
            {!usernameHydrated ? (
              <Skeleton className="h-10 w-48 mx-auto sm:mx-0" />
            ) : (
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="text-3xl sm:text-5xl font-black bg-transparent outline-none w-full min-w-0"
                placeholder="Your name"
              />
            )}
            <p className="mt-2 text-base sm:text-xl opacity-70">
              Future Software Engineer 🚀
            </p>
          </div>
        </div>
      </div>

      {/* ── STREAK CARD (new) ────────────────────────────────────────────────── */}
      <div className="mt-6">
        <StreakCard />
      </div>

      {/* ── STATS ───────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-6">
        <div className="bg-white dark:bg-[#2a243d] rounded-[25px] sm:rounded-[35px] p-4 sm:p-8 text-center shadow-md border-2 border-[#ffd6de]">
          {!projectsHydrated ? <Skeleton className="h-10 w-12 mx-auto" /> : <p className="text-4xl sm:text-6xl font-black">{projects.length}</p>}
          <p className="mt-2 text-xs sm:text-xl font-bold">Projects 🚀</p>
        </div>
        <div className="bg-white dark:bg-[#2a243d] rounded-[25px] sm:rounded-[35px] p-4 sm:p-8 text-center shadow-md border-2 border-[#ffd6de]">
          {!booksHydrated ? <Skeleton className="h-10 w-12 mx-auto" /> : <p className="text-4xl sm:text-6xl font-black">{books.length}</p>}
          <p className="mt-2 text-xs sm:text-xl font-bold">Books 📚</p>
        </div>
        <div className="bg-white dark:bg-[#2a243d] rounded-[25px] sm:rounded-[35px] p-4 sm:p-8 text-center shadow-md border-2 border-[#ffd6de]">
          {!hackathonsHydrated ? <Skeleton className="h-10 w-12 mx-auto" /> : <p className="text-4xl sm:text-6xl font-black">{hackathons.length}</p>}
          <p className="mt-2 text-xs sm:text-xl font-bold">Hackathons 🏆</p>
        </div>
      </div>

      {/* ── ACHIEVEMENT BADGES (new) ─────────────────────────────────────────── */}
      <div className="mt-6">
        <AchievementBadges />
      </div>

      {/* ── BUTTONS ─────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 sm:mt-8">
        <Link
          to="/profileanalytics"
          className="bg-[#ff8fab] text-white py-4 sm:py-5 rounded-[25px] text-center text-lg sm:text-xl font-black shadow-md active:scale-95 transition-all"
        >
          Open Analytics 📈
        </Link>
        <button
          onClick={logout}
          className="bg-[#ffe5ec] dark:bg-[#3b3255] py-4 sm:py-5 rounded-[25px] text-lg sm:text-xl font-black shadow-md active:scale-95 transition-all"
        >
          Logout 🚪
        </button>
      </div>

    </PageLayout>
  )
}

export default Profile