import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"

import PageLayout from "../components/PageLayout"
import { useSyncedUserState } from "../hooks/useSyncedUserState"

function Analytics() {

  const [plannerHistory] = useSyncedUserState("plannerProgressHistory", {})
  const analyticsData = Object.entries(plannerHistory).map(([day, hours]) => ({
    day,
    hours: Number(hours || 0),
  }))


  const safeData =
    analyticsData.length > 0
      ? analyticsData
      : [
          {
            day: "Mon",
            hours: 0,
          },
          {
            day: "Tue",
            hours: 0,
          },
          {
            day: "Wed",
            hours: 0,
          },
          {
            day: "Thu",
            hours: 0,
          },
          {
            day: "Fri",
            hours: 0,
          },
          {
            day: "Sat",
            hours: 0,
          },
          {
            day: "Sun",
            hours: 0,
          },
        ]


  const totalHours =
    safeData.reduce(
      (sum, item) =>
        sum + Number(item.hours || 0),
      0
    )


  const averageHours =
    (totalHours / safeData.length).toFixed(1)


  return (

    <PageLayout>

      <div className="p-6 md:p-10 min-h-screen bg-[#f7f8fc] dark:bg-[#1e1b2e] text-black dark:text-white">

        {/* HEADER */}

        <div className="mb-10">

          <h1 className="text-5xl font-black">
            Analytics 📈
          </h1>

          <p className="mt-3 opacity-70 text-lg">
            Track your productivity progress ✨
          </p>

        </div>


        {/* STATS */}

        <div className="grid md:grid-cols-2 gap-6 mb-10">

          <div className="bg-white dark:bg-[#352f44] rounded-3xl p-8 shadow-lg">

            <h2 className="text-xl font-bold opacity-70">
              Total Study Hours
            </h2>

            <p className="text-6xl font-black mt-5 text-pink-500">
              {totalHours}
            </p>

          </div>


          <div className="bg-white dark:bg-[#352f44] rounded-3xl p-8 shadow-lg">

            <h2 className="text-xl font-bold opacity-70">
              Average Daily Hours
            </h2>

            <p className="text-6xl font-black mt-5 text-blue-500">
              {averageHours}
            </p>

          </div>

        </div>


        {/* CHART */}

        <div className="bg-white dark:bg-[#352f44] rounded-3xl p-8 shadow-lg">

          <h2 className="text-3xl font-black mb-8">
            Weekly Study Trend ✨
          </h2>

          <div className="w-full h-[400px]">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart data={safeData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="day" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="hours"
                  stroke="#ec4899"
                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </PageLayout>
  )
}

export default Analytics
