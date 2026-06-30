import { useParams, useNavigate } from "react-router-dom";
import ProductDetailsPage from "../components/ProductDetailsPage";
import { useProducts } from "../contexts/ProductContext";
import { useCart } from "../contexts/CartContext";
import { useWishlist } from "../contexts/WishlistContext";
import { useFarmers } from "../contexts/FarmerContext";
import { useNotification } from "../contexts/NotificationContext";

export default function ProductDetailsPageWrapper() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const { getFarmer } = useFarmers();
  const { setNotification } = useNotification();

  const handleBuyNow = (product: any, quantity: number = 1) => {
    addToCart(product, quantity);
    navigate("/products/cart");
  };

  const handleViewFarmerProfile = (farmer: any) => {
    navigate(`/farmer/${farmer.id}`);
  };

  const handleNavigateToProduct = (pId: string) => {
    navigate(`/products/details/${pId}`);
  };

  const handleBackToAllProducts = (categoryId?: string) => {
    if (categoryId) {
      navigate(`/products/${categoryId}`);
    } else {
      navigate("/products/all");
    }
  };

  return (
    <ProductDetailsPage
      productId={productId || ""}
      onBackToHome={() => navigate("/")}
      onBackToAllProducts={handleBackToAllProducts}
      onAddToCart={addToCart}
      onViewFarmerProfile={handleViewFarmerProfile}
      onNavigateToProduct={handleNavigateToProduct}
      wishlist={wishlist}
      onToggleWishlist={toggleWishlist}
      onBuyNow={handleBuyNow}
      productsList={products}
    />
  );
}