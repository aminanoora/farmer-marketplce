import MyProductsPage from "../components/MyProductsPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";
import { useNotification } from "../contexts/NotificationContext";

export default function MyProductsPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { products, updateProduct } = useProducts();
  const { signOut } = useAuth();
  const { setNotification } = useNotification();

  return (
    <MyProductsPage
      userEmail={userEmail || ""}
      userName={userName || undefined}
      userAvatar={userAvatar}
      productsList={products}
      onUpdateProduct={updateProduct}
      onNavigateTo={navigate}
      onSignOut={() => {
        signOut();
        navigate("/");
      }}
      setNotification={setNotification}
    />
  );
}