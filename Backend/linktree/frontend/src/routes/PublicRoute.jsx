import { Navigate, Outlet } from "react-router";
import { useAuth } from "../features/auth/hooks/useAuth";

const PublicRoute = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center text-white text-xl">
        Loading...
      </div>
    );
  }

  if (user) {
    return (
      <Navigate to={user?.username ? `/${user.username}` : "/home"} replace />
    );
  }

  return <Outlet />;
};

export default PublicRoute;
