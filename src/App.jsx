import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom"

import {
  useEffect,
  useState,
} from "react"

import {
  onAuthStateChanged,
} from "firebase/auth"

import { auth } from "./firebase"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import DailyPlanner from "./pages/DailyPlanner"
import FocusMode from "./pages/FocusMode"
import Profile from "./pages/Profile"
import Library from "./pages/Library"
import Projects from "./pages/Projects"
import Hackathons from "./pages/Hackathons"
import Aptitude from "./pages/Aptitude"
import SemesterRoadmap from "./pages/SemesterRoadmap"

import WeeklyGoals from "./pages/WeeklyGoals"
import Analytics from "./pages/Analytics"
import DSA from "./pages/DSA"
import JavaTracker from "./pages/JavaTracker"
import ProfileAnalytics from "./pages/ProfileAnalytics"

function App() {

  const [user, setUser] = useState(null)

  const [loading, setLoading] = useState(true)



  useEffect(() => {

    const unsubscribe = onAuthStateChanged(

      auth,

      (currentUser) => {

        setUser(currentUser)

        setLoading(false)

      }

    )



    return () => unsubscribe()

  }, [])





  function ProtectedRoute({

    children,

  }) {

    if (!user) {

      return <Navigate to="/login" />

    }



    return children

  }





  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center text-4xl font-black">

        Loading 🌸

      </div>

    )

  }





  return (

    <Routes>

      {/* AUTH */}



      <Route

        path="/login"

        element={<Login />}

      />



      <Route

        path="/register"

        element={<Register />}

      />





      {/* MAIN PAGES */}



      <Route

        path="/dashboard"

        element={

          <ProtectedRoute>

            <Dashboard />

          </ProtectedRoute>

        }

      />





      <Route

        path="/planner"

        element={

          <ProtectedRoute>

            <DailyPlanner />

          </ProtectedRoute>

        }

      />





      <Route

        path="/focus"

        element={

          <ProtectedRoute>

            <FocusMode />

          </ProtectedRoute>

        }

      />





      <Route

        path="/profile"

        element={

          <ProtectedRoute>

            <Profile />

          </ProtectedRoute>

        }

      />





      <Route

        path="/library"

        element={

          <ProtectedRoute>

            <Library />

          </ProtectedRoute>

        }

      />





      <Route

        path="/projects"

        element={

          <ProtectedRoute>

            <Projects />

          </ProtectedRoute>

        }

      />





      <Route

        path="/hackathons"

        element={

          <ProtectedRoute>

            <Hackathons />

          </ProtectedRoute>

        }

      />





      <Route

        path="/aptitude"

        element={

          <ProtectedRoute>

            <Aptitude />

          </ProtectedRoute>

        }

      />





      <Route

        path="/roadmap"

        element={

          <ProtectedRoute>

            <SemesterRoadmap />

          </ProtectedRoute>

        }

      />





      {/* NEW ROUTES */}



      <Route

        path="/weekly-goals"

        element={

          <ProtectedRoute>

            <WeeklyGoals />

          </ProtectedRoute>

        }

      />
      <Route

        path="/weeklygoals"

        element={

          <ProtectedRoute>

            <WeeklyGoals />

          </ProtectedRoute>

        }

      />





      <Route

        path="/analytics"

        element={

          <ProtectedRoute>

            <Analytics />

          </ProtectedRoute>

        }

      />
      <Route

        path="/weeklyanalytics"

        element={

          <ProtectedRoute>

            <WeeklyGoals />

          </ProtectedRoute>

        }

      />
      <Route

        path="/profileanalytics"

        element={

          <ProtectedRoute>

            <ProfileAnalytics />

          </ProtectedRoute>

        }

      />
      <Route

        path="/dsa"

        element={

          <ProtectedRoute>

            <DSA />

          </ProtectedRoute>

        }

      />
      <Route

        path="/java"

        element={

          <ProtectedRoute>

            <JavaTracker />

          </ProtectedRoute>

        }

      />





      {/* DEFAULT */}



      <Route

        path="*"

        element={

          <Navigate

            to={

              user

                ?

                "/dashboard"

                :

                "/login"

            }

          />

        }

      />

    </Routes>

  )
}

export default App