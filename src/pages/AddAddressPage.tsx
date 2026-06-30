import AddAddressPage from "../components/AddAddressPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function AddAddressPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { setNotification } = useNotification();

  return (
    <AddAddressPage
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