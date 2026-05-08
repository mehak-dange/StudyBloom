export default function StatCard({ title, value, emoji }) {
  return (
    <div className="bg-white p-5 rounded-3xl shadow-md hover:scale-105 transition duration-300">

      <div className="text-4xl">
        {emoji}
      </div>

      <h2 className="mt-3 text-gray-500 text-lg">
        {title}
      </h2>

      <p className="text-3xl font-bold text-pink-500 mt-2">
        {value}
      </p>

    </div>
  )
}