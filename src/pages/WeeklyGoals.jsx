import { useEffect, useState } from "react"

import { Link } from "react-router-dom"

import PageLayout from "../components/PageLayout"



function WeeklyGoals() {

  const [goals, setGoals] = useState(

    JSON.parse(
      localStorage.getItem(
        "weeklyGoals"
      )
    ) || []

  )



  const [goalText, setGoalText] =
    useState("")





  useEffect(() => {

    localStorage.setItem(

      "weeklyGoals",

      JSON.stringify(goals)

    )



    updateWeeklyAnalytics()

  }, [goals])





  function addGoal() {

    if (!goalText) return



    const updatedGoals = [

      ...goals,

      {

        text: goalText,
        completed: false,

      },

    ]



    setGoals(updatedGoals)

    setGoalText("")

  }





  function toggleGoal(index) {

    const updatedGoals = [...goals]



    updatedGoals[index].completed =

      !updatedGoals[index].completed



    setGoals(updatedGoals)

  }





  function deleteGoal(index) {

    const updatedGoals =

      goals.filter(

        (_, i) => i !== index

      )



    setGoals(updatedGoals)

  }





  function updateWeeklyAnalytics() {

    const completedGoals =

      goals.filter(
        (goal) => goal.completed
      ).length



    const history =

      JSON.parse(
        localStorage.getItem(
          "weeklyGoalHistory"
        )
      ) || {}



    const today =
      new Date().toLocaleDateString()



    history[today] = completedGoals



    localStorage.setItem(

      "weeklyGoalHistory",

      JSON.stringify(history)

    )

  }





  const completedCount =

    goals.filter(
      (goal) => goal.completed
    ).length



  const progress =

    goals.length > 0

      ?

      Math.round(
        (completedCount / goals.length) * 100
      )

      :

      0





  return (

    <PageLayout title="Weekly Goals 🌿">

      {/* HEADER CARD */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#caffbf]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-4xl font-black">
              Weekly Progress ✨
            </h2>

            <p className="mt-4 text-lg opacity-70">
              Stay consistent with your weekly goals 🌸
            </p>

          </div>



          <div className="text-center">

            <div className="text-7xl">
              🌿
            </div>

            <p className="text-5xl font-black mt-3">
              {progress}%
            </p>

          </div>

        </div>





        {/* PROGRESS BAR */}

        <div className="w-full bg-[#ecfccb] rounded-full h-6 mt-8 overflow-hidden">

          <div

            className="bg-[#7dd87d] h-6 rounded-full transition-all duration-500"

            style={{
              width: `${progress}%`,
            }}

          />

        </div>

      </div>





      {/* ADD GOAL */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#caffbf] mt-10">

        <h2 className="text-3xl font-black">
          Add Weekly Goal 🎯
        </h2>



        <div className="flex flex-col md:flex-row gap-5 mt-6">

          <input

            type="text"

            placeholder="Enter your weekly goal..."

            value={goalText}

            onChange={(e) =>
              setGoalText(e.target.value)
            }

            className="flex-1 p-5 rounded-2xl border"

          />



          <button

            onClick={addGoal}

            className="bg-[#7dd87d] text-white px-8 py-5 rounded-2xl font-black"

          >

            Add Goal ✨

          </button>

        </div>

      </div>





      {/* GOALS LIST */}

      <div className="mt-10 space-y-6">

        {

          goals.map((goal, index) => (

            <div

              key={index}

              className="bg-white dark:bg-[#2a243d] rounded-[35px] p-6 shadow-md border-2 border-[#caffbf] flex justify-between items-center"

            >

              <div className="flex items-center gap-5">

                <button

                  onClick={() =>
                    toggleGoal(index)
                  }

                  className={`

                    w-14 h-14
                    rounded-full
                    border-4
                    text-2xl
                    font-black

                    ${goal.completed

                      ?

                      "bg-[#7dd87d] text-white border-[#7dd87d]"

                      :

                      "border-[#caffbf]"

                    }

                  `}
                >

                  {

                    goal.completed

                      ?

                      "✓"

                      :

                      ""

                  }

                </button>



                <p className={`

                  text-xl font-bold

                  ${goal.completed
                    ? "line-through opacity-60"
                    : ""
                  }

                `}>

                  {goal.text}

                </p>

              </div>





              {/* DELETE */}

              <button

                onClick={() =>
                  deleteGoal(index)
                }

                className="bg-[#ff8fab] text-white px-5 py-3 rounded-2xl font-black"

              >

                Delete

              </button>

            </div>

          ))

        }

      </div>





      {/* BUTTONS */}

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <Link

          to="/weeklyanalytics"

          className="bg-[#7dd87d] text-white py-5 rounded-[30px] text-center text-xl font-black shadow-md"

        >

          Open Analytics 📈

        </Link>



        <button

          onClick={() => {

            localStorage.removeItem(
              "weeklyGoals"
            )

            window.location.reload()

          }}

          className="bg-[#ecfccb] dark:bg-[#3b3255] py-5 rounded-[30px] text-xl font-black shadow-md"

        >

          Reset Goals 🔄

        </button>

      </div>

    </PageLayout>
  )
}

export default WeeklyGoals