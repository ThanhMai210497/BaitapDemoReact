export default function MoviesTable() {
  const movies = [
    { id: 1, title: "Avengers: Endgame", genre: "Action", rating: 8.7 },
    { id: 2, title: "Interstellar", genre: "Sci-fi", rating: 9.0 },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Movies</h1>

      <table className="w-full bg-white dark:bg-gray-800 rounded-xl shadow">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700 text-left">
            <th className="p-3">ID</th>
            <th className="p-3">Title</th>
            <th className="p-3">Genre</th>
            <th className="p-3">Rating</th>
          </tr>
        </thead>

        <tbody>
          {movies.map((m) => (
            <tr key={m.id} className="border-t border-gray-300 dark:border-gray-700">
              <td className="p-3">{m.id}</td>
              <td className="p-3">{m.title}</td>
              <td className="p-3">{m.genre}</td>
              <td className="p-3">{m.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
