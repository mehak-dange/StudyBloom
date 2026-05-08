import { useEffect, useState } from "react"

import { Link } from "react-router-dom"

import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"



function DailyPlanner() {

  const defaultTasks = [

    {
      category: "Morning Routine ☀️",
      tasks: [
        { text: "Wake Up Early 🌞", completed: false },
        { text: "Revision 📚", completed: false },
        { text: "Aptitude Practice 🧠", completed: false },
      ],
    },

    {
      category: "Coding Session 💻",
      tasks: [
        { text: "DSA Practice 🚀", completed: false },
        { text: "Java Learning ☕", completed: false },
        { text: "Project Development 🌸", completed: false },
      ],
    },

    {
      category: "Growth Time ✨",
      tasks: [
        { text: "Read Books 📖", completed: false },
        { text: "English Speaking 🗣️", completed: false },
      ],
    },

    {
      category: "Night Routine 🌙",
      tasks: [
        { text: "Plan Tomorrow 📅", completed: false },
        { text: "Self Reflection 💖", completed: false },
      ],
    },

  ]



  const today = new Date().toLocaleDateString()
  const [plannerDate, setPlannerDate, plannerDateHydrated] = useSyncedUserState("plannerDate", today)
  const [plannerData, setPlannerData, plannerHydrated] = useSyncedUserState("dailyPlanner", defaultTasks)
  const [streak, setStreak] = useSyncedUserState("streak", 0)
  const [lastActiveDate, setLastActiveDate] = useSyncedUserState("lastActiveDate", "")
  const [, setPlannerProgressHistory] = useSyncedUserState("plannerProgressHistory", {})

  useEffect(() => {
    if (plannerDate !== today) {
      setPlannerDate(today)
      setPlannerData(defaultTasks)
    }
  }, [plannerDate, setPlannerDate, setPlannerData, today])



  useEffect(() => {

    updatePlannerAnalytics()



    const completedCount =
      plannerData
        .flatMap((group) => group.tasks)
        .filter((task) => task.completed)
        .length



    if (completedCount > 0) {

      if (lastActiveDate !== today) {
        setStreak(Number(streak || 0) + 1)
        setLastActiveDate(today)

      }

    }

  }, [plannerData, lastActiveDate, setLastActiveDate, setStreak, streak, today])



  function toggleTask(categoryIndex, taskIndex) {

    const updatedPlanner = [...plannerData]



    updatedPlanner[categoryIndex]
      .tasks[taskIndex]
      .completed =

      !updatedPlanner[categoryIndex]
        .tasks[taskIndex]
        .completed



    setPlannerData(updatedPlanner)

  }



  function updatePlannerAnalytics() {

    const completedCount =
      plannerData
        .flatMap((group) => group.tasks)
        .filter((task) => task.completed)
        .length



    setPlannerProgressHistory((prev) => ({
      ...prev,
      [today]: completedCount,
    }))

  }



  const allTasks = plannerData.flatMap(
    (group) => group.tasks
  )



  const completedTasks =
    allTasks.filter(
      (task) => task.completed
    ).length



  const progress =
    Math.round(
      (completedTasks / allTasks.length) * 100
    )

  if (!plannerHydrated || !plannerDateHydrated) {
    return (
      <PageLayout title="Daily Planner 📅">
        <div className="bg-white dark:bg-[#352f44] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6de]">
          <p className="text-xl font-bold opacity-80">Syncing planner...</p>
        </div>
      </PageLayout>
    )
  }



  return (

    <PageLayout title="Daily Planner 📅">

      {/* TOP CARD */}

      <div className="bg-white dark:bg-[#352f44] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6de]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-4xl font-black">
              Daily Routine 🌸
            </h2>

            <p className="mt-4 text-lg opacity-70">
              Stay consistent every single day ✨
            </p>

          </div>



          <div className="text-center">

            <div className="text-7xl">
              📅
            </div>

            <p className="text-5xl font-black mt-3">
              {progress}%
            </p>

          </div>

        </div>



        <div className="w-full bg-[#ffe5ec] rounded-full h-6 mt-8 overflow-hidden">

          <div
            className="bg-[#ff8fab] h-6 rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

      </div>



      {/* ROUTINES */}

      <div className="space-y-10 mt-10">

        {
          plannerData.map(
            (group, categoryIndex) => (

              <div
                key={categoryIndex}
                className="bg-white dark:bg-[#352f44] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6de]"
              >

                <h2 className="text-3xl font-black mb-8">
                  {group.category}
                </h2>



                <div className="space-y-5">

                  {
                    group.tasks.map(
                      (task, taskIndex) => (

                        <div
                          key={taskIndex}
                          className="bg-[#fff0f6] dark:bg-[#4b4366] rounded-[30px] p-5 flex justify-between items-center"
                        >

                          <p className={`

                            text-xl font-bold

                            ${task.completed
                              ? "line-through opacity-60"
                              : ""
                            }

                          `}>

                            {task.text}

                          </p>



                          <button

                            onClick={() =>
                              toggleTask(
                                categoryIndex,
                                taskIndex
                              )
                            }

                            className={`

                              w-14 h-14
                              rounded-full
                              border-4
                              text-2xl
                              font-black

                              ${task.completed

                                ?

                                "bg-[#ff8fab] text-white border-[#ff8fab]"

                                :

                                "border-[#ffd6de]"

                              }

                            `}
                          >

                            {
                              task.completed
                                ? "✓"
                                : ""
                            }

                          </button>

                        </div>

                      )
                    )
                  }

                </div>

              </div>

            )
          )
        }

      </div>



      {/* BUTTONS */}

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <Link
          to="/analytics"
          className="bg-[#ff8fab] text-white py-5 rounded-[30px] text-center text-xl font-black shadow-md"
        >
          Open Analytics 📈
        </Link>



        <button

          onClick={() => {

            setPlannerData(defaultTasks)

          }}

          className="bg-[#ffe5ec] dark:bg-[#4b4366] py-5 rounded-[30px] text-xl font-black shadow-md"
        >
          Reset Planner 🔄
        </button>

      </div>

    </PageLayout>

  )
}

export default DailyPlanner
