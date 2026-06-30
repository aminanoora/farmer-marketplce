import PaymentMethodsPage from "../components/PaymentMethodsPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function PaymentMethodsPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { setNotification } = useNotification();

  return (
    <PaymentMethodsPage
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