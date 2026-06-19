import { useState } from "react"
import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"

// ── Image Modal ───────────────────────────────────────────────────────────────
function ImageModal({ src, onClose }) {
  if (!src) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-white dark:bg-[#2a243d] rounded-[30px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#ffd6de]">
          <h3 className="text-2xl font-black">Project Screenshot 📸</h3>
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

// ── Image compression ─────────────────────────────────────────────────────────
// ROOT CAUSE FIX 2: Firestore has a 1MB document size limit. Storing raw
// base64 images (500KB–2MB each) caused silent setDoc failures, which meant
// the Firestore snapshot would revert to the last good state — making new
// items disappear. We compress images to max 600px width and 0.7 JPEG quality
// before storing, keeping each image under ~80KB.
function compressImage(file, maxWidth = 600, quality = 0.7) {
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

function Projects() {
  const [projects, setProjects, hydrated] = useSyncedUserState("projects", [])

  const [title, setTitle] = useState("")
  const [github, setGithub] = useState("")
  const [tech, setTech] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")
  const [previewSrc, setPreviewSrc] = useState(null)
  const [saving, setSaving] = useState(false)

  async function uploadImage(e) {
    const file = e.target.files[0]
    if (!file) return
    const compressed = await compressImage(file)
    setImage(compressed)
  }

  function addProject() {
    if (!title || saving) return
    setSaving(true)

    // ROOT CAUSE FIX 1: Use the functional updater form of setProjects.
    // Previously: setProjects([...projects, newItem])
    //   "projects" was captured in the closure at call time. If a Firestore
    //   snapshot had just updated the state, React might still have the old
    //   reference in the closure → spread a stale/empty array → all existing
    //   items wiped → Firestore echo restores old data → new item gone.
    //
    // With the functional updater setProjects(prev => [...prev, newItem]):
    //   React guarantees "prev" is ALWAYS the latest committed state, never
    //   a stale closure value. This completely eliminates the race condition.
    setProjects((prev) => [
      ...(Array.isArray(prev) ? prev : []),
      { title, github, tech, description, image },
    ])

    setTitle("")
    setGithub("")
    setTech("")
    setDescription("")
    setImage("")
    setSaving(false)
  }

  function deleteProject(index) {
    // Functional updater for delete too — same race condition applies.
    setProjects((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <PageLayout title="Projects 🚀">

      {/* IMAGE PREVIEW MODAL */}
      <ImageModal src={previewSrc} onClose={() => setPreviewSrc(null)} />

      {/* ADD PROJECT */}
      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6de]">
        <h2 className="text-4xl font-black">Add New Project ✨</h2>

        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <input
            type="text"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-4 rounded-2xl border"
          />
          <input
            type="text"
            placeholder="GitHub Link"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="p-4 rounded-2xl border"
          />
          <input
            type="text"
            placeholder="Tech Stack"
            value={tech}
            onChange={(e) => setTech(e.target.value)}
            className="p-4 rounded-2xl border"
          />
        </div>

        <textarea
          placeholder="Project Description ✨"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mt-5 p-5 rounded-2xl border h-[140px]"
        />

        <div className="mt-6 flex items-center gap-4 flex-wrap">
          <label className="bg-[#ff8fab] text-white px-6 py-4 rounded-2xl font-black cursor-pointer inline-block">
            Upload Screenshot 📸
            <input type="file" accept="image/*" hidden onChange={uploadImage} />
          </label>
          {image && (
            <span className="text-green-600 font-bold">✓ Image ready</span>
          )}
        </div>

        <button
          onClick={addProject}
          disabled={!hydrated || saving}
          className="w-full mt-8 bg-[#ff8fab] text-white py-5 rounded-[25px] text-xl font-black disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Project 🚀"}
        </button>
      </div>

      {/* PROJECT LIST */}
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white dark:bg-[#2a243d] rounded-[40px] p-6 shadow-md border-2 border-[#ffd6de]"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-black">{project.title}</h2>
                <p className="mt-2 opacity-70">{project.tech}</p>
              </div>
              <div className="text-6xl">🚀</div>
            </div>

            <div className="mt-6">
              <p className="leading-8">{project.description}</p>
            </div>

            {project.image && (
              <div className="mt-6">
                <img
                  src={project.image}
                  alt=""
                  className="rounded-[30px] w-full h-[200px] object-cover border cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setPreviewSrc(project.image)}
                />
                {/* VIEW SCREENSHOT BUTTON */}
                <button
                  onClick={() => setPreviewSrc(project.image)}
                  className="w-full mt-3 bg-[#ffe5ec] dark:bg-[#3b3255] text-[#ff8fab] py-3 rounded-[20px] font-black"
                >
                  View Screenshot 🔍
                </button>
              </div>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="block mt-4 bg-[#ff8fab] text-white text-center py-4 rounded-[25px] font-black"
              >
                Open GitHub 🔗
              </a>
            )}

            <button
              onClick={() => deleteProject(index)}
              className="w-full mt-4 bg-[#ffe5ec] dark:bg-[#3b3255] text-[#ff4d6d] py-4 rounded-[25px] font-black"
            >
              Delete Project 🗑
            </button>
          </div>
        ))}
      </div>

    </PageLayout>
  )
}

export default Projects