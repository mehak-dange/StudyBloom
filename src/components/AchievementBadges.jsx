import { useAchievements } from "../hooks/useAchievements"
import { useTheme } from "../context/ThemeContext"

// Used in Profile page as a badge showcase section.
// Also exported as a small summary widget for Dashboard.
export default function AchievementBadges({ compact = false }) {
  const { darkMode } = useTheme()
  const { achievements, unlockedIds, unlockedCount } = useAchievements()

  if (compact) {
    // Mini version: just show count + first 4 unlocked badges
    const unlocked = achievements.filter((a) => unlockedIds.has(a.id))
    return (
      <div className={`rounded-[30px] p-5 border-2 ${darkMode ? "bg-[#2a243d] border-[#3b3255]" : "bg-white border-[#ffd6de]"}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-black">Achievements 🏆</h3>
            <p className="text-sm opacity-60 mt-0.5">{unlockedCount} / {achievements.length} unlocked</p>
          </div>
          <span className="text-3xl">🎖</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {achievements.map((a) => (
            <span
              key={a.id}
              title={unlockedIds.has(a.id) ? `${a.title}: ${a.description}` : "Locked"}
              className={`text-2xl transition-all duration-300 ${unlockedIds.has(a.id) ? "opacity-100 scale-100" : "opacity-20 grayscale"}`}
            >
              {a.emoji}
            </span>
          ))}
        </div>
        {unlocked.length === 0 && (
          <p className="text-xs opacity-50 mt-3">Complete tasks to unlock badges ✨</p>
        )}
      </div>
    )
  }

  // Full version — used in Profile page
  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className={`rounded-[35px] p-6 sm:p-8 border-2 ${darkMode ? "bg-[#2a243d] border-[#ffd6de]" : "bg-white border-[#ffd6de]"}`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black">Achievement Badges 🏆</h2>
            <p className="mt-2 opacity-70 text-sm sm:text-base">
              Complete activities to unlock badges ✨
            </p>
          </div>
          <div className="text-center">
            <p className="text-4xl sm:text-5xl font-black text-[#ff8fab]">{unlockedCount}</p>
            <p className="text-sm font-bold opacity-60">/ {achievements.length} unlocked</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className={`w-full rounded-full h-3 mt-5 overflow-hidden ${darkMode ? "bg-[#3b3255]" : "bg-[#ffe5ec]"}`}>
          <div
            className="bg-gradient-to-r from-[#ff8fab] to-[#ffa0c0] h-3 rounded-full transition-all duration-700"
            style={{ width: `${Math.round((unlockedCount / achievements.length) * 100)}%` }}
          />
        </div>
      </div>

      {/* BADGE GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {achievements.map((badge) => {
          const isUnlocked = unlockedIds.has(badge.id)
          return (
            <div
              key={badge.id}
              className={`
                relative rounded-[25px] p-4 sm:p-5 border-2
                transition-all duration-300
                ${isUnlocked
                  ? "shadow-md"
                  : darkMode ? "opacity-40 grayscale" : "opacity-50 grayscale"
                }
              `}
              style={{
                backgroundColor: isUnlocked ? badge.color : darkMode ? "#2a243d" : "#f5f5f5",
                borderColor: isUnlocked ? badge.border : darkMode ? "#3b3255" : "#e5e5e5",
              }}
            >
              {/* Unlocked glow ring */}
              {isUnlocked && (
                <div
                  className="absolute inset-0 rounded-[25px] opacity-30"
                  style={{ boxShadow: `0 0 20px ${badge.border}` }}
                />
              )}

              <div className="relative">
                <div className={`text-3xl sm:text-4xl mb-2 transition-transform duration-300 ${isUnlocked ? "scale-110" : "scale-100"}`}>
                  {badge.emoji}
                </div>
                <h3 className="font-black text-sm sm:text-base leading-tight">{badge.title}</h3>
                <p className="text-xs opacity-70 mt-1 leading-snug">{badge.description}</p>

                {/* Lock icon for locked badges */}
                {!isUnlocked && (
                  <div className="absolute top-0 right-0 text-base">🔒</div>
                )}

                {/* Checkmark for unlocked */}
                {isUnlocked && (
                  <div className="mt-2 inline-flex items-center gap-1 bg-white/60 rounded-full px-2 py-0.5">
                    <span className="text-[10px] font-black text-green-700">✓ Unlocked</span>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}