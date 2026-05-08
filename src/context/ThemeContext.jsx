import {

  createContext,
  useContext,
  useEffect,
  useState,

} from "react"



const ThemeContext =
  createContext()



export function ThemeProvider({

  children,

}) {

  const [darkMode, setDarkMode] =
    useState(() => {

      return localStorage.getItem("darkMode") === "true"

    })





  useEffect(() => {

    localStorage.setItem(

      "darkMode",
      darkMode

    )



    if (darkMode) {

      document.documentElement.classList.add("dark")

    }

    else {

      document.documentElement.classList.remove("dark")

    }

  }, [darkMode])





  function toggleTheme() {

    setDarkMode((prev) => !prev)

  }





  return (

    <ThemeContext.Provider

      value={{

        darkMode,
        setDarkMode,
        toggleTheme,

      }}

    >

      {children}

    </ThemeContext.Provider>

  )
}





export function useTheme() {

  return useContext(ThemeContext)

}