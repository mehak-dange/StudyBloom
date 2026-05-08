export function getProductivityScore({ projects, books, streak }) {
  const projectScore = projects.length * 10
  const bookScore = books.length * 6
  const streakScore = streak * 8

  return projectScore + bookScore + streakScore
}

export function getLevel(score) {
  if (score < 30) return "Beginner 🌱"
  if (score < 80) return "Consistent 🔥"
  if (score < 150) return "Focused 🚀"
  return "Power Learner 💎"
}

export function getInsights({ projects, books, streak }) {

  const insights = []

  if (projects.length === 0) {
    insights.push("Start adding projects to build your portfolio 🚀")
  } else if (projects.length < 3) {
    insights.push("Good start! Try adding more hackathon or GitHub projects 💻")
  } else {
    insights.push("Strong project activity! Keep building consistently 🔥")
  }

  if (books.length === 0) {
    insights.push("Start reading to improve communication 📚")
  } else if (books.length < 3) {
    insights.push("Nice reading habit building up 💖")
  } else {
    insights.push("Great reading discipline! Keep it going 📖")
  }

  if (streak < 3) {
    insights.push("Try maintaining a 3-day study streak 🔁")
  } else if (streak < 7) {
    insights.push("Good streak! You're becoming consistent 🔥")
  } else {
    insights.push("Excellent discipline! Strong consistency 💎")
  }

  return insights
}