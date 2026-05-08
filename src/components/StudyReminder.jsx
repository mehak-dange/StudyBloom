import { useEffect } from "react"



function StudyReminder() {

  useEffect(() => {

    /* ASK PERMISSION */

    if (Notification.permission !== "granted") {

      Notification.requestPermission()

    }





    /* REMINDER LOOP */

    const interval = setInterval(() => {

      const streak =

        Number(
          localStorage.getItem("streak")
        ) || 0



      if (
        Notification.permission === "granted"
      ) {

        new Notification(

          "StudyBloom Reminder 🌸",

          {

            body:

              streak > 0

                ?

                `🔥 You're on a ${streak} day streak! Time to study 💻`

                :

                "📚 Time to focus on your goals ✨",

          }

        )

      }

    }, 1000 * 60 * 60)



    return () =>
      clearInterval(interval)

  }, [])





  return null
}

export default StudyReminder