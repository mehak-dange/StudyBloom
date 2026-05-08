import { useState } from "react"

import PageLayout from "../components/PageLayout"

function Hackathons() {

  const [hackathons, setHackathons] = useState(

    JSON.parse(
      localStorage.getItem("hackathons")
    ) || []

  )



  const [name, setName] = useState("")
  const [college, setCollege] = useState("")
  const [date, setDate] = useState("")
  const [role, setRole] = useState("")
  const [achievement, setAchievement] = useState("")
  const [certificate, setCertificate] = useState("")



  function uploadCertificate(e) {

    const file = e.target.files[0]

    const reader = new FileReader()

    reader.onloadend = () => {

      setCertificate(reader.result)

    }

    if (file) {

      reader.readAsDataURL(file)

    }

  }



  function addHackathon() {

    if (!name) return



    const updatedHackathons = [

      ...hackathons,

      {
        name,
        college,
        date,
        role,
        achievement,
        certificate,
      },

    ]



    setHackathons(updatedHackathons)



    localStorage.setItem(

      "hackathons",

      JSON.stringify(updatedHackathons)

    )



    setName("")
    setCollege("")
    setDate("")
    setRole("")
    setAchievement("")
    setCertificate("")

  }



  return (

    <PageLayout title="Hackathons 🏆">

      {/* ADD FORM */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[35px] p-8 shadow-md">

        <h2 className="text-3xl font-black mb-6">
          Add Hackathon ✨
        </h2>



        <div className="grid md:grid-cols-2 gap-5">

          <input

            type="text"

            placeholder="Hackathon Name"

            value={name}

            onChange={(e) =>
              setName(e.target.value)
            }

            className="p-4 rounded-2xl border"

          />



          <input

            type="text"

            placeholder="College / Organization"

            value={college}

            onChange={(e) =>
              setCollege(e.target.value)
            }

            className="p-4 rounded-2xl border"

          />



          <input

            type="date"

            value={date}

            onChange={(e) =>
              setDate(e.target.value)
            }

            className="p-4 rounded-2xl border"

          />



          <input

            type="text"

            placeholder="Your Role"

            value={role}

            onChange={(e) =>
              setRole(e.target.value)
            }

            className="p-4 rounded-2xl border"

          />

        </div>



        <textarea

          placeholder="Achievement / Experience ✨"

          value={achievement}

          onChange={(e) =>
            setAchievement(e.target.value)
          }

          className="w-full mt-5 p-4 rounded-2xl border h-[120px]"

        />



        {/* CERTIFICATE */}

        <div className="mt-6">

          <label className="bg-[#ff8fab] text-white px-6 py-4 rounded-2xl font-black cursor-pointer inline-block">

            Upload Certificate 📄

            <input
              type="file"
              hidden
              onChange={uploadCertificate}
            />

          </label>

        </div>



        <button

          onClick={addHackathon}

          className="w-full mt-8 bg-[#ff8fab] text-white py-4 rounded-[25px] text-xl font-black"

        >

          Save Hackathon 🚀

        </button>

      </div>





      {/* HACKATHON LIST */}

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        {

          hackathons.map((hackathon, index) => (

            <div

              key={index}

              className="bg-white dark:bg-[#2a243d] rounded-[35px] p-6 shadow-md"

            >

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-3xl font-black">
                    {hackathon.name}
                  </h2>

                  <p className="mt-2 opacity-70">
                    {hackathon.college}
                  </p>

                </div>



                <div className="text-5xl">
                  🏆
                </div>

              </div>



              <div className="mt-6 space-y-3">

                <p>
                  <span className="font-black">
                    📅 Date:
                  </span>

                  {" "}

                  {hackathon.date}
                </p>



                <p>
                  <span className="font-black">
                    👩‍💻 Role:
                  </span>

                  {" "}

                  {hackathon.role}
                </p>



                <p>
                  <span className="font-black">
                    ✨ Achievement:
                  </span>

                  {" "}

                  {hackathon.achievement}
                </p>

              </div>



              {

                hackathon.certificate && (

                  <img

                    src={hackathon.certificate}

                    alt=""

                    className="mt-6 rounded-3xl w-full h-[250px] object-cover border"

                  />

                )

              }

            </div>

          ))

        }

      </div>

    </PageLayout>
  )
}

export default Hackathons