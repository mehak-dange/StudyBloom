import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"



function Aptitude() {

  const defaultTopics = [

    {
      topic: "Number System",
      category: "Quantitative",
      difficulty: "Easy",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Simplification",
      category: "Quantitative",
      difficulty: "Easy",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Percentage",
      category: "Quantitative",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Profit & Loss",
      category: "Quantitative",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Ratio & Proportion",
      category: "Quantitative",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Time & Work",
      category: "Quantitative",
      difficulty: "Hard",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Time Speed Distance",
      category: "Quantitative",
      difficulty: "Hard",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Simple Interest",
      category: "Quantitative",
      difficulty: "Easy",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Compound Interest",
      category: "Quantitative",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Permutation & Combination",
      category: "Quantitative",
      difficulty: "Hard",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Probability",
      category: "Quantitative",
      difficulty: "Hard",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Averages",
      category: "Quantitative",
      difficulty: "Easy",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Data Interpretation",
      category: "Quantitative",
      difficulty: "Hard",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Logical Reasoning",
      category: "Reasoning",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Blood Relations",
      category: "Reasoning",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Coding Decoding",
      category: "Reasoning",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Puzzles",
      category: "Reasoning",
      difficulty: "Hard",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

    {
      topic: "Verbal Ability",
      category: "Verbal",
      difficulty: "Medium",
      solved: 0,
      accuracy: 0,
      notes: "",
      completed: false,
    },

  ]



  const [topics, setTopics] = useState(

    JSON.parse(
      localStorage.getItem(
        "aptitudeTopics"
      )
    ) || defaultTopics

  )





  useEffect(() => {

    localStorage.setItem(

      "aptitudeTopics",

      JSON.stringify(topics)

    )

  }, [topics])





  function toggleTopic(index) {

    const updatedTopics = [...topics]



    updatedTopics[index].completed =

      !updatedTopics[index].completed



    setTopics(updatedTopics)

  }





  function updateSolved(index, value) {

    const updatedTopics = [...topics]



    updatedTopics[index].solved = value



    setTopics(updatedTopics)

  }





  function updateAccuracy(index, value) {

    const updatedTopics = [...topics]



    updatedTopics[index].accuracy = value



    setTopics(updatedTopics)

  }





  function updateNotes(index, value) {

    const updatedTopics = [...topics]



    updatedTopics[index].notes = value



    setTopics(updatedTopics)

  }





  const completedTopics =

    topics.filter(
      (topic) => topic.completed
    ).length



  const progress =

    Math.round(
      (completedTopics / topics.length) * 100
    )





  function difficultyColor(level) {

    switch (level) {

      case "Easy":
        return "bg-[#caffbf]"

      case "Medium":
        return "bg-[#ffd6a5]"

      case "Hard":
        return "bg-[#ffadad]"

      default:
        return "bg-[#eee]"

    }

  }





  return (

    <PageLayout title="Aptitude Tracker 🧠">

      {/* HEADER */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#bde0fe]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-4xl font-black">
              Aptitude Progress ✨
            </h2>

            <p className="mt-4 text-lg opacity-70">
              Master placement preparation step-by-step 🌸
            </p>

          </div>



          <div className="text-center">

            <div className="text-7xl">
              🧠
            </div>

            <p className="text-5xl font-black mt-3">
              {progress}%
            </p>

          </div>

        </div>



        {/* BAR */}

        <div className="w-full bg-[#dbeafe] rounded-full h-6 mt-8 overflow-hidden">

          <div

            className="bg-[#90caf9] h-6 rounded-full transition-all duration-500"

            style={{
              width: `${progress}%`,
            }}

          />

        </div>

      </div>





      {/* TOPICS */}

      <div className="space-y-8 mt-10">

        {

          topics.map((item, index) => (

            <div

              key={index}

              className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#bde0fe]"

            >

              {/* TOP */}

              <div className="flex flex-col md:flex-row justify-between items-center gap-5">

                <div>

                  <h2 className={`

                    text-3xl font-black

                    ${item.completed
                      ? "line-through opacity-60"
                      : ""
                    }

                  `}>

                    {item.topic}

                  </h2>



                  <p className="mt-2 opacity-70">
                    {item.category}
                  </p>

                </div>





                <div className="flex items-center gap-4">

                  {/* DIFFICULTY */}

                  <div className={`

                    px-5 py-3
                    rounded-full
                    font-black

                    ${difficultyColor(item.difficulty)}

                  `}>

                    {item.difficulty}

                  </div>





                  {/* CHECK */}

                  <button

                    onClick={() =>
                      toggleTopic(index)
                    }

                    className={`

                      w-14 h-14
                      rounded-full
                      border-4
                      text-2xl
                      font-black

                      ${item.completed

                        ?

                        "bg-[#90caf9] text-white border-[#90caf9]"

                        :

                        "border-[#bde0fe]"

                      }

                    `}
                  >

                    {

                      item.completed

                        ?

                        "✓"

                        :

                        ""

                    }

                  </button>

                </div>

              </div>





              {/* INPUTS */}

              <div className="grid md:grid-cols-2 gap-5 mt-8">

                <input

                  type="number"

                  placeholder="Questions Solved"

                  value={item.solved}

                  onChange={(e) =>
                    updateSolved(index, e.target.value)
                  }

                  className="p-4 rounded-2xl border"

                />



                <input

                  type="number"

                  placeholder="Accuracy %"

                  value={item.accuracy}

                  onChange={(e) =>
                    updateAccuracy(index, e.target.value)
                  }

                  className="p-4 rounded-2xl border"

                />

              </div>





              {/* NOTES */}

              <textarea

                placeholder="Shortcut notes / formulas ✨"

                value={item.notes}

                onChange={(e) =>
                  updateNotes(index, e.target.value)
                }

                className="w-full mt-6 p-5 rounded-2xl border h-[120px]"

              />

            </div>

          ))

        }

      </div>





      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#bde0fe] text-center">

          <p className="text-6xl font-black">
            {topics.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Total Topics 📚
          </p>

        </div>



        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#bde0fe] text-center">

          <p className="text-6xl font-black">
            {completedTopics}
          </p>

          <p className="mt-4 text-xl font-bold">
            Completed ✅
          </p>

        </div>



        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#bde0fe] text-center">

          <p className="text-6xl font-black">
            {topics.length - completedTopics}
          </p>

          <p className="mt-4 text-xl font-bold">
            Remaining 🌸
          </p>

        </div>

      </div>

    </PageLayout>
  )
}

export default Aptitude