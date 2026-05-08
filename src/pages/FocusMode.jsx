import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"



function FocusMode() {

  const [studyMinutes, setStudyMinutes] =
    useState(25)

  const [breakMinutes, setBreakMinutes] =
    useState(5)

  const [minutes, setMinutes] =
    useState(25)

  const [seconds, setSeconds] =
    useState(0)

  const [isRunning, setIsRunning] =
    useState(false)

  const [mode, setMode] =
    useState("Study")





  useEffect(() => {

    let timer



    if (isRunning) {

      timer = setInterval(() => {

        if (seconds > 0) {

          setSeconds(seconds - 1)

        }

        else {

          if (minutes === 0) {

            if (mode === "Study") {

              setMode("Break")

              setMinutes(breakMinutes)

              setSeconds(0)



              alert(
                "Break Time 🌸"
              )

            }

            else {

              setMode("Study")

              setMinutes(studyMinutes)

              setSeconds(0)



              alert(
                "Back To Study 💻"
              )

            }

          }

          else {

            setMinutes(minutes - 1)

            setSeconds(59)

          }

        }

      }, 1000)

    }



    return () =>
      clearInterval(timer)

  }, [

    isRunning,
    minutes,
    seconds,
    mode,
    studyMinutes,
    breakMinutes,

  ])





  function startTimer() {

    setIsRunning(true)

  }





  function pauseTimer() {

    setIsRunning(false)

  }





  function resetTimer() {

    setIsRunning(false)

    setMinutes(studyMinutes)

    setSeconds(0)

    setMode("Study")

  }





  return (

    <PageLayout title="Focus Mode ⏳">

      {/* MAIN CARD */}

      <div className="bg-white dark:bg-[#352f44] rounded-[45px] p-10 shadow-md border-2 border-[#bde0fe] text-center">

        {/* ICON */}

        <div className="text-7xl">

          {

            mode === "Study"

              ?

              "💻"

              :

              "🌸"

          }

        </div>



        {/* TITLE */}

        <h2 className="text-5xl font-black mt-6">

          {mode} Mode

        </h2>



        <p className="mt-4 text-lg opacity-70">

          Stay focused and consistent ✨

        </p>





        {/* CUSTOM TIMER SETTINGS */}

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div>

            <p className="font-bold mb-3">

              Study Minutes 💻

            </p>



            <input

              type="number"

              value={studyMinutes}

              onChange={(e) => {

                setStudyMinutes(
                  Number(e.target.value)
                )



                if (mode === "Study") {

                  setMinutes(
                    Number(e.target.value)
                  )

                }

              }}

              className="w-full p-4 rounded-2xl border"

            />

          </div>





          <div>

            <p className="font-bold mb-3">

              Break Minutes 🌸

            </p>



            <input

              type="number"

              value={breakMinutes}

              onChange={(e) =>

                setBreakMinutes(
                  Number(e.target.value)
                )

              }

              className="w-full p-4 rounded-2xl border"

            />

          </div>

        </div>





        {/* TIMER */}

        <div className="mt-12">

          <h1 className="text-[120px] font-black">

            {

              String(minutes)
                .padStart(2, "0")

            }

            :

            {

              String(seconds)
                .padStart(2, "0")

            }

          </h1>

        </div>





        {/* STATUS */}

        <div className="mt-6">

          {

            isRunning

              ?

              <p className="text-2xl font-bold text-[#90caf9]">

                Focus Running 🚀

              </p>

              :

              <p className="text-2xl font-bold opacity-70">

                Timer Paused ⏸

              </p>

          }

        </div>





        {/* BUTTONS */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <button

            onClick={startTimer}

            className="bg-[#90caf9] text-white py-5 rounded-[30px] text-xl font-black shadow-md"

          >

            Start ▶

          </button>



          <button

            onClick={pauseTimer}

            className="bg-[#ffe5ec] dark:bg-[#4b4366] py-5 rounded-[30px] text-xl font-black shadow-md"

          >

            Pause ⏸

          </button>



          <button

            onClick={resetTimer}

            className="bg-[#ffd6a5] text-white py-5 rounded-[30px] text-xl font-black shadow-md"

          >

            Reset 🔄

          </button>

        </div>

      </div>





      {/* EXTRA CARDS */}

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        {/* TODAY'S FOCUS */}

        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 shadow-md border-2 border-[#bde0fe]">

          <h2 className="text-3xl font-black">

            Today's Focus 🎯

          </h2>



          <p className="mt-6 text-lg leading-9">

            💻 DSA Practice

            <br />

            ☕ Java Learning

            <br />

            📚 Reading Habit

            <br />

            🚀 Project Building

          </p>

        </div>





        {/* MOTIVATION */}

        <div className="bg-white dark:bg-[#352f44] rounded-[35px] p-8 shadow-md border-2 border-[#ffd6de]">

          <h2 className="text-3xl font-black">

            Motivation ✨

          </h2>



          <p className="mt-6 text-lg leading-9 italic">

            “Small daily improvements
            become massive success
            over time.” 🌸

          </p>

        </div>

      </div>

    </PageLayout>
  )
}

export default FocusMode