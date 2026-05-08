import { useState } from "react"

import PageLayout from "../components/PageLayout"

function Projects() {

  const [projects, setProjects] = useState(

    JSON.parse(
      localStorage.getItem("projects")
    ) || []

  )



  const [title, setTitle] = useState("")
  const [github, setGithub] = useState("")
  const [tech, setTech] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")





  function uploadImage(e) {

    const file = e.target.files[0]

    const reader = new FileReader()



    reader.onloadend = () => {

      setImage(reader.result)

    }



    if (file) {

      reader.readAsDataURL(file)

    }

  }





  function addProject() {

    if (!title) return



    const updatedProjects = [

      ...projects,

      {

        title,
        github,
        tech,
        description,
        image,

      },

    ]



    setProjects(updatedProjects)



    localStorage.setItem(

      "projects",

      JSON.stringify(updatedProjects)

    )



    setTitle("")
    setGithub("")
    setTech("")
    setDescription("")
    setImage("")

  }





  return (

    <PageLayout title="Projects 🚀">

      {/* ADD PROJECT */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#ffd6de]">

        <h2 className="text-4xl font-black">
          Add New Project ✨
        </h2>



        <div className="grid md:grid-cols-2 gap-5 mt-8">

          <input

            type="text"

            placeholder="Project Title"

            value={title}

            onChange={(e) =>
              setTitle(e.target.value)
            }

            className="p-4 rounded-2xl border"

          />



          <input

            type="text"

            placeholder="GitHub Link"

            value={github}

            onChange={(e) =>
              setGithub(e.target.value)
            }

            className="p-4 rounded-2xl border"

          />



          <input

            type="text"

            placeholder="Tech Stack"

            value={tech}

            onChange={(e) =>
              setTech(e.target.value)
            }

            className="p-4 rounded-2xl border"

          />

        </div>





        {/* DESCRIPTION */}

        <textarea

          placeholder="Project Description ✨"

          value={description}

          onChange={(e) =>
            setDescription(e.target.value)
          }

          className="w-full mt-5 p-5 rounded-2xl border h-[140px]"

        />





        {/* IMAGE */}

        <div className="mt-6">

          <label className="bg-[#ff8fab] text-white px-6 py-4 rounded-2xl font-black cursor-pointer inline-block">

            Upload Screenshot 📸

            <input
              type="file"
              hidden
              onChange={uploadImage}
            />

          </label>

        </div>





        {/* BUTTON */}

        <button

          onClick={addProject}

          className="w-full mt-8 bg-[#ff8fab] text-white py-5 rounded-[25px] text-xl font-black"

        >

          Save Project 🚀

        </button>

      </div>





      {/* PROJECT LIST */}

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        {

          projects.map((project, index) => (

            <div

              key={index}

              className="bg-white dark:bg-[#2a243d] rounded-[40px] p-6 shadow-md border-2 border-[#ffd6de]"

            >

              {/* TOP */}

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-3xl font-black">
                    {project.title}
                  </h2>

                  <p className="mt-2 opacity-70">
                    {project.tech}
                  </p>

                </div>



                <div className="text-6xl">
                  🚀
                </div>

              </div>





              {/* DESCRIPTION */}

              <div className="mt-6">

                <p className="leading-8">
                  {project.description}
                </p>

              </div>





              {/* IMAGE */}

              {

                project.image && (

                  <img

                    src={project.image}

                    alt=""

                    className="mt-6 rounded-[30px] w-full h-[240px] object-cover border"

                  />

                )

              }





              {/* GITHUB */}

              {

                project.github && (

                  <a

                    href={project.github}

                    target="_blank"

                    rel="noreferrer"

                    className="block mt-6 bg-[#ff8fab] text-white text-center py-4 rounded-[25px] font-black"

                  >

                    Open GitHub 🔗

                  </a>

                )

              }

            </div>

          ))

        }

      </div>

    </PageLayout>
  )
}

export default Projects