import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

export default function Layout() {
  const navigate = useNavigate();

  const handleLinkClick = (link: string) => {
    // Handle footer link clicks - navigate to appropriate pages
    switch (link) {
      case "All Produce":
        navigate("/products/all");
        break;
      case "The Farmers":
        navigate("/farmers");
        break;
      default:
        // For other links, just scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
    }
  };

  return (
    <>
      <Outlet />
      <Footer onLinkClick={handleLinkClick} />
    </>
  );
}