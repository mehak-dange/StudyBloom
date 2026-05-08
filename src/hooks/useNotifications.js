export function useNotifications() {

  // ask permission once
  function requestPermission() {
    if (!("Notification" in window)) return

    if (Notification.permission !== "granted") {
      Notification.requestPermission()
    }
  }

  // send instant notification
  function notify(title, message) {
    if (Notification.permission === "granted") {
      new Notification(title, {
        body: message,
        icon: "/vite.svg"
      })
    }
  }

  // schedule notification
  function schedule(title, message, delayMs) {
    setTimeout(() => {
      notify(title, message)
    }, delayMs)
  }

  return { requestPermission, notify, schedule }
}