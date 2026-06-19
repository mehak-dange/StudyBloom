import { useState, useEffect } from "react"
import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"

// ── All 39 topics at module level — stable reference ──────────────────────────
const defaultTopics = [
  // SECTION I — ARITHMETICAL ABILITY (35 topics)
  { topic: "Number System",                  section: "I", solved: 0, notes: "", completed: false },
  { topic: "H.C.F. and L.C.M. of Numbers",  section: "I", solved: 0, notes: "", completed: false },
  { topic: "Decimal Fractions",             section: "I", solved: 0, notes: "", completed: false },
  { topic: "Simplification",                section: "I", solved: 0, notes: "", completed: false },
  { topic: "Square Roots and Cube Roots",   section: "I", solved: 0, notes: "", completed: false },
  { topic: "Average",                       section: "I", solved: 0, notes: "", completed: false },
  { topic: "Problems on Numbers",           section: "I", solved: 0, notes: "", completed: false },
  { topic: "Problems on Ages",              section: "I", solved: 0, notes: "", completed: false },
  { topic: "Surds and Indices",             section: "I", solved: 0, notes: "", completed: false },
  { topic: "Logarithms",                    section: "I", solved: 0, notes: "", completed: false },
  { topic: "Percentage",                    section: "I", solved: 0, notes: "", completed: false },
  { topic: "Profit and Loss",               section: "I", solved: 0, notes: "", completed: false },
  { topic: "Ratio and Proportion",          section: "I", solved: 0, notes: "", completed: false },
  { topic: "Partnership",                   section: "I", solved: 0, notes: "", completed: false },
  { topic: "Chain Rule",                    section: "I", solved: 0, notes: "", completed: false },
  { topic: "Pipes and Cisterns",            section: "I", solved: 0, notes: "", completed: false },
  { topic: "Time and Work",                 section: "I", solved: 0, notes: "", completed: false },
  { topic: "Time and Distance",             section: "I", solved: 0, notes: "", completed: false },
  { topic: "Boats and Streams",             section: "I", solved: 0, notes: "", completed: false },
  { topic: "Problems on Trains",            section: "I", solved: 0, notes: "", completed: false },
  { topic: "Alligation or Mixture",         section: "I", solved: 0, notes: "", completed: false },
  { topic: "Simple Interest",               section: "I", solved: 0, notes: "", completed: false },
  { topic: "Compound Interest",             section: "I", solved: 0, notes: "", completed: false },
  { topic: "Area",                          section: "I", solved: 0, notes: "", completed: false },
  { topic: "Volume and Surface Area",       section: "I", solved: 0, notes: "", completed: false },
  { topic: "Races and Games of Skill",      section: "I", solved: 0, notes: "", completed: false },
  { topic: "Calendar",                      section: "I", solved: 0, notes: "", completed: false },
  { topic: "Clocks",                        section: "I", solved: 0, notes: "", completed: false },
  { topic: "Stocks and Shares",             section: "I", solved: 0, notes: "", completed: false },
  { topic: "Permutations and Combinations", section: "I", solved: 0, notes: "", completed: false },
  { topic: "Probability",                   section: "I", solved: 0, notes: "", completed: false },
  { topic: "True Discount",                 section: "I", solved: 0, notes: "", completed: false },
  { topic: "Banker's Discount",             section: "I", solved: 0, notes: "", completed: false },
  { topic: "Heights and Distances",         section: "I", solved: 0, notes: "", completed: false },
  { topic: "Odd Man Out and Series",        section: "I", solved: 0, notes: "", completed: false },
  // SECTION II — DATA INTERPRETATION (4 topics)
  { topic: "Tabulation",                    section: "II", solved: 0, notes: "", completed: false },
  { topic: "Bar Graphs",                    section: "II", solved: 0, notes: "", completed: false },
  { topic: "Pie Chart",                     section: "II", solved: 0, notes: "", completed: false },
  { topic: "Line Graphs",                   section: "II", solved: 0, notes: "", completed: false },
]

// Detect if stored data is the old 18-topic format.
// Old format had a "category" field (Quantitative/Reasoning/Verbal).
// New format has a "section" field (I/II).
function isOldFormat(data) {
  return (
    Array.isArray(data) &&
    data.length > 0 &&
    data[0]?.category !== undefined
  )
}

