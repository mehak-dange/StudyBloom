import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"



function SemesterRoadmap() {

  const defaultRoadmap = [

    {

      semester: "4th Semester",

      goals: [

        {
          title: "Complete Java OOP ☕",
          completed: false,
        },

        {
          title: "Start DSA Arrays + Strings 💻",
          completed: false,
        },

        {
          title: "Build 2 React Projects 🚀",
          completed: false,
        },

        {
          title: "Improve English Speaking 🗣",
          completed: false,
        },

        {
          title: "Start Aptitude Preparation 🧠",
          completed: false,
        },

      ],

    },





    {

      semester: "5th Semester",

      goals: [

        {
          title: "Master DSA Intermediate 🌸",
          completed: false,
        },

        {
          title: "Participate in Hackathons 🏆",
          completed: false,
        },

        {
          title: "Build Full Stack Projects 🔥",
          completed: false,
        },

        {
          title: "Learn DBMS + OS 📚",
          completed: false,
        },

      ],

    },





    {

      semester: "6th Semester",

      goals: [

        {
          title: "Advanced DSA + Graphs ⚡",
          completed: false,
        },

        {
          title: "Internship Preparation 💼",
          completed: false,
        },

        {
          title: "Open Source Contributions 🌍",
          completed: false,
        },

        {
          title: "Resume Building ✨",
          completed: false,
        },

      ],

    },





    {

      semester: "7th Semester",

      goals: [

        {
          title: "Placement Preparation 🎯",
          completed: false,
        },

        {
          title: "Mock Interviews 🎤",
          completed: false,
        },

        {
          title: "System Design Basics 🏗",
          completed: false,
        },

        {
          title: "Portfolio Website 🌐",
          completed: false,
        },

      ],

    },





    {

      semester: "8th Semester",

      goals: [

        {
          title: "Final Placement Focus 💖",
          completed: false,
        },

        {
          title: "Major Project Completion 🚀",
          completed: false,
        },

        {
          title: "Strong LinkedIn + GitHub 🔗",
          completed: false,
        },

        {
          title: "Career Readiness 🌸",
          completed: false,
        },

      ],

    },

  ]



  const [roadmap, setRoadmap, roadmapHydrated] = useSyncedUserState("semesterRoadmap", defaultRoadmap)





  function toggleGoal(semesterIndex, goalIndex) {

    const updatedRoadmap = [...roadmap]



    updatedRoadmap[semesterIndex]
      .goals[goalIndex]
      .completed =

      !updatedRoadmap[semesterIndex]
        .goals[goalIndex]
        .completed



    setRoadmap(updatedRoadmap)

  }





  function calculateSemesterProgress(goals) {

    const completedGoals =

      goals.filter(
        (goal) => goal.completed
      ).length



    return Math.round(

      (completedGoals / goals.length) * 100

    )

  }





  return (

    <PageLayout title="Semester Roadmap 🎯">
      {!roadmapHydrated ? (
        <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#bde0fe]">
          <p className="text-xl font-bold opacity-80">Syncing roadmap...</p>
        </div>
      ) : (
      <div className="space-y-10">

        {

          roadmap.map((semester, semesterIndex) => {

            const progress =
              calculateSemesterProgress(
                semester.goals
              )



            return (

              <div

                key={semesterIndex}

                className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#bde0fe]"

              >

                {/* HEADER */}

                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                  <div>

                    <h2 className="text-4xl font-black">
                      {semester.semester}
                    </h2>



                    <p className="mt-3 opacity-70 text-lg">
                      Career growth roadmap ✨
                    </p>

                  </div>



                  <div className="text-center">

                    <div className="text-6xl">
                      🌸
                    </div>

                    <p className="text-4xl font-black mt-2">
                      {progress}%
                    </p>

                  </div>

                </div>





                {/* PROGRESS BAR */}

                <div className="w-full bg-[#dbeafe] rounded-full h-6 mt-8 overflow-hidden">

                  <div

                    className="bg-[#90caf9] h-6 rounded-full transition-all duration-500"

                    style={{
                      width: `${progress}%`,
                    }}

                  />

                </div>





                {/* GOALS */}

                <div className="space-y-5 mt-10">

                  {

                    semester.goals.map(

                      (goal, goalIndex) => (

                        <div

                          key={goalIndex}

                          className="bg-[#fffafc] dark:bg-[#3b3255] rounded-[30px] p-5 flex justify-between items-center"

                        >

                          <p className={`

                            text-xl font-bold

                            ${goal.completed
                              ? "line-through opacity-60"
                              : ""
                            }

                          `}>

                            {goal.title}

                          </p>





                          <button

                            onClick={() =>

                              toggleGoal(

                                semesterIndex,

                                goalIndex

                              )

                            }

                            className={`

                              w-14 h-14
                              rounded-full
                              border-4
                              text-2xl
                              font-black

                              ${goal.completed

                                ?

                                "bg-[#90caf9] text-white border-[#90caf9]"

                                :

                                "border-[#bde0fe]"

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

                        </div>

                      )

                    )

                  }

                </div>

              </div>

            )

          })

        }

      </div>
      )}

    </PageLayout>
  )
}

export default SemesterRoadmap