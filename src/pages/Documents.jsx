import { useState } from "react"
import { X, Download, Trash2, FileText, Image as ImageIcon, File } from "lucide-react"
import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"
import { useTheme } from "../context/ThemeContext"

function Documents() {
  const { darkMode } = useTheme()
  const [documents, setDocuments, hydrated] = useSyncedUserState("documents", [])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDoc, setSelectedDoc] = useState(null)
  const [filterType, setFilterType] = useState("all") // all, pdf, image, note

  // ── Upload handler ────────────────────────────────────────────────────────
  function handleFileUpload(e) {
    const file = e.target.files[0]
    if (!file) return

    // Limit file size to 5MB
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be under 5MB")
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const newDoc = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type.startsWith("image/")
          ? "image"
          : file.type === "application/pdf"
            ? "pdf"
            : "file",
        data: reader.result, // base64 encoded
        uploadedAt: new Date().toISOString(),
        size: Math.round(file.size / 1024), // in KB
      }

      setDocuments((prev) => {
        const list = Array.isArray(prev) ? prev : []
        return [newDoc, ...list]
      })
    }
    reader.readAsDataURL(file)
    e.target.value = "" // reset input
  }

  // ── Add text note ─────────────────────────────────────────────────────────
  function addTextNote(title, content) {
    if (!title.trim() || !content.trim()) return

    const newDoc = {
      id: Date.now().toString(),
      name: title,
      type: "note",
      content,
      uploadedAt: new Date().toISOString(),
    }

    setDocuments((prev) => {
      const list = Array.isArray(prev) ? prev : []
      return [newDoc, ...list]
    })
  }

  // ── Delete document ────────────────────────────────────────────────────────
  function deleteDocument(id) {
    if (confirm("Delete this document?")) {
      setDocuments((prev) =>
        (Array.isArray(prev) ? prev : []).filter((d) => d.id !== id)
      )
      if (selectedDoc?.id === id) setSelectedDoc(null)
    }
  }

  // ── Download helper ────────────────────────────────────────────────────────
  function downloadDocument(doc) {
    if (!doc.data) return

    const link = document.createElement("a")
    link.href = doc.data
    link.download = doc.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // ── Safe documents array ──────────────────────────────────────────────────
  const safeDocuments = Array.isArray(documents) ? documents : []

  // ── Filter and search ─────────────────────────────────────────────────────
  let filtered = safeDocuments

  if (filterType !== "all") {
    filtered = filtered.filter((d) => d.type === filterType)
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase()
    filtered = filtered.filter((d) => d.name.toLowerCase().includes(q))
  }

  const sorted = filtered.sort(
    (a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)
  )

  // ── Icon and color by type ────────────────────────────────────────────────
  function getTypeIcon(type) {
    switch (type) {
      case "image":
        return <ImageIcon size={20} />
      case "pdf":
        return <FileText size={20} />
      case "note":
        return <FileText size={20} />
      default:
        return <File size={20} />
    }
  }

  function getTypeColor(type) {
    switch (type) {
      case "image":
        return "bg-[#ffe5ec] dark:bg-[#3b3255] text-pink-600"
      case "pdf":
        return "bg-[#ffebee] dark:bg-[#3b2a2e] text-red-600"
      case "note":
        return "bg-[#efe7ff] dark:bg-[#3b3355] text-purple-600"
      default:
        return "bg-[#f0f8ff] dark:bg-[#2a3d4b] text-blue-600"
    }
  }

  return (
    <PageLayout title="Documents & Notes 📄">

      {/* ── UPLOAD SECTION ──────────────────────────────────────────────────── */}
      <div className={`rounded-[35px] sm:rounded-[40px] p-5 sm:p-8 border-2 mb-6 ${darkMode ? "bg-[#2a243d] border-[#3b3255]" : "bg-white border-[#ffd6de]"}`}>
        <h2 className="text-2xl sm:text-3xl font-black mb-4">Add Documents 📤</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {/* Upload image/PDF */}
          <label className="flex items-center justify-center gap-3 p-4 sm:p-6 rounded-[25px] border-2 border-dashed border-[#ff8fab] bg-[#fff0f6] dark:bg-[#3b3255] cursor-pointer hover:bg-[#ffe5ec] dark:hover:bg-[#4b4366] transition-all active:scale-95">
            <ImageIcon size={22} className="text-[#ff8fab]" />
            <span className="font-black text-sm sm:text-base text-[#ff8fab]">
              Upload File (Image/PDF)
            </span>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              hidden
              className="hidden"
            />
          </label>

          {/* Quick note button */}
          <button
            onClick={() => {
              const title = prompt("Note title:")
              if (title) {
                const content = prompt("Note content:")
                if (content) addTextNote(title, content)
              }
            }}
            className="flex items-center justify-center gap-3 p-4 sm:p-6 rounded-[25px] border-2 border-dashed border-[#90caf9] bg-[#e3f2fd] dark:bg-[#1e2a3d] cursor-pointer hover:bg-[#bbdefb] dark:hover:bg-[#2d3f5e] transition-all active:scale-95"
          >
            <FileText size={22} className="text-[#90caf9]" />
            <span className="font-black text-sm sm:text-base text-[#90caf9]">
              Add Quick Note
            </span>
          </button>
        </div>

        <p className="text-xs sm:text-sm opacity-50 mt-3 font-bold">
          ✨ Max file size: 5MB. Supported: JPG, PNG, PDF
        </p>
      </div>

      {/* ── SEARCH & FILTER ─────────────────────────────────────────────────── */}
      <div className="space-y-3 mb-6">
        {/* Search input */}
        <input
          type="text"
          placeholder="🔍 Search by document name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full p-4 rounded-[25px] border-2 focus:outline-none focus:border-[#ff8fab] transition-colors ${darkMode ? "bg-[#2a243d] border-[#3b3255] text-white" : "bg-white border-[#ffd6de]"}`}
        />

        {/* Filter buttons */}
        <div className="flex gap-2 flex-wrap">
          {["all", "note", "image", "pdf"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`
                px-4 py-2 rounded-full font-bold text-sm transition-all active:scale-95
                ${filterType === type
                  ? "bg-[#ff8fab] text-white"
                  : darkMode
                    ? "bg-[#352f44] text-white/70"
                    : "bg-[#ffe5ec] text-[#7a5230]"
                }
              `}
            >
              {type === "all" ? "📚 All" : type === "note" ? "📝 Notes" : type === "image" ? "🖼 Images" : "📄 PDFs"}
            </button>
          ))}
        </div>

        {/* Result count */}
        <p className="text-xs opacity-50 font-bold">
          {sorted.length} document{sorted.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* ── DOCUMENTS GRID ──────────────────────────────────────────────────── */}
      {sorted.length === 0 ? (
        <div className={`rounded-[35px] p-8 sm:p-12 text-center ${darkMode ? "bg-[#2a243d] border-2 border-[#3b3255]" : "bg-white border-2 border-[#ffd6de]"}`}>
          <p className="text-5xl mb-3">📂</p>
          <p className="font-black text-lg opacity-60">No documents yet</p>
          <p className="text-sm opacity-40 mt-1">Upload PDFs, images, or add notes to get started ✨</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {sorted.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setSelectedDoc(doc)}
              className={`
                text-left p-4 sm:p-5 rounded-[25px] border-2 transition-all active:scale-95
                ${darkMode ? "bg-[#2a243d] border-[#3b3255] hover:border-[#ff8fab]" : "bg-white border-[#ffd6de] hover:border-[#ff8fab]"}
              `}
            >
              {/* Icon */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getTypeColor(doc.type)} mb-3`}>
                {getTypeIcon(doc.type)}
              </div>

              {/* Title */}
              <h3 className="font-black text-sm sm:text-base line-clamp-2 leading-tight mb-2">
                {doc.name}
              </h3>

              {/* Meta */}
              <div className="flex items-center justify-between text-xs opacity-50">
                <span className="capitalize font-bold">{doc.type}</span>
                {doc.size && <span>{doc.size}KB</span>}
              </div>

              {/* Date */}
              <p className="text-[10px] opacity-40 mt-2">
                {new Date(doc.uploadedAt).toLocaleDateString()}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* ── DOCUMENT VIEWER MODAL ───────────────────────────────────────────── */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`
            w-full max-w-3xl max-h-[90vh] rounded-[30px] overflow-hidden
            ${darkMode ? "bg-[#1e1b2e]" : "bg-white"}
          `}>
            {/* Header */}
            <div className={`flex items-center justify-between p-5 sm:p-6 border-b ${darkMode ? "border-[#3b3255]" : "border-[#ffd6de]"}`}>
              <h2 className="font-black text-lg sm:text-xl truncate">{selectedDoc.name}</h2>
              <button
                onClick={() => setSelectedDoc(null)}
                className={`flex-shrink-0 p-2 rounded-xl transition-colors ${darkMode ? "hover:bg-[#352f44]" : "hover:bg-[#ffe5ec]"}`}
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
              {selectedDoc.type === "image" && (
                <img src={selectedDoc.data} alt={selectedDoc.name} className="w-full h-auto" />
              )}

              {selectedDoc.type === "pdf" && (
                <iframe
                  src={selectedDoc.data}
                  className="w-full h-[600px]"
                  title={selectedDoc.name}
                />
              )}

              {selectedDoc.type === "note" && (
                <div className="p-5 sm:p-8">
                  <p className="whitespace-pre-wrap leading-relaxed text-sm sm:text-base opacity-90">
                    {selectedDoc.content}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className={`flex gap-3 p-5 sm:p-6 border-t ${darkMode ? "border-[#3b3255] bg-[#2a243d]" : "border-[#ffd6de] bg-[#fffaf5]"}`}>
              {selectedDoc.data && (
                <button
                  onClick={() => downloadDocument(selectedDoc)}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#90caf9] text-white py-3 rounded-2xl font-bold active:scale-95 transition-all"
                >
                  <Download size={18} />
                  Download
                </button>
              )}
              <button
                onClick={() => deleteDocument(selectedDoc.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold active:scale-95 transition-all ${darkMode ? "bg-[#3b3255] text-red-400 hover:bg-red-400/20" : "bg-[#ffe5ec] text-[#ff8fab]"}`}
              >
                <Trash2 size={18} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </PageLayout>
  )
}

export default Documents