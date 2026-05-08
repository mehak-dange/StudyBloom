import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"



function DSA() {

  const defaultTopics = [

    {
      topic: "Arrays",
      solved: 0,
      difficulty: "Easy",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Strings",
      solved: 0,
      difficulty: "Easy",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Linked List",
      solved: 0,
      difficulty: "Medium",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Stack",
      solved: 0,
      difficulty: "Medium",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Queue",
      solved: 0,
      difficulty: "Medium",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Trees",
      solved: 0,
      difficulty: "Hard",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Graphs",
      solved: 0,
      difficulty: "Hard",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Recursion",
      solved: 0,
      difficulty: "Medium",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Dynamic Programming",
      solved: 0,
      difficulty: "Hard",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Greedy",
      solved: 0,
      difficulty: "Medium",
      notes: "",
      revised: false,
      completed: false,
    },

    {
      topic: "Backtracking",
      solved: 0,
      difficulty: "Hard",
      notes: "",
      revised: false,
      completed: false,
    },

  ]



  const [topics, setTopics] = useState(

    JSON.parse(
      localStorage.getItem("dsaTopics")
    ) || defaultTopics

  )





  useEffect(() => {

    localStorage.setItem(

      "dsaTopics",

      JSON.stringify(topics)

    )

  }, [topics])





  function toggleCompleted(index) {

    const updatedTopics = [...topics]



    updatedTopics[index].completed =

      !updatedTopics[index].completed



    setTopics(updatedTopics)

  }





  function toggleRevision(index) {

    const updatedTopics = [...topics]



    updatedTopics[index].revised =

      !updatedTopics[index].revised



    setTopics(updatedTopics)

  }





  function updateSolved(index, value) {

    const updatedTopics = [...topics]



    updatedTopics[index].solved = value



    setTopics(updatedTopics)

  }





  function updateNotes(index, value) {

    const updatedTopics = [...topics]



    updatedTopics[index].notes = value



    setTopics(updatedTopics)

  }





  const completedTopics =

    topics.filter(
      (item) => item.completed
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

    <PageLayout title="DSA Tracker 💻">

      {/* TOP CARD */}

      <div className="bg-white dark:bg-[#352f44] rounded-[40px] p-8 shadow-md border-2 border-[#bde0fe]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-4xl font-black">
              DSA Journey 🚀
            </h2>

            <p className="mt-4 text-lg opacity-70">
              Track your coding preparation beautifully 💖
            </p>

          </div>



          <div className="text-center">

            <div className="text-7xl">
              💻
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

              className="bg-white dark:bg-[#352f44] rounded-[40px] p-8 shadow-md border-2 border-[#bde0fe]"

            >

              {/* HEADER */}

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

                </div>





                <div className="flex gap-4 items-center">

                  {/* DIFFICULTY */}

                  <div className={`

                    px-5 py-3
                    rounded-full
                    font-black

                    ${difficultyColor(item.difficulty)}

                  `}>

                    {item.difficulty}

                  </div>





                  {/* COMPLETE */}

                  <button

                    onClick={() =>
                      toggleCompleted(index)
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





              {/* SOLVED */}

              <input

                type="number"

                placeholder="Questions Solved 🔥"

                value={item.solved}

                onChange={(e) =>
                  updateSolved(index, e.target.value)
                }

                className="w-full mt-6 p-5 rounded-2xl border"

              />





              {/* NOTES */}

              <textarea

                placeholder="Important notes / patterns / tricks ✨"

                value={item.notes}

                onChange={(e) =>
                  updateNotes(index, e.target.value)
                }

                className="w-full mt-6 p-5 rounded-2xl border h-[130px]"

              />





              {/* REVISION */}

              <button

                onClick={() =>
                  toggleRevision(index)
                }

                className={`

                  mt-6 px-6 py-4
                  rounded-[25px]
                  font-black

                  ${item.revised

                    ?

                    "bg-[#90caf9] text-white"

                    :

                    "bg-[#e3f2fd]"

                  }

                `}
              >

                {

                  item.revised

                    ?

                    "Revised ✅"

                    :

                    "Mark Revision 📚"

                }

              </button>

            </div>

          ))

        }

      </div>





      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 text-center shadow-md border-2 border-[#bde0fe]">

          <p className="text-6xl font-black">
            {topics.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Total Topics 📚
          </p>

        </div>



        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 text-center shadow-md border-2 border-[#bde0fe]">

          <p className="text-6xl font-black">
            {completedTopics}
          </p>

          <p className="mt-4 text-xl font-bold">
            Completed ✅
          </p>

        </div>



        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 text-center shadow-md border-2 border-[#bde0fe]">

          <p className="text-6xl font-black">

            {

              topics.reduce(

                (acc, item) =>

                  acc + Number(item.solved),

                0

              )

            }

          </p>

          <p className="mt-4 text-xl font-bold">
            Questions Solved 🔥
          </p>

        </div>

      </div>

    </PageLayout>
  )
}

export default DSA