import AdminLoginPage from "../components/AdminLoginPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function AdminLoginPageWrapper() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const { setNotification } = useNotification();

  return (
    <AdminLoginPage
      onNavigateTo={navigate}
      onLoginSuccess={(email, name, role) => {
        setUser({ email, name, role: (role as "consumer" | "farmer" | "admin") || "admin" });
      }}
      setNotification={setNotification}
    />
  );
}