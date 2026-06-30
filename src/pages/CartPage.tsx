import CartPage from "../components/CartPage";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useProducts } from "../contexts/ProductContext";

export default function CartPageWrapper() {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeItem } = useCart();
  const { products } = useProducts();

  return (
    <CartPage
      cart={cart}
      onUpdateQuantity={updateQuantity}
      onRemoveItem={removeItem}
      onCheckout={() => navigate("/products/checkout")}
      onNavigateToProduct={(pId) => {
        if (pId === "/products/all") {
          navigate("/products/all");
        } else {
          navigate(`/products/details/${pId}`);
        }
      }}
      onAddToCart={(product, qty) => {}}
      productsList={products}
    />
  );
}