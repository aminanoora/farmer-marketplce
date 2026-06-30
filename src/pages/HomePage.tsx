import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedFarmers from "../components/FeaturedFarmers";
import ProductGrid from "../components/ProductGrid";
import Impact from "../components/Impact";
import Newsletter from "../components/Newsletter";
import { useProducts } from "../contexts/ProductContext";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../contexts/NotificationContext";

export default function HomePage() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { setNotification } = useNotification();

  const handleBuyNow = (product: any, quantity: number = 1) => {
    addToCart(product, quantity);
    navigate("/products/cart");
  };

  return (
    <>
      <Hero
        onSearch={(query) => {}}
        onTagClick={(tag) => {}}
        searchVal=""
        onAddToCart={addToCart}
      />

      <Categories
        selectedCategoryId={null}
        onSelectCategory={(id) => {
          if (id) {
            navigate(`/products/${id}`);
          } else {
            navigate("/products/all");
          }
        }}
      />

      <FeaturedFarmers
        onViewProfile={(farmer) => navigate(`/farmer/${farmer.id}`)}
        onViewAllFarmers={() => navigate("/farmers")}
      />

      <ProductGrid
        onAddToCart={addToCart}
        selectedCategoryId={null}
        searchQuery=""
        onLoadMore={() => navigate("/products/all")}
        onProductClick={(pId) => navigate(`/products/details/${pId}`)}
        onBuyNow={handleBuyNow}
        productsList={products}
      />

      <Impact />
      <Newsletter />
    </>
  );
}