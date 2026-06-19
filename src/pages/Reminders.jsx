import { useState } from "react"
import { Plus, AlertCircle, Calendar } from "lucide-react"
import PageLayout from "../components/PageLayout"
import ReminderCard from "../components/ReminderCard"
import { useReminders } from "../hooks/useReminders"
import { useTheme } from "../context/ThemeContext"
import { useToast } from "../components/ToastProvider"

function ReminderModal({ isOpen, reminder, onClose, onSave, categories, priorities }) {
  const { darkMode } = useTheme()
  const [form, setForm] = useState(
    reminder || {
      title: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
      time: "09:00",
      priority: "Medium",
      category: "DSA",
      repeat: "none",
    }
  )

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className={`w-full max-w-lg rounded-[30px] p-6 sm:p-8 shadow-2xl border-2 transition-all duration-300 transform scale-100 ${darkMode ? "bg-[#1e1b2e] border-[#3b3255] text-white" : "bg-white border-[#ffd6de] text-[#7a5230]"}`}>
        <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
          <span>{reminder ? "✏️ Edit Reminder" : "🔔 Add Reminder"}</span>
        </h2>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-xs font-bold opacity-50 block mb-2">TITLE *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Study DSA Trees..."
              className={`w-full p-3 rounded-xl border-2 focus:outline-none focus:border-[#ff8fab] transition-all ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white placeholder-white/30" : "bg-white border-[#ffd6de] text-[#7a5230] placeholder-black/30"}`}
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-bold opacity-50 block mb-2">DESCRIPTION</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Add details, resources, or subtasks..."
              rows={3}
              className={`w-full p-3 rounded-xl border-2 focus:outline-none focus:border-[#ff8fab] transition-all resize-none ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white placeholder-white/30" : "bg-white border-[#ffd6de] text-[#7a5230] placeholder-black/30"}`}
            />
          </div>

          {/* Date & Time Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold opacity-50 block mb-2">DATE *</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className={`w-full p-3 rounded-xl border-2 focus:outline-none focus:border-[#ff8fab] transition-all ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white" : "bg-white border-[#ffd6de] text-[#7a5230]"}`}
              />
            </div>
            <div>
              <label className="text-xs font-bold opacity-50 block mb-2">TIME *</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className={`w-full p-3 rounded-xl border-2 focus:outline-none focus:border-[#ff8fab] transition-all ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white" : "bg-white border-[#ffd6de] text-[#7a5230]"}`}
              />
            </div>
          </div>

          {/* Repeat Schedule */}
          <div>
            <label className="text-xs font-bold opacity-50 block mb-2">REPEAT SCHEDULE</label>
            <select
              value={form.repeat || "none"}
              onChange={(e) => setForm({ ...form, repeat: e.target.value })}
              className={`w-full p-3 rounded-xl border-2 focus:outline-none focus:border-[#ff8fab] transition-all ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white" : "bg-white border-[#ffd6de] text-[#7a5230]"}`}
            >
              <option value="none">None (One-time)</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>

          {/* Priority */}
          <div>
            <label className="text-xs font-bold opacity-50 block mb-2">PRIORITY</label>
            <div className="flex gap-2">
              {["Low", "Medium", "High"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setForm({ ...form, priority: p })}
                  className={`flex-1 py-2.5 rounded-xl font-black text-sm transition-all active:scale-95 border-2 ${
                    form.priority === p
                      ? `bg-[#ff8fab] border-[#ff8fab] text-white shadow-md`
                      : darkMode
                        ? "bg-[#2a243d] border-[#3b3255] text-white/70"
                        : "bg-[#ffe5ec] border-[#ffd6de] text-[#7a5230]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="text-xs font-bold opacity-50 block mb-2">CATEGORY</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={`w-full p-3 rounded-xl border-2 focus:outline-none focus:border-[#ff8fab] transition-all ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white" : "bg-white border-[#ffd6de] text-[#7a5230]"}`}
            >
              {categories.map((c) => (
                <option key={c.name} value={c.name} className={darkMode ? "bg-[#1e1b2e] text-white" : "bg-white text-[#7a5230]"}>
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-8">
          <button
            type="button"
            onClick={onClose}
            className={`flex-1 py-3.5 rounded-2xl font-black transition-all active:scale-95 border-2 ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white/80" : "bg-[#ffe5ec] border-[#ffd6de] text-[#7a5230]"}`}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(form)}
            disabled={!form.title || !form.date || !form.time}
            className="flex-1 py-3.5 rounded-2xl font-black text-white bg-[#ff8fab] hover:bg-[#ff7aa2] disabled:opacity-50 transition-all active:scale-95 shadow-lg shadow-[#ff8fab]/20"
          >
            {reminder ? "Update" : "Add"} Reminder
          </button>
        </div>
      </div>
    </div>
  )
}

function Reminders() {
  const { darkMode } = useTheme()
  const { addToast } = useToast()
  const {
    addReminder,
    updateReminder,
    deleteReminder,
    toggleCompleted,
    computed,
    CATEGORIES,
    PRIORITIES
  } = useReminders()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingReminder, setEditingReminder] = useState(null)
  const [filterTab, setFilterTab] = useState("all") // all, today, upcoming, overdue

  function handleSaveReminder(form) {
    if (editingReminder) {
      updateReminder(editingReminder.id, form)
      addToast({ type: "success", title: "Updated", message: "Reminder updated successfully!" })
    } else {
      addReminder(form)
      addToast({ type: "success", title: "Created", message: "Reminder added successfully!" })
    }
    setModalOpen(false)
    setEditingReminder(null)
  }

  function openEditModal(reminder) {
    setEditingReminder(reminder)
    setModalOpen(true)
  }

  function handleDelete(id) {
    if (window.confirm("Delete this reminder?")) {
      deleteReminder(id)
      addToast({ type: "info", title: "Deleted", message: "Reminder deleted successfully." })
    }
  }

  const tabs = [
    { id: "all", label: "All", count: computed.total },
    { id: "today", label: "Today", count: computed.today.length, icon: "📅" },
    { id: "upcoming", label: "Upcoming", count: computed.upcoming.length, icon: "⏰" },
    { id: "overdue", label: "Overdue", count: computed.overdue.length, icon: "⚠️" },
  ]

  // Safe mapping of filters to display lists
  const displayList = {
    all: computed.all || [],
    today: computed.today || [],
    upcoming: computed.upcoming || [],
    overdue: computed.overdue || [],
  }[filterTab] || []

  const upcomingList = [...(computed.overdue || []), ...(computed.today || []), ...(computed.upcoming || [])]
  const completedList = computed.completed || []

  return (
    <PageLayout title="Study Coach ⏰">
      {/* ── HEADER CARD ──────────────────────────────────────────────────────── */}
      <div className={`rounded-[35px] sm:rounded-[40px] p-6 sm:p-8 border-2 mb-6 shadow-xl transition-all duration-300 backdrop-blur-md ${darkMode ? "bg-gradient-to-br from-[#2a243d]/70 to-[#1e1b2e]/70 border-[#3b3255]" : "bg-gradient-to-br from-white/90 to-[#fffaf5]/90 border-[#ffd6de]"}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight flex items-center gap-2">
              <span>Study Companion 🌸</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base opacity-75 leading-relaxed">
              Your AI productivity coach is active. System alarms for morning coding, afternoon practice, and evening revisions are configured automatically.
            </p>
          </div>
          
          <button
            onClick={() => {
              setEditingReminder(null)
              setModalOpen(true)
            }}
            className="flex-shrink-0 flex items-center justify-center gap-2 bg-[#ff8fab] hover:bg-[#ff7aa2] text-white px-6 py-4 rounded-2xl font-black active:scale-95 transition-all shadow-lg shadow-[#ff8fab]/20"
          >
            <Plus size={20} />
            <span>Add Reminder</span>
          </button>
        </div>
      </div>

      {/* ── TABS ──────────────────────────────────────────────────────────────── */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterTab(tab.id)}
            className={`px-5 py-2.5 rounded-full font-black text-sm whitespace-nowrap transition-all active:scale-95 border-2 ${
              filterTab === tab.id
                ? "bg-[#ff8fab] border-[#ff8fab] text-white shadow-md shadow-[#ff8fab]/20"
                : darkMode
                  ? "bg-[#2a243d] border-[#3b3255] text-white/70 hover:bg-white/5"
                  : "bg-[#ffe5ec] border-[#ffd6de] text-[#7a5230] hover:bg-[#ffc8d8]/50"
            }`}
          >
            {tab.icon && <span className="mr-1">{tab.icon}</span>}
            {tab.label}
            {tab.count > 0 && <span className="ml-1.5 px-2 py-0.5 bg-black/10 rounded-full text-xs font-black">({tab.count})</span>}
          </button>
        ))}
      </div>

      {/* ── OVERDUE ALERT ─────────────────────────────────────────────────────── */}
      {computed.overdue && computed.overdue.length > 0 && filterTab !== "overdue" && (
        <div className="mb-6 p-4 rounded-[25px] bg-[#fff5f5] dark:bg-[#3b2a2a] border-2 border-[#ff8fab] flex items-start gap-3 shadow-md">
          <AlertCircle size={20} className="text-[#ff8fab] flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-black text-[#ff8fab]">You have {computed.overdue.length} overdue reminder{computed.overdue.length > 1 ? "s" : ""}!</p>
            <button
              onClick={() => setFilterTab("overdue")}
              className="text-sm font-bold text-[#ff8fab] underline mt-1 block"
            >
              View overdue tasks →
            </button>
          </div>
        </div>
      )}

      {/* ── REMINDERS LIST ────────────────────────────────────────────────────── */}
      <div className="space-y-8">
        {filterTab === "all" ? (
          <>
            {/* Active Schedule Section */}
            <div>
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <span>⏰ Study Schedule</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-pink-100 dark:bg-pink-950/40 text-pink-500 font-bold">
                  {upcomingList.length}
                </span>
              </h3>
              {upcomingList.length === 0 ? (
                <div className={`rounded-[30px] p-8 text-center border-2 border-dashed ${darkMode ? "border-[#3b3255] text-white/40" : "border-[#ffd6de] text-[#7a5230]/40"}`}>
                  No active or upcoming reminders. Click Add Reminder above to schedule a practice session!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {upcomingList.map((reminder) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder}
                      onToggle={toggleCompleted}
                      onEdit={openEditModal}
                      onDelete={handleDelete}
                      categoryMap={Object.fromEntries(CATEGORIES.map((c) => [c.name, c]))}
                      priorityMap={PRIORITIES}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Completed Tasks Section */}
            <div className="pt-4">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <span>✓ Completed Tasks</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-950/40 text-green-500 font-bold">
                  {completedList.length}
                </span>
              </h3>
              {completedList.length === 0 ? (
                <div className={`rounded-[30px] p-8 text-center border-2 border-dashed ${darkMode ? "border-[#3b3255] text-white/40" : "border-[#ffd6de] text-[#7a5230]/40"}`}>
                  Completed tasks will appear here. Keep up the high productivity!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {completedList.map((reminder) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder}
                      onToggle={toggleCompleted}
                      onEdit={openEditModal}
                      onDelete={handleDelete}
                      categoryMap={Object.fromEntries(CATEGORIES.map((c) => [c.name, c]))}
                      priorityMap={PRIORITIES}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          /* Filtered Tab List */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayList.length === 0 ? (
              <div className={`col-span-full rounded-[30px] p-8 sm:p-12 text-center border-2 ${darkMode ? "bg-[#2a243d] border-[#3b3255]" : "bg-white border-[#ffd6de]"} shadow-inner`}>
                <p className="text-5xl mb-4">
                  {filterTab === "overdue" ? "🎉" : filterTab === "today" ? "📅" : filterTab === "upcoming" ? "⏰" : "📝"}
                </p>
                <p className="font-black text-xl opacity-80">
                  {filterTab === "overdue"
                    ? "All caught up! No overdue reminders."
                    : filterTab === "today"
                      ? "No study reminders scheduled for today."
                      : filterTab === "upcoming"
                        ? "Nothing in the pipeline yet."
                        : "Your schedule is currently clear."}
                </p>
                <p className="text-sm opacity-50 mt-2 max-w-sm mx-auto">
                  Add custom reminders or let the study companion seed daily tasks.
                </p>
              </div>
            ) : (
              displayList.map((reminder) => (
                <ReminderCard
                  key={reminder.id}
                  reminder={reminder}
                  onToggle={toggleCompleted}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                  categoryMap={Object.fromEntries(CATEGORIES.map((c) => [c.name, c]))}
                  priorityMap={PRIORITIES}
                />
              ))
            )}
          </div>
        )}
      </div>

      {/* ── MODAL ─────────────────────────────────────────────────────────────── */}
      {modalOpen && (
        <ReminderModal
          isOpen={modalOpen}
          reminder={editingReminder}
          onClose={() => {
            setModalOpen(false)
            setEditingReminder(null)
          }}
          onSave={handleSaveReminder}
          categories={CATEGORIES}
          priorities={PRIORITIES}
        />
      )}
    </PageLayout>
  )
}

export default Reminders
