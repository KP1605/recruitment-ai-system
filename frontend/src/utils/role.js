export const roleRoutes = {
  HR: "/candidates",
  ACCOUNTS: "/payments",
  HYDERABAD: "/hyderabad",
  ADMIN: "/admin",
};

export function getUserRole() {
  return localStorage.getItem("role");
}

export function getDefaultRouteForRole(role) {
  return roleRoutes[role] || "/login";
}
