import FarmerAnalyticsPage from "../components/FarmerAnalyticsPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";
import { useNotification } from "../contexts/NotificationContext";

export default function FarmerAnalyticsPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { signOut } = useAuth();
  const { setNotification } = useNotification();

  return (
    <FarmerAnalyticsPage
      userEmail={userEmail || ""}
      userName={userName || undefined}
      userAvatar={userAvatar}
      productsList={products}
      onNavigateTo={navigate}
      onSignOut={() => {
        signOut();
        navigate("/");
      }}
      setNotification={setNotification}
    />
  );
}