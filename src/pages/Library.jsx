import { useEffect, useState } from "react"

import PageLayout from "../components/PageLayout"



function Library() {

  const [books, setBooks] = useState(

    JSON.parse(
      localStorage.getItem("books")
    ) || []

  )



  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [summary, setSummary] = useState("")
  const [rating, setRating] = useState("")
  const [cover, setCover] = useState("")





  useEffect(() => {

    localStorage.setItem(

      "books",

      JSON.stringify(books)

    )

  }, [books])





  function uploadCover(e) {

    const file = e.target.files[0]



    if (!file) return



    const reader = new FileReader()



    reader.onloadend = () => {

      setCover(reader.result)

    }



    reader.readAsDataURL(file)

  }





  function addBook() {

    if (!title || !author) return



    const updatedBooks = [

      ...books,

      {

        title,
        author,
        summary,
        rating,
        cover,

      },

    ]



    setBooks(updatedBooks)



    setTitle("")
    setAuthor("")
    setSummary("")
    setRating("")
    setCover("")

  }





  function deleteBook(index) {

    const updatedBooks =

      books.filter(
        (_, i) => i !== index
      )



    setBooks(updatedBooks)

  }





  return (

    <PageLayout title="My Library 📚">

      {/* ADD BOOK */}

      <div className="bg-white dark:bg-[#2a243d] rounded-[40px] p-8 shadow-md border-2 border-[#ffc6ff]">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>

            <h2 className="text-4xl font-black">
              Reading Tracker ✨
            </h2>

            <p className="mt-3 opacity-70 text-lg">
              Track your reading journey beautifully 🌸
            </p>

          </div>



          <div className="text-7xl">
            📖
          </div>

        </div>





        {/* INPUTS */}

        <div className="grid md:grid-cols-2 gap-5 mt-10">

          <input

            type="text"

            placeholder="Book Title"

            value={title}

            onChange={(e) =>
              setTitle(e.target.value)
            }

            className="p-5 rounded-2xl border"

          />



          <input

            type="text"

            placeholder="Author Name"

            value={author}

            onChange={(e) =>
              setAuthor(e.target.value)
            }

            className="p-5 rounded-2xl border"

          />

        </div>





        {/* RATING */}

        <input

          type="number"

          placeholder="Rating /10 ⭐"

          value={rating}

          onChange={(e) =>
            setRating(e.target.value)
          }

          className="w-full mt-5 p-5 rounded-2xl border"

        />





        {/* SUMMARY */}

        <textarea

          placeholder="What did you understand from this book? ✨"

          value={summary}

          onChange={(e) =>
            setSummary(e.target.value)
          }

          className="w-full mt-5 p-5 rounded-2xl border h-[150px]"

        />





        {/* COVER */}

        <div className="mt-6">

          <label className="bg-[#ff8fab] text-white px-6 py-4 rounded-2xl font-black cursor-pointer inline-block">

            Upload Book Cover 📸

            <input
              type="file"
              hidden
              onChange={uploadCover}
            />

          </label>

        </div>





        {/* BUTTON */}

        <button

          onClick={addBook}

          className="w-full mt-8 bg-[#ff8fab] text-white py-5 rounded-[30px] text-xl font-black"

        >

          Save Book 📚

        </button>

      </div>





      {/* BOOK LIST */}

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        {

          books.map((book, index) => (

            <div

              key={index}

              className="bg-white dark:bg-[#2a243d] rounded-[40px] p-6 shadow-md border-2 border-[#ffc6ff]"

            >

              {/* TOP */}

              <div className="flex justify-between items-start gap-5">

                <div>

                  <h2 className="text-3xl font-black">
                    {book.title}
                  </h2>



                  <p className="mt-2 opacity-70">
                    by {book.author}
                  </p>

                </div>



                <div className="text-5xl">
                  📚
                </div>

              </div>





              {/* COVER */}

              {

                book.cover && (

                  <img

                    src={book.cover}

                    alt=""

                    className="mt-6 rounded-[30px] w-full h-[260px] object-cover border"

                  />

                )

              }





              {/* SUMMARY */}

              <div className="mt-6">

                <p className="leading-8">
                  {book.summary}
                </p>

              </div>





              {/* RATING */}

              {

                book.rating && (

                  <div className="mt-6 bg-[#fff0f6] dark:bg-[#3b3255] rounded-[25px] px-5 py-4 font-black inline-block">

                    ⭐ {book.rating}/10
                  </div>

                )

              }





              {/* DELETE */}

              <button

                onClick={() =>
                  deleteBook(index)
                }

                className="w-full mt-8 bg-[#ff8fab] text-white py-4 rounded-[25px] font-black"

              >

                Delete Book 🗑

              </button>

            </div>

          ))

        }

      </div>

    </PageLayout>
  )
}

export default Library