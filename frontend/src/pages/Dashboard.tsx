import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { verifyUser, logoutUser } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading } = useAppSelector((s) => s.auth);

  useEffect(() => {
    dispatch(verifyUser());
  }, []);

  const logout = async () => {
    await dispatch(logoutUser());
    navigate("/");
  };

  if (loading || !user) return <h3>Loading...</h3>;

  return (
    <div style={{ padding: 30 }}>
      <h2>Dashboard</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}
