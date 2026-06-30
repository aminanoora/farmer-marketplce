import FarmerProfilePage from "../components/FarmerProfilePage";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useFarmers } from "../contexts/FarmerContext";
import { useNotification } from "../contexts/NotificationContext";

export default function FarmerProfilePageWrapper() {
  const { farmerId } = useParams<{ farmerId: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { farmers } = useFarmers();
  const { setNotification } = useNotification();

  return (
    <FarmerProfilePage
      farmerId={farmerId || ""}
      onBackToHome={() => navigate("/")}
      onAddToCart={addToCart}
      onNavigateTo={navigate}
      setNotification={setNotification}
      farmersList={farmers}
    />
  );
}