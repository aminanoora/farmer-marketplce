import AdminForgotPasswordPage from "../components/AdminForgotPasswordPage";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function AdminForgotPasswordPageWrapper() {
  const navigate = useNavigate();
  const { setNotification } = useNotification();

  return (
    <AdminForgotPasswordPage onNavigateTo={navigate} setNotification={setNotification} />
  );
}