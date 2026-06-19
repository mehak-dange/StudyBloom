import { useState } from "react"
import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"

// ── Image compression ─────────────────────────────────────────────────────────
// Compresses certificate images before storing to stay under Firestore's
// 1MB document size limit. PDFs are stored as-is (base64) but warned about.
function compressImage(file, maxWidth = 800, quality = 0.75) {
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

// ── Certificate Modal ─────────────────────────────────────────────────────────
// Supports both image certificates (jpg/png) and PDF certificates.
// PDFs open in an <iframe> inside the modal; images display as full previews.
function CertificateModal({ hackathon, onClose }) {
  if (!hackathon) return null

  const cert = hackathon.certificate
  const isPdf = cert && cert.startsWith("data:application/pdf")

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-[#2a243d] rounded-[30px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#ffd6de]">
          <div>
            <h3 className="text-2xl font-black">{hackathon.name} 🏆</h3>
            <p className="opacity-60 text-sm mt-1">
              {isPdf ? "PDF Certificate" : "Certificate Image"}
            </p>
          </div>
          <div className="flex gap-3 items-center">
            {/* DOWNLOAD BUTTON */}
            <a
              href={cert}
              download={`${hackathon.name}-certificate`}
              className="bg-[#ffe5ec] text-[#ff8fab] px-4 py-2 rounded-xl font-black text-sm"
            >
              Download ⬇
            </a>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#ff8fab] text-white font-black text-xl flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>

        {/* MODAL CONTENT */}
        <div className="p-4">
          {isPdf ? (
            // PDF: render in iframe
            <iframe
              src={cert}
              className="w-full rounded-2xl"
              style={{ height: "70vh" }}
              title="Certificate PDF"
            />
          ) : (
            // Image: render full size
            <img
              src={cert}
              alt="Certificate"
              className="w-full rounded-2xl object-contain max-h-[70vh]"
            />
          )}
        </div>
      </div>
    </div>
  )
}

function Hackathons() {
  const [hackathons, setHackathons, hydrated] = useSyncedUserState("hackathons", [])

  const [name, setName] = useState("")
  const [college, setCollege] = useState("")
  const [date, setDate] = useState("")
  const [role, setRole] = useState("")
  const [achievement, setAchievement] = useState("")
  const [certificate, setCertificate] = useState("")
  const [certType, setCertType] = useState("") // "image" | "pdf"
  const [saving, setSaving] = useState(false)
  const [modalHackathon, setModalHackathon] = useState(null)

  async function uploadCertificate(e) {
    const file = e.target.files[0]
    if (!file) return

    if (file.type === "application/pdf") {
      // PDF: store as base64 (warn if large)
      const reader = new FileReader()
      reader.onloadend = () => {
        setCertificate(reader.result)
        setCertType("pdf")
      }
      reader.readAsDataURL(file)
    } else {
      // Image: compress before storing
      const compressed = await compressImage(file)
      setCertificate(compressed)
      setCertType("image")
    }
  }

  function addHackathon() {
    if (!name || saving) return
    setSaving(true)

    // ROOT CAUSE FIX: Functional updater pattern.
    // Old:  setHackathons([...hackathons, newItem])
    //   "hackathons" in the closure may be a stale snapshot-in-progress value
    //   → spreads empty/old array → wipes all existing items → Firestore echo
    //   restores old data without the new item → item disappears.
    //
    // Fixed: setHackathons(prev => [...prev, newItem])
    //   React guarantees prev is always the latest committed state.
    setHackathons((prev) => [
      ...(Array.isArray(prev) ? prev : []),
      { name, college, date, role, achievement, certificate },
    ])

    setName("")
    setCollege("")
    setDate("")
    setRole("")
    setAchievement("")
    setCertificate("")
    setCertType("")
    setSaving(false)
  }

  function deleteHackathon(index) {
    setHackathons((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <PageLayout title="Hackathons 🏆">

      {/* CERTIFICATE MODAL */}
      <CertificateModal
        hackathon={modalHackathon}
        onClose={() => setModalHackathon(null)}
      />

      {/* ADD FORM */}
      <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md">
        <h2 className="text-3xl font-black mb-6">Add Hackathon ✨</h2>

        <div className="grid md:grid-cols-2 gap-5">
          <input
            type="text"
            placeholder="Hackathon Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-4 rounded-2xl border"
          />
          <input
            type="text"
            placeholder="College / Organization"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            className="p-4 rounded-2xl border"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-4 rounded-2xl border"
          />
          <input
            type="text"
            placeholder="Your Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="p-4 rounded-2xl border"
          />
        </div>

        <textarea
          placeholder="Achievement / Experience ✨"
          value={achievement}
          onChange={(e) => setAchievement(e.target.value)}
          className="w-full mt-5 p-4 rounded-2xl border h-[120px]"
        />

        {/* CERTIFICATE UPLOAD — accepts both image and PDF */}
        <div className="mt-6 flex items-center gap-4 flex-wrap">
          <label className="bg-[#ff8fab] text-white px-6 py-4 rounded-2xl font-black cursor-pointer inline-block">
            Upload Certificate 📄
            <input
              type="file"
              accept="image/*,application/pdf"
              hidden
              onChange={uploadCertificate}
            />
          </label>
          {certificate && (
            <span className="text-green-600 font-bold">
              ✓ {certType === "pdf" ? "PDF" : "Image"} ready
            </span>
          )}
        </div>

        <button
          onClick={addHackathon}
          disabled={!hydrated || saving}
          className="w-full mt-8 bg-[#ff8fab] text-white py-4 rounded-[25px] text-xl font-black disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Hackathon 🚀"}
        </button>
      </div>

      {/* HACKATHON LIST */}
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        {hackathons.map((hackathon, index) => (
          <div
            key={index}
            className="bg-white dark:bg-[#2a243d] rounded-[35px] p-6 shadow-md"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-black">{hackathon.name}</h2>
                <p className="mt-2 opacity-70">{hackathon.college}</p>
              </div>
              <div className="text-5xl">🏆</div>
            </div>

            <div className="mt-6 space-y-3">
              <p><span className="font-black">📅 Date:</span> {hackathon.date}</p>
              <p><span className="font-black">👩‍💻 Role:</span> {hackathon.role}</p>
              <p><span className="font-black">✨ Achievement:</span> {hackathon.achievement}</p>
            </div>

            {hackathon.certificate && (
              <div className="mt-6">
                {/* Thumbnail preview for images, PDF icon for PDFs */}
                {hackathon.certificate.startsWith("data:application/pdf") ? (
                  <div className="w-full h-[120px] bg-[#fff0f6] dark:bg-[#3b3255] rounded-[20px] flex flex-col items-center justify-center border">
                    <span className="text-5xl">📄</span>
                    <p className="mt-2 font-bold opacity-70">PDF Certificate</p>
                  </div>
                ) : (
                  <img
                    src={hackathon.certificate}
                    alt=""
                    className="rounded-[20px] w-full h-[180px] object-cover border cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setModalHackathon(hackathon)}
                  />
                )}

                {/* VIEW CERTIFICATE BUTTON */}
                <button
                  onClick={() => setModalHackathon(hackathon)}
                  className="w-full mt-3 bg-[#fff0f6] dark:bg-[#3b3255] text-[#ff8fab] py-3 rounded-[20px] font-black"
                >
                  View Certificate 🏅
                </button>
              </div>
            )}

            <button
              onClick={() => deleteHackathon(index)}
              className="w-full mt-4 bg-[#ffe5ec] dark:bg-[#3b3255] text-[#ff4d6d] py-4 rounded-[25px] font-black"
            >
              Delete Hackathon 🗑
            </button>
          </div>
        ))}
      </div>

    </PageLayout>
  )
}

export default Hackathons