export function generateDailyPlan(tasks = []) {

  if (!tasks.length) {
    return {
      message: "No tasks found. Add something to get started 🚀",
      plan: []
    }
  }

  // sort by priority (high first)
  const sorted = [...tasks].sort((a, b) => {
    const priorityWeight = {
      high: 3,
      medium: 2,
      low: 1
    }

    return (
      (priorityWeight[b.priority] || 1) -
      (priorityWeight[a.priority] || 1)
    )
  })

  // pick top tasks for today
  const todayPlan = sorted.slice(0, 5)

  return {
    message: "Your optimized plan for today 🔥",
    plan: todayPlan
  }
}