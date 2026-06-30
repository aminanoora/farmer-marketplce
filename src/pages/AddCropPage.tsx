import AddCropPage from "../components/AddCropPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";
import { useNotification } from "../contexts/NotificationContext";

export default function AddCropPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { addProduct } = useProducts();
  const { signOut } = useAuth();
  const { setNotification } = useNotification();

  return (
    <AddCropPage
      userEmail={userEmail || ""}
      userName={userName || undefined}
      userAvatar={userAvatar}
      onAddProduct={addProduct}
      onNavigateTo={navigate}
      onSignOut={() => {
        signOut();
        navigate("/");
      }}
      setNotification={setNotification}
    />
  );
}