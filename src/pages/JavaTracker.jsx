import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"



function JavaTracker() {

  const defaultTopics = [

    {
      topic: "Java Basics",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "OOP Concepts",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Constructors",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Inheritance",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Polymorphism",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Abstraction",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Encapsulation",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Exception Handling",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Collections Framework",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Multithreading",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "File Handling",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "JDBC",
      completed: false,
      revised: false,
      notes: "",
    },

    {
      topic: "Mini Projects",
      completed: false,
      revised: false,
      notes: "",
    },

  ]



  const [topics, setTopics] = useState(

    JSON.parse(
      localStorage.getItem("javaTopics")
    ) || defaultTopics

  )





  useEffect(() => {

    localStorage.setItem(

      "javaTopics",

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





  return (

    <PageLayout title="Java Tracker ☕">

      {/* TOP CARD */}

      <div className="bg-white dark:bg-[#352f44] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6a5]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-4xl font-black">
              Java Learning Journey ☕
            </h2>

            <p className="mt-4 text-lg opacity-70">
              Track your Java preparation beautifully ✨
            </p>

          </div>



          <div className="text-center">

            <div className="text-7xl">
              ☕
            </div>

            <p className="text-5xl font-black mt-3">
              {progress}%
            </p>

          </div>

        </div>





        {/* BAR */}

        <div className="w-full bg-[#ffe8cc] rounded-full h-6 mt-8 overflow-hidden">

          <div

            className="bg-[#ffb703] h-6 rounded-full transition-all duration-500"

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

              className="bg-white dark:bg-[#352f44] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6a5]"

            >

              {/* HEADER */}

              <div className="flex flex-col md:flex-row justify-between items-center gap-5">

                <h2 className={`

                  text-3xl font-black

                  ${item.completed
                    ? "line-through opacity-60"
                    : ""
                  }

                `}>

                  {item.topic}

                </h2>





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

                      "bg-[#ffb703] text-white border-[#ffb703]"

                      :

                      "border-[#ffd6a5]"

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





              {/* NOTES */}

              <textarea

                placeholder="Write important Java notes ✨"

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

                    "bg-[#ffb703] text-white"

                    :

                    "bg-[#fff3cd]"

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

        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 text-center shadow-md border-2 border-[#ffd6a5]">

          <p className="text-6xl font-black">
            {topics.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Total Topics 📚
          </p>

        </div>



        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 text-center shadow-md border-2 border-[#ffd6a5]">

          <p className="text-6xl font-black">
            {completedTopics}
          </p>

          <p className="mt-4 text-xl font-bold">
            Completed ✅
          </p>

        </div>



        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 text-center shadow-md border-2 border-[#ffd6a5]">

          <p className="text-6xl font-black">
            {progress}%
          </p>

          <p className="mt-4 text-xl font-bold">
            Progress 🚀
          </p>

        </div>

      </div>

    </PageLayout>
  )
}

export default JavaTracker