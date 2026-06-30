import FarmerSettingsPage from "../components/FarmerSettingsPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function FarmerSettingsPageWrapper() {
  const { userEmail, userName, userAvatar, setUser, signOut } = useAuth();
  const navigate = useNavigate();
  const { setNotification } = useNotification();

  return (
    <FarmerSettingsPage
      userEmail={userEmail || ""}
      userName={userName || undefined}
      userAvatar={userAvatar}
      onUpdateProfile={(name, email) => {
        setUser({ name, email });
      }}
      onUpdateAvatar={(avatar) => {
        setUser({ avatar });
      }}
      onNavigateTo={navigate}
      onSignOut={() => {
        signOut();
        navigate("/");
      }}
      setNotification={setNotification}
    />
  );
}