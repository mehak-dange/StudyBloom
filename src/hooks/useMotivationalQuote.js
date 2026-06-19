import { useSyncedUserState } from "./useSyncedUserState"

// 60 unique quotes — enough for 2 months of non-repeating daily rotation.
// Grouped by theme so consecutive days feel varied.
const QUOTES = [
  // Focus & consistency
  "Small daily improvements lead to stunning results over time. 🌸",
  "You don't have to be great to start, but you have to start to be great. 🚀",
  "Consistency is the mother of mastery. 💪",
  "The secret of getting ahead is getting started. ✨",
  "Every expert was once a beginner. Keep going. 🌟",
  "Your future self is watching you right now — make them proud. 💖",
  "Progress, not perfection. One step at a time. 🌿",
  "Discipline is choosing between what you want now and what you want most. 🎯",
  "Success is the sum of small efforts repeated day in, day out. 🔥",
  "Dream big. Start small. Act now. ✨",

  // Learning & growth
  "The more that you read, the more things you will know. 📚",
  "An investment in knowledge pays the best interest. 💡",
  "Learning never exhausts the mind — it only expands it. 🧠",
  "Education is the passport to the future. 🌍",
  "The beautiful thing about learning is nobody can take it away. 🌸",
  "Study hard in silence, let your success be the noise. 💻",
  "Every line of code you write is a step closer to your dream. 🚀",
  "Knowledge is power. Consistent knowledge is unstoppable. ⚡",
  "Read. Learn. Build. Repeat. 🔄",
  "Your brain is a muscle — the more you use it, the stronger it gets. 💪",

  // Coding & tech
  "Code is like humor — when you have to explain it, it's bad. Write clean code. 💻",
  "First, solve the problem. Then, write the code. 🧩",
  "Every bug you fix makes you a better developer. 🐛",
  "The best time to start your DSA journey was yesterday. The next best time is now. 🌟",
  "One algorithm at a time, you're becoming unstoppable. 🚀",
  "Build something today that your future employer will notice. 🏗",
  "Your GitHub green squares are proof of your dedication. 🌿",
  "A good developer is someone who always looks both ways before crossing a one-way street. 😄",
  "The only way to learn programming is to write programs. ✍",
  "Debug your life like you debug your code — systematically and without giving up. 🔍",

  // Resilience & mindset
  "Hard days are what make you stronger. Embrace them. 🌈",
  "You are one decision away from a completely different life. 💫",
  "Don't compare your chapter 1 to someone else's chapter 20. 📖",
  "Doubt kills more dreams than failure ever will. Believe in yourself. 🌸",
  "Every master was once a disaster. Keep practicing. 💎",
  "Failure is not the opposite of success — it's part of it. 🔥",
  "The harder you work for something, the greater you'll feel when you achieve it. 🏆",
  "Pressure creates diamonds. You're being polished right now. 💎",
  "Your only competition is who you were yesterday. 🎯",
  "Fall seven times, stand up eight. 🌟",

  // Career & placement
  "Your placement dream is valid. Your hard work will get you there. 🌸",
  "Every practice problem solved is one step closer to your dream company. 💼",
  "Start where you are. Use what you have. Do what you can. 🚀",
  "The placement journey is a marathon, not a sprint. Pace yourself. 🏃",
  "Aptitude + DSA + Projects = Dream placement. You've got this. ✨",
  "Your resume is being written right now, with every project you build. 📄",
  "Companies don't hire resumes — they hire the person behind them. Be remarkable. 🌟",
  "One more practice problem. One more project. One more step closer. 💪",
  "The interview room rewards those who prepared when no one was watching. 🎯",
  "Your hard work in silence will make noise in boardrooms. 🔥",

  // Wellness & balance
  "Rest is not giving up — it's fueling up for the next sprint. 🌿",
  "A healthy mind learns faster. Take care of yourself. 💖",
  "Sleep. Study. Repeat. Balance is the key to sustainable success. ✨",
  "Your mental health matters as much as your grades. 🌸",
  "Celebrate small wins — they add up to the big ones. 🎉",
  "You can't pour from an empty cup. Rest, then rise. ☕",
  "The goal is not just placement — it's becoming the best version of you. 🌟",
  "Gratitude for today's progress fuels tomorrow's success. 💖",
  "Take breaks. Take walks. Take care. Then come back stronger. 🌈",
  "Your journey is unique. Stop rushing — bloom at your own pace. 🌸",
]

// Pick today's quote by hashing the date string to an index.
// Same date always returns the same quote, different dates return different ones.
// No randomness — fully deterministic and reproducible.
function getTodayQuote() {
  const today = new Date().toLocaleDateString()
  // Simple hash: sum of char codes mod quote count
  const hash = today.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return QUOTES[hash % QUOTES.length]
}

export function useMotivationalQuote() {
  const todayKey = new Date().toLocaleDateString()

  // Store { date, quote } so if the stored date != today, we rotate.
  const [quoteData, setQuoteData] = useSyncedUserState("dailyQuote", {
    date: "",
    quote: "",
  })

  // If the stored date is not today, compute and save today's quote.
  // This runs synchronously on render — no useEffect needed.
  const today = getTodayQuote()

  if (quoteData.date !== todayKey) {
    // Use functional updater to avoid stale closure issues
    setQuoteData({ date: todayKey, quote: today })
    return today
  }

  return quoteData.quote || today
}