import FarmerOrdersPage from "../components/FarmerOrdersPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function FarmerOrdersPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { setNotification } = useNotification();

  return (
    <FarmerOrdersPage
      userEmail={userEmail || ""}
      userName={userName || undefined}
      userAvatar={userAvatar}
      onNavigateTo={navigate}
      onSignOut={() => {
        signOut();
        navigate("/");
      }}
      setNotification={setNotification}
    />
  );
}