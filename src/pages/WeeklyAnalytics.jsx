import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"



function WeeklyGoals() {

  const [goals, setGoals] = useState([])

  const [input, setInput] = useState("")



  useEffect(() => {

    const savedGoals =

      JSON.parse(

        localStorage.getItem("weeklyGoals")

      ) || []



    setGoals(savedGoals)

  }, [])





  useEffect(() => {

    localStorage.setItem(

      "weeklyGoals",

      JSON.stringify(goals)

    )

  }, [goals])





  function addGoal() {

    if (!input.trim()) return



    const newGoal = {

      id: Date.now(),

      text: input,

      completed: false,

    }



    setGoals([

      ...goals,

      newGoal,

    ])



    setInput("")

  }





  function toggleGoal(id) {

    const updatedGoals =

      goals.map((goal) =>

        goal.id === id

          ?

          {

            ...goal,

            completed:

              !goal.completed,

          }

          :

          goal

      )



    setGoals(updatedGoals)

  }





  function deleteGoal(id) {

    const filteredGoals =

      goals.filter(

        (goal) => goal.id !== id

      )



    setGoals(filteredGoals)

  }





  const completedGoals =

    goals.filter(

      (goal) => goal.completed

    ).length



  const pendingGoals =

    goals.length - completedGoals





  return (

    <PageLayout>

      <div className="p-6 md:p-10">

        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

          <div>

            <h1 className="text-5xl font-black">

              Weekly Goals 🎯

            </h1>



            <p className="opacity-70 mt-2 text-lg">

              Track your weekly progress ✨

            </p>

          </div>

        </div>





        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white dark:bg-[#352f44] rounded-3xl p-6 shadow-lg">

            <h2 className="text-xl font-bold opacity-70">

              Total Goals

            </h2>



            <p className="text-5xl font-black mt-4">

              {goals.length}

            </p>

          </div>





          <div className="bg-white dark:bg-[#352f44] rounded-3xl p-6 shadow-lg">

            <h2 className="text-xl font-bold opacity-70">

              Completed

            </h2>



            <p className="text-5xl font-black mt-4 text-green-500">

              {completedGoals}

            </p>

          </div>





          <div className="bg-white dark:bg-[#352f44] rounded-3xl p-6 shadow-lg">

            <h2 className="text-xl font-bold opacity-70">

              Pending

            </h2>



            <p className="text-5xl font-black mt-4 text-pink-500">

              {pendingGoals}

            </p>

          </div>

        </div>





        {/* ADD GOAL */}

        <div className="bg-white dark:bg-[#352f44] rounded-3xl p-6 shadow-lg mb-10">

          <h2 className="text-3xl font-black mb-6">

            Add New Goal ✨

          </h2>



          <div className="flex flex-col md:flex-row gap-4">

            <input

              type="text"

              placeholder="Enter your weekly goal..."

              value={input}

              onChange={(e) =>

                setInput(e.target.value)

              }

              className="flex-1 p-5 rounded-2xl border-2 border-pink-200 dark:bg-[#2a2438] outline-none"

            />



            <button

              onClick={addGoal}

              className="bg-gradient-to-r from-pink-400 to-purple-500 text-white px-8 py-5 rounded-2xl font-black hover:scale-105 transition-all"

            >

              Add Goal 🌸

            </button>

          </div>

        </div>





        {/* GOALS LIST */}

        <div className="space-y-5">

          {

            goals.length === 0

              ?

              (

                <div className="bg-white dark:bg-[#352f44] rounded-3xl p-10 shadow-lg text-center">

                  <h2 className="text-3xl font-black">

                    No Goals Yet 🌸

                  </h2>



                  <p className="opacity-70 mt-4">

                    Add your first weekly goal ✨

                  </p>

                </div>

              )

              :

              (

                goals.map((goal) => (

                  <div

                    key={goal.id}

                    className="bg-white dark:bg-[#352f44] rounded-3xl p-6 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-5"

                  >

                    <div className="flex items-center gap-4">

                      <input

                        type="checkbox"

                        checked={goal.completed}

                        onChange={() =>

                          toggleGoal(goal.id)

                        }

                        className="w-6 h-6"

                      />



                      <h2

                        className={`text-2xl font-bold

                        ${

                          goal.completed

                            ?

                            "line-through opacity-50"

                            :

                            ""

                        }

                        `}

                      >

                        {goal.text}

                      </h2>

                    </div>





                    <button

                      onClick={() =>

                        deleteGoal(goal.id)

                      }

                      className="bg-red-400 hover:bg-red-500 text-white px-6 py-3 rounded-2xl font-bold"

                    >

                      Delete

                    </button>

                  </div>

                ))

              )

          }

        </div>

      </div>

    </PageLayout>

  )
}

export default WeeklyGoals