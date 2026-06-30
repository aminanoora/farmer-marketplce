import UserProfilePage from "../components/UserProfilePage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function UserProfilePageWrapper() {
  const { userEmail, userName, userAvatar, setUser, signOut } = useAuth();
  const navigate = useNavigate();
  const { setNotification } = useNotification();

  return (
    <UserProfilePage
      userEmail={userEmail || undefined}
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