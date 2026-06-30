import AdminDashboardPage from "../components/AdminDashboardPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useFarmers } from "../contexts/FarmerContext";
import { useProducts } from "../contexts/ProductContext";
import { useNotification } from "../contexts/NotificationContext";

export default function AdminDashboardPageWrapper() {
  const { userEmail, userName, signOut } = useAuth();
  const navigate = useNavigate();
  const { setNotification } = useNotification();
  const { farmers, toggleVerifyFarmer, updateFarmer, deleteFarmer, toggleBlockFarmer, addFarmer } = useFarmers();
  const { products, toggleProductStock, deleteProduct, updateProduct } = useProducts();

  return (
    <AdminDashboardPage
      userEmail={userEmail || ""}
      userName={userName || undefined}
      farmersList={farmers}
      productsList={products}
      onNavigateTo={navigate}
      onSignOut={() => {
        signOut();
        navigate("/");
      }}
      onToggleVerifyFarmer={toggleVerifyFarmer}
      onUpdateFarmer={updateFarmer}
      onDeleteFarmer={deleteFarmer}
      onToggleBlockFarmer={toggleBlockFarmer}
      onToggleProductStock={toggleProductStock}
      onDeleteProduct={deleteProduct}
      onUpdateProduct={updateProduct}
      onAddFarmer={addFarmer}
      setNotification={setNotification}
    />
  );
}