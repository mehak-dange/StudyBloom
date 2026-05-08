import { useState } from "react"

import {
  Link,
  useNavigate,
} from "react-router-dom"

import {
  signInWithEmailAndPassword,
} from "firebase/auth"

import { auth } from "../firebase"

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleLogin(e) {

    e.preventDefault()

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      )

      navigate("/dashboard")

    }
    catch (error) {
      alert(error.message)
    }
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-100 to-blue-200 p-6">

      <div className="grid md:grid-cols-2 bg-white/70 backdrop-blur-xl rounded-[40px] overflow-hidden shadow-2xl max-w-5xl w-full">

        <div className="bg-gradient-to-br from-pink-400 to-purple-500 text-white p-12 flex flex-col justify-center">

          <h1 className="text-6xl font-black leading-tight">
            Welcome
            <br />
            Back 🌸
          </h1>

          <p className="mt-6 text-xl opacity-90">
            Continue your productivity journey ✨
          </p>

        </div>

        <div className="p-12">

          <h2 className="text-4xl font-black mb-8 text-center">
            Login
          </h2>

          <form onSubmit={handleLogin} className="space-y-6">

            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-5 rounded-2xl border-2 border-pink-200"
            />

            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-5 rounded-2xl border-2 border-pink-200"
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-400 to-purple-500 text-white p-5 rounded-2xl font-black text-xl"
            >
              Login ✨
            </button>

          </form>

          <p className="text-center mt-8 font-semibold">
            New here?

            <Link
              to="/register"
              className="text-pink-500 ml-2"
            >
              Create Account
            </Link>

          </p>

        </div>

      </div>

    </div>
  )
}

export default Login
