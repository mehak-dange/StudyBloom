import { useState } from "react"

import {
  Link,
  useNavigate,
} from "react-router-dom"

import {
  createUserWithEmailAndPassword,
} from "firebase/auth"

import { auth } from "../firebase"



function Register() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")



  async function handleRegister(e) {

    e.preventDefault()

    try {

      await createUserWithEmailAndPassword(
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

        {/* LEFT SIDE */}

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-12 flex flex-col justify-center">

          <h1 className="text-6xl font-black leading-tight">

            Create
            <br />
            Account ✨

          </h1>

          <p className="mt-6 text-xl opacity-90">

            Start building your dream life with StudyBloom 🌸

          </p>

        </div>



        {/* RIGHT SIDE */}

        <div className="p-12">

          <h2 className="text-4xl font-black mb-8 text-center">

            Register

          </h2>



          <form
            onSubmit={handleRegister}
            className="space-y-6"
          >

            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full p-5 rounded-2xl border-2 border-pink-200 outline-none focus:border-pink-400"
            />



            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full p-5 rounded-2xl border-2 border-pink-200 outline-none focus:border-pink-400"
            />



            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white p-5 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all"
            >

              Create Account 🌸

            </button>

          </form>



          <p className="text-center mt-8 font-semibold">

            Already have an account?

            <Link
              to="/login"
              className="text-pink-500 ml-2"
            >

              Login

            </Link>

          </p>

        </div>

      </div>

    </div>
  )
}

export default Register