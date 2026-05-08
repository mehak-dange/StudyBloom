import { useEffect } from "react"
import { useSyncedUserState } from "../hooks/useSyncedUserState"



function StudyReminder() {
  const [streak] = useSyncedUserState("streak", 0)

  useEffect(() => {

    /* ASK PERMISSION */

    if (Notification.permission !== "granted") {

      Notification.requestPermission()

    }





    /* REMINDER LOOP */

    const interval = setInterval(() => {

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

  }, [streak])





  return null
}

export default StudyReminder