// Merge old progress into new topics — preserves solved counts and notes
// for topics that exist in both old and new lists.
function mergeOldIntoNew(oldData) {
  const oldMap = {}
  oldData.forEach((t) => {
    oldMap[t.topic?.toLowerCase()] = t
  })
  return defaultTopics.map((newTopic) => {
    const key = newTopic.topic.toLowerCase()
    const old = oldMap[key]
    return old
      ? { ...newTopic, solved: old.solved || 0, notes: old.notes || "", completed: old.completed || false }
      : newTopic
  })
}

function Aptitude() {
  const [topics, setTopics, hydrated] = useSyncedUserState("aptitudeTopics", defaultTopics)
  const [openIndex, setOpenIndex] = useState(null)

  // ── Migration: old 18-topic format → new 39-topic format ──────────────────
  // Runs once after hydration. Preserves any progress already recorded.
  useEffect(() => {
    if (!hydrated) return
    if (isOldFormat(topics)) {
      setTopics(mergeOldIntoNew(topics))
    } else if (Array.isArray(topics) && topics.length < 39) {
      // Also handles case where Firestore has partial list
      setTopics(mergeOldIntoNew(topics))
    }
  }, [hydrated]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Functional updaters ────────────────────────────────────────────────────
  function toggleTopic(index, e) {
    e.stopPropagation() // don't close the accordion
    setTopics((prev) =>
      prev.map((t, i) => i !== index ? t : { ...t, completed: !t.completed })
    )
  }

  function updateSolved(index, value) {
    setTopics((prev) =>
      prev.map((t, i) => i !== index ? t : { ...t, solved: value })
    )
  }

  function updateNotes(index, value) {
    setTopics((prev) =>
      prev.map((t, i) => i !== index ? t : { ...t, notes: value })
    )
  }

  function toggleAccordion(index) {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  const safeTopics = Array.isArray(topics) && topics.length === 39 ? topics : defaultTopics
  const completedCount = safeTopics.filter((t) => t.completed).length
  const totalSolved    = safeTopics.reduce((acc, t) => acc + Number(t.solved || 0), 0)
  const progress       = Math.round((completedCount / safeTopics.length) * 100)

  let lastSection = ""

  return (
    <PageLayout title="Aptitude Tracker 🧠">

      {/* ── HEADER CARD ──────────────────────────────────────────────────────── */}
      <div className="bg-white dark:bg-[#2a243d] rounded-[35px] sm:rounded-[40px] p-5 sm:p-8 shadow-md border-2 border-[#bde0fe]">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black">Aptitude Progress ✨</h2>
            <p className="mt-2 text-sm sm:text-base opacity-60 font-bold">
              {completedCount}/{safeTopics.length} topics completed · {totalSolved} problems solved
            </p>
          </div>
          <div className="text-center flex-shrink-0">
            <div className="text-5xl sm:text-6xl">🧠</div>
            <p className="text-3xl sm:text-5xl font-black mt-1">{progress}%</p>
          </div>
        </div>
        <div className="w-full bg-[#dbeafe] rounded-full h-3 sm:h-5 mt-5 overflow-hidden">
          <div
            className="bg-[#90caf9] h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* ── TOPIC ACCORDION LIST ─────────────────────────────────────────────── */}
      <div className="mt-6 space-y-2">
        {safeTopics.map((item, index) => {
          const isOpen    = openIndex === index
          const showLabel = item.section !== lastSection
          lastSection     = item.section

          return (
            <div key={index}>

              {/* Section label */}
              {showLabel && (
                <p className="px-1 pt-4 pb-1 text-[11px] font-black tracking-widest text-[#5ba3d0] uppercase">
                  {item.section === "I"
                    ? "📘 Section I — Arithmetical Ability"
                    : "📊 Section II — Data Interpretation"
                  }
                </p>
              )}

              {/* ── TOPIC ROW (always visible, click to expand) ────────────── */}
              <div
                className={`
                  bg-white dark:bg-[#2a243d]
                  border-2 transition-all duration-200
                  ${isOpen
                    ? "rounded-t-[20px] sm:rounded-t-[25px] border-[#90caf9]"
                    : "rounded-[20px] sm:rounded-[25px] border-[#bde0fe] active:scale-[0.99]"
                  }
                `}
              >
                {/* Clickable header row */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-4 text-left"
                >
                  {/* Checkbox — stops propagation so it doesn't toggle accordion */}
                  <span
                    onClick={(e) => toggleTopic(index, e)}
                    className={`
                      flex-shrink-0 flex items-center justify-center
                      w-9 h-9 sm:w-11 sm:h-11 rounded-full border-4
                      text-base font-black transition-all duration-200
                      ${item.completed
                        ? "bg-[#90caf9] text-white border-[#90caf9]"
                        : "border-[#bde0fe] dark:border-[#3b4a6b]"
                      }
                    `}
                  >
                    {item.completed ? "✓" : ""}
                  </span>

                  {/* Topic number + name */}
                  <span className={`
                    flex-1 min-w-0 text-sm sm:text-base font-black leading-snug
                    ${item.completed ? "line-through opacity-40" : ""}
                  `}>
                    {index + 1}. {item.topic}
                  </span>

                  {/* Right side — solved count badge + arrow */}
                  <div className="flex-shrink-0 flex items-center gap-2">
                    {Number(item.solved) > 0 && (
                      <span className="text-xs font-black bg-[#e3f2fd] dark:bg-[#1e2a3d] text-[#5ba3d0] px-2 py-1 rounded-lg">
                        {item.solved} solved
                      </span>
                    )}
                    {item.notes?.trim() && (
                      <span className="w-2 h-2 rounded-full bg-[#90caf9] flex-shrink-0" title="Has notes" />
                    )}
                    <span className={`text-[#90caf9] text-xs transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                      ▼
                    </span>
                  </div>
                </button>

                {/* ── EXPANDED PANEL ─────────────────────────────────────── */}
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 border-t-2 border-[#dbeafe] dark:border-[#2d3f5e] space-y-4 mt-1 pt-4">

                    {/* Problems solved input */}
                    <div>
                      <label className="text-xs font-black opacity-50 tracking-widest block mb-2">
                        PROBLEMS SOLVED
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={item.solved}
                        onChange={(e) => updateSolved(index, e.target.value)}
                        placeholder="0"
                        className="w-full sm:w-40 p-3 rounded-2xl border-2 border-[#bde0fe] dark:border-[#3b4a6b] bg-[#e3f2fd] dark:bg-[#1e2a3d] font-black text-lg text-center focus:outline-none focus:border-[#90caf9] transition-colors"
                      />
                    </div>

                    {/* Notes + formulas textarea */}
                    <div>
                      <label className="text-xs font-black opacity-50 tracking-widest block mb-2">
                        NOTES, FORMULAS & KEY POINTS
                      </label>
                      <textarea
                        value={item.notes || ""}
                        onChange={(e) => updateNotes(index, e.target.value)}
                        placeholder={`Write shortcuts, formulas, key tricks for "${item.topic}" ✨`}
                        rows={4}
                        className="w-full p-4 rounded-2xl border-2 border-[#bde0fe] dark:border-[#3b4a6b] bg-[#f0f8ff] dark:bg-[#1a2535] text-sm leading-relaxed resize-none focus:outline-none focus:border-[#90caf9] transition-colors"
                      />
                    </div>

                    {/* Saved notes read-only preview */}
                    {item.notes?.trim() && (
                      <div className="p-4 rounded-2xl bg-[#e3f2fd] dark:bg-[#1a2535] border-2 border-[#bde0fe] dark:border-[#2d3f5e]">
                        <p className="text-[10px] font-black tracking-widest text-[#5ba3d0] mb-2">
                          📌 SAVED NOTES
                        </p>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap opacity-90">
                          {item.notes}
                        </p>
                      </div>
                    )}

                    {/* Mark complete button */}
                    <button
                      onClick={(e) => toggleTopic(index, e)}
                      className={`
                        w-full py-3 rounded-2xl font-black text-sm transition-all active:scale-95
                        ${item.completed
                          ? "bg-[#90caf9] text-white"
                          : "bg-[#dbeafe] dark:bg-[#1e2a3d] text-[#5ba3d0]"
                        }
                      `}
                    >
                      {item.completed ? "✓ Completed" : "Mark as Completed"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* ── STATS ────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5 mt-8">
        {[
          { label: "Total 📚",   value: safeTopics.length },
          { label: "Done ✅",    value: completedCount },
          { label: "Left 🌸",   value: safeTopics.length - completedCount },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white dark:bg-[#2a243d] rounded-[25px] sm:rounded-[35px] p-4 sm:p-8 text-center shadow-md border-2 border-[#bde0fe]">
            <p className="text-3xl sm:text-6xl font-black">{value}</p>
            <p className="mt-2 text-xs sm:text-xl font-bold opacity-70">{label}</p>
          </div>
        ))}
      </div>

    </PageLayout>
  )
}

export default Aptitude