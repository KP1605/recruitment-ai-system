import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

import { getUserRole } from "../utils/role";

const roleNavItems = {
  HR: [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Candidates", path: "/candidates" },
    { label: "Call Tracking", path: "/call-tracking" },
    { label: "Profile", path: "/profile" },
  ],
  ACCOUNTS: [
    { label: "Payments", path: "/payments" },
    { label: "Profile", path: "/profile" },
  ],
  HYDERABAD: [
    { label: "Hyderabad Dashboard", path: "/hyderabad" },
    { label: "Profile", path: "/profile" },
  ],
  ADMIN: [
    { label: "Admin Dashboard", path: "/admin" },
    { label: "Dashboard", path: "/dashboard" },
    { label: "Candidates", path: "/candidates" },
    { label: "Call Tracking", path: "/call-tracking" },
    { label: "Interviews", path: "/interviews" },
    { label: "Pipeline", path: "/pipeline" },
    { label: "Payments", path: "/payments" },
    { label: "Hyderabad Dashboard", path: "/hyderabad" },
    { label: "Profile", path: "/profile" },
  ],
};

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = getUserRole();
  const navItems = roleNavItems[role] || [];

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
          <h1 className="text-2xl font-bold mb-8">ATS System</h1>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-2 transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-200 hover:bg-slate-800"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-1">
          <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Recruitment ATS</p>
              <h2 className="text-xl font-semibold text-slate-900">
                {navItems.find((item) => location.pathname.startsWith(item.path))
                  ?.label || "Dashboard"}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md bg-slate-900 text-white px-4 py-2 text-sm font-medium hover:bg-slate-700"
            >
              Logout
            </button>
          </header>
          <section className="p-6">
            <Outlet />
          </section>
        </main>
      </div>
    </div>
  );
}

export default Layout;
