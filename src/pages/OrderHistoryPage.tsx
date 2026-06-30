import OrderHistoryPage from "../components/OrderHistoryPage";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { products } from "../data";
import { useCart } from "../contexts/CartContext";
import { useNotification } from "../contexts/NotificationContext";

export default function OrderHistoryPageWrapper() {
  const { userEmail, userName, userAvatar } = useAuth();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { addToCart } = useCart();
  const { setNotification } = useNotification();

  return (
    <OrderHistoryPage
      userEmail={userEmail || undefined}
      userName={userName || undefined}
      userAvatar={userAvatar}
      onNavigateTo={navigate}
      onSignOut={() => {
        signOut();
        navigate("/");
      }}
      onAddToCart={(prodName, price) => {
        const exactProduct = products.find(
          (p) => p.name.toLowerCase() === prodName.toLowerCase()
        ) || {
          id: "reorder-" + Math.floor(100 + Math.random() * 900),
          name: prodName,
          price: price,
          unit: "unit",
          farmerId: "f-roots",
          imageUrl:
            "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80",
          category: "vegetables",
          rating: 4.8,
          reviewsCount: 12,
          inStock: true,
          isOrganic: true,
          description: prodName,
          tags: [],
        };
        addToCart(exactProduct);
      }}
      setNotification={setNotification}
    />
  );
}