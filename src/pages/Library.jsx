import { useState } from "react"
import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"

// ── Image compression ─────────────────────────────────────────────────────────
// Keeps book covers well under Firestore's 1MB document limit.
// Raw images can be 2–5MB; compressed to max 500px width they're ~50–80KB.
function compressImage(file, maxWidth = 500, quality = 0.7) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement("canvas")
        const scale = Math.min(1, maxWidth / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        const ctx = canvas.getContext("2d")
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL("image/jpeg", quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

// ── Cover Preview Modal ───────────────────────────────────────────────────────
function CoverModal({ src, title, onClose }) {
  if (!src) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-white dark:bg-[#2a243d] rounded-[30px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#ffc6ff]">
          <h3 className="text-2xl font-black">{title} 📚</h3>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#ff8fab] text-white font-black text-xl flex items-center justify-center"
          >
            ✕
          </button>
        </div>
        <div className="p-4">
          <img src={src} alt="" className="w-full rounded-2xl object-contain max-h-[70vh]" />
        </div>
      </div>
    </div>
  )
}

function Library() {
  const [books, setBooks, hydrated] = useSyncedUserState("books", [])

  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [summary, setSummary] = useState("")
  const [rating, setRating] = useState("")
  const [cover, setCover] = useState("")
  const [saving, setSaving] = useState(false)
  const [modalBook, setModalBook] = useState(null)

  async function uploadCover(e) {
    const file = e.target.files[0]
    if (!file) return
    const compressed = await compressImage(file)
    setCover(compressed)
  }

  function addBook() {
    if (!title || !author || saving) return
    setSaving(true)

    // ROOT CAUSE FIX: Functional updater guarantees we always spread the
    // latest committed state, not a potentially stale closure reference.
    // Old pattern:  setBooks([...books, newBook])  ← race condition
    // Fixed pattern: setBooks(prev => [...prev, newBook]) ← always safe
    setBooks((prev) => [
      ...(Array.isArray(prev) ? prev : []),
      { title, author, summary, rating, cover },
    ])

    setTitle("")
    setAuthor("")
    setSummary("")
    setRating("")
    setCover("")
    setSaving(false)
  }

  function deleteBook(index) {
    setBooks((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <PageLayout title="My Library 📚">

      {/* COVER PREVIEW MODAL */}
      <CoverModal
        src={modalBook?.cover}
        title={modalBook?.title}
        onClose={() => setModalBook(null)}
      />

      {/* ADD BOOK */}
      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#ffc6ff]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-4xl font-black">Reading Tracker ✨</h2>
            <p className="mt-3 opacity-70 text-lg">Track your reading journey beautifully 🌸</p>
          </div>
          <div className="text-7xl">📖</div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-10">
          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-5 rounded-2xl border"
          />
          <input
            type="text"
            placeholder="Author Name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="p-5 rounded-2xl border"
          />
        </div>

        <input
          type="number"
          placeholder="Rating /10 ⭐"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="w-full mt-5 p-5 rounded-2xl border"
        />

        <textarea
          placeholder="What did you understand from this book? ✨"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full mt-5 p-5 rounded-2xl border h-[150px]"
        />

        <div className="mt-6 flex items-center gap-4 flex-wrap">
          <label className="bg-[#ff8fab] text-white px-6 py-4 rounded-2xl font-black cursor-pointer inline-block">
            Upload Book Cover 📸
            <input type="file" accept="image/*" hidden onChange={uploadCover} />
          </label>
          {cover && (
            <span className="text-green-600 font-bold">✓ Cover ready</span>
          )}
        </div>

        <button
          onClick={addBook}
          disabled={!hydrated || saving}
          className="w-full mt-8 bg-[#ff8fab] text-white py-5 rounded-[30px] text-xl font-black disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Book 📚"}
        </button>
      </div>

      {/* BOOK LIST */}
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        {books.map((book, index) => (
          <div
            key={index}
            className="bg-white dark:bg-[#2a243d] rounded-[40px] p-6 shadow-md border-2 border-[#ffc6ff]"
          >
            <div className="flex justify-between items-start gap-5">
              <div>
                <h2 className="text-3xl font-black">{book.title}</h2>
                <p className="mt-2 opacity-70">by {book.author}</p>
              </div>
              <div className="text-5xl">📚</div>
            </div>

            {book.cover && (
              <div className="mt-6">
                <img
                  src={book.cover}
                  alt=""
                  className="rounded-[30px] w-full h-[220px] object-cover border cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setModalBook(book)}
                />
                {/* VIEW COVER BUTTON */}
                <button
                  onClick={() => setModalBook(book)}
                  className="w-full mt-3 bg-[#fff0ff] dark:bg-[#3b3255] text-[#cc88ff] py-3 rounded-[20px] font-black"
                >
                  View Cover 🔍
                </button>
              </div>
            )}

            <div className="mt-6">
              <p className="leading-8">{book.summary}</p>
            </div>

            {book.rating && (
              <div className="mt-6 bg-[#fff0f6] dark:bg-[#3b3255] rounded-[25px] px-5 py-4 font-black inline-block">
                ⭐ {book.rating}/10
              </div>
            )}

            <button
              onClick={() => deleteBook(index)}
              className="w-full mt-6 bg-[#ffe5ec] dark:bg-[#3b3255] text-[#ff4d6d] py-4 rounded-[25px] font-black"
            >
              Delete Book 🗑
            </button>
          </div>
        ))}
      </div>

    </PageLayout>
  )
}

export default Library