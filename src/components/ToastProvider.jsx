import { createContext, useContext, useCallback, useState } from "react"
import { X, CheckCircle, AlertCircle, Info } from "lucide-react"

const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback(
    ({ type = "info", title, message, duration = 4000 }) => {
      const id = Date.now().toString()
      const toast = { id, type, title, message }

      setToasts((prev) => [...prev, toast])

      if (duration > 0) {
        setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }, duration)
      }

      return id
    },
    []
  )

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="fixed bottom-24 sm:bottom-8 right-4 sm:right-6 z-50 space-y-3 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="animate-in fade-in slide-in-from-right-4 pointer-events-auto"
          >
            <ToastCard {...toast} onClose={() => removeToast(toast.id)} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function ToastCard({ type, title, message, onClose }) {
  const bgColor = {
    success: "bg-[#d4edda] border-[#28a745]",
    error: "bg-[#f8d7da] border-[#f5222d]",
    warning: "bg-[#fff3cd] border-[#ffc107]",
    info: "bg-[#d1ecf1] border-[#17a2b8]",
  }[type] || "bg-[#d1ecf1] border-[#17a2b8]"

  const textColor = {
    success: "text-[#155724]",
    error: "text-[#721c24]",
    warning: "text-[#856404]",
    info: "text-[#0c5460]",
  }[type] || "text-[#0c5460]"

  const Icon = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertCircle,
    info: Info,
  }[type] || Info

  return (
    <div className={`border-l-4 rounded-lg p-4 max-w-sm ${bgColor} shadow-lg flex items-start gap-3`}>
      <Icon className={`flex-shrink-0 ${textColor}`} size={20} />
      <div className="flex-1 min-w-0">
        {title && <p className={`font-bold ${textColor}`}>{title}</p>}
        {message && <p className={`text-sm mt-1 ${textColor} opacity-90`}>{message}</p>}
      </div>
      <button
        onClick={onClose}
        className={`flex-shrink-0 ${textColor} opacity-50 hover:opacity-100 transition-opacity`}
      >
        <X size={18} />
      </button>
    </div>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error("useToast must be used within ToastProvider")
  }
  return context
}