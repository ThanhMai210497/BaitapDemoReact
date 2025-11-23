export default function UsersTable() {
  const users = [
    { id: 1, name: "Admin", email: "admin@gmail.com" },
    { id: 2, name: "User 1", email: "user1@gmail.com" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Users</h1>

      <table className="w-full bg-white dark:bg-gray-800 rounded-xl shadow">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700 text-left">
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t border-gray-300 dark:border-gray-700">
              <td className="p-3">{u.id}</td>
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
