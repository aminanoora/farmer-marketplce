import SavedAddressesPage from "../components/SavedAddressesPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function SavedAddressesPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { setNotification } = useNotification();

  return (
    <SavedAddressesPage
      userEmail={userEmail || undefined}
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