import {

  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,

} from "recharts"

import PageLayout from "../components/PageLayout"



function ProfileAnalytics() {

  const projects =

    JSON.parse(
      localStorage.getItem("projects")
    ) || []



  const books =

    JSON.parse(
      localStorage.getItem("books")
    ) || []



  const hackathons =

    JSON.parse(
      localStorage.getItem("hackathons")
    ) || []



  const plannerHistory =

    JSON.parse(
      localStorage.getItem(
        "plannerProgressHistory"
      )
    ) || {}



  const weeklyHistory =

    JSON.parse(
      localStorage.getItem(
        "weeklyGoalHistory"
      )
    ) || {}





  const plannerTotal =

    Object.values(plannerHistory)

      .reduce((a, b) => a + b, 0)





  const weeklyTotal =

    Object.values(weeklyHistory)

      .reduce((a, b) => a + b, 0)





  const chartData = [

    {
      name: "Projects",
      value: projects.length,
    },

    {
      name: "Books",
      value: books.length,
    },

    {
      name: "Hackathons",
      value: hackathons.length,
    },

    {
      name: "Planner",
      value: plannerTotal,
    },

    {
      name: "Weekly Goals",
      value: weeklyTotal,
    },

  ]





  return (

    <PageLayout title="Profile Analytics 📈">

      {/* HEADER */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6de]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-4xl font-black">
              Productivity Summary ✨
            </h2>

            <p className="mt-4 text-lg opacity-70">
              Your complete growth dashboard 🌸
            </p>

          </div>



          <div className="text-7xl">
            📈
          </div>

        </div>

      </div>





      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {/* PROJECTS */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#ffd6de] text-center">

          <p className="text-6xl font-black">
            {projects.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Projects 🚀
          </p>

        </div>





        {/* BOOKS */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#ffd6de] text-center">

          <p className="text-6xl font-black">
            {books.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Books 📚
          </p>

        </div>





        {/* HACKATHONS */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#ffd6de] text-center">

          <p className="text-6xl font-black">
            {hackathons.length}
          </p>

          <p className="mt-4 text-xl font-bold">
            Hackathons 🏆
          </p>

        </div>

      </div>





      {/* ACTIVITY CHART */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6de] mt-10">

        <h2 className="text-3xl font-black mb-8">
          Activity Overview 🌿
        </h2>



        <ResponsiveContainer width="100%" height={420}>

          <BarChart data={chartData}>

            <CartesianGrid strokeDasharray="5 5" />



            <XAxis dataKey="name" />



            <YAxis />



            <Tooltip />



            <Bar

              dataKey="value"

              fill="#ff8fab"

              radius={[15, 15, 0, 0]}

            />

          </BarChart>

        </ResponsiveContainer>

      </div>





      {/* PRODUCTIVITY DETAILS */}

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        {/* DAILY PLANNER */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#ffd6de]">

          <h2 className="text-3xl font-black">
            Daily Planner 📅
          </h2>



          <p className="text-6xl font-black mt-6">
            {plannerTotal}
          </p>



          <p className="mt-4 opacity-70 text-lg">
            Total planner tasks completed 🌸
          </p>

        </div>





        {/* WEEKLY GOALS */}

        <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md border-2 border-[#ffd6de]">

          <h2 className="text-3xl font-black">
            Weekly Goals 🌿
          </h2>



          <p className="text-6xl font-black mt-6">
            {weeklyTotal}
          </p>



          <p className="mt-4 opacity-70 text-lg">
            Total weekly goals completed ✨
          </p>

        </div>

      </div>

    </PageLayout>
  )
}

export default ProfileAnalytics