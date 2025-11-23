import { Routes, Route } from "react-router-dom";

import AdminPanel from "./AdminPanel";
import Dashboard from "./components/Dashboard";
import MoviesTable from "./components/MoviesTable";
import UsersTable from "./components/UsersTable";
import Settings from "./components/Settings";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AdminPanel />}>
        <Route index element={<Dashboard />} />
        <Route path="movies" element={<MoviesTable />} />
        <Route path="users" element={<UsersTable />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
