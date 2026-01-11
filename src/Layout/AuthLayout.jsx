import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export const AuthLayout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  return (
    <>
      <div className="font-mono">
        <Outlet />
      </div>
    </>
  );
};
