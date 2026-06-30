import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AllProductsPage from "../components/AllProductsPage";
import { useProducts } from "../contexts/ProductContext";
import { useCart } from "../contexts/CartContext";
import { useFarmers } from "../contexts/FarmerContext";
import { useNotification } from "../contexts/NotificationContext";

export default function AllProductsPageWrapper() {
  const { categoryId } = useParams<{ categoryId?: string }>();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { getFarmer } = useFarmers();

  const handleBuyNow = (product: any, quantity: number = 1) => {
    addToCart(product, quantity);
    navigate("/products/cart");
  };

  return (
    <AllProductsPage
      onBackToHome={() => navigate("/")}
      onAddToCart={addToCart}
      onViewFarmerProfile={(farmer) => navigate(`/farmer/${farmer.id}`)}
      onProductClick={(pId) => navigate(`/products/details/${pId}`)}
      onBuyNow={handleBuyNow}
      selectedCategoryFromPath={categoryId || null}
      onCategoryChange={(catId) => {
        if (catId) {
          navigate(`/products/${catId}`);
        } else {
          navigate("/products/all");
        }
      }}
      productsList={products}
    />
  );
}