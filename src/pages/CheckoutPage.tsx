import CheckoutPage from "../components/CheckoutPage";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function CheckoutPageWrapper() {
  const { cart, clearCart } = useCart();
  const { userEmail, userName } = useAuth();
  const navigate = useNavigate();

  const handleOrderSuccess = () => {
    clearCart();
    navigate("/user/order-history");
  };

  return (
    <CheckoutPage
      cart={cart}
      userEmail={userEmail || undefined}
      userName={userName || undefined}
      onOrderSuccess={handleOrderSuccess}
      onNavigateTo={navigate}
    />
  );
}