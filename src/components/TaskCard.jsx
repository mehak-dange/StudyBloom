export default function TaskCard({ task }) {
  return (

    <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between hover:shadow-md transition duration-300">

      <h2 className="text-gray-700 text-lg">
        {task}
      </h2>

      <input
        type="checkbox"
        className="w-5 h-5 accent-pink-500"
      />

    </div>

  )
}