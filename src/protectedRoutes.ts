import { Navigate, Outlet } from "react-router-dom";

function ProtectedLayout({ user }: { user: any }) {
  if (!user) {
    return <Navigate to="/login" />; // redirect if not logged in
  }
  return <Outlet />; // show protected pages
}

export default ProtectedLayout;
