export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
          <p className="text-gray-500">Total Movies</p>
          <h2 className="text-3xl font-bold">32</h2>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
          <p className="text-gray-500">Total Users</p>
          <h2 className="text-3xl font-bold">120</h2>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
          <p className="text-gray-500">Revenue</p>
          <h2 className="text-3xl font-bold">$3,240</h2>
        </div>
      </div>
    </div>
  );
}
