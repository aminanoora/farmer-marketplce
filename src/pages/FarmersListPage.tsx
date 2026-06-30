import FarmersListPage from "../components/FarmersListPage";
import { useNavigate } from "react-router-dom";
import { useFarmers } from "../contexts/FarmerContext";

export default function FarmersListPageWrapper() {
  const navigate = useNavigate();
  const { farmers } = useFarmers();

  return (
    <FarmersListPage
      onBackToHome={() => navigate("/")}
      onNavigateTo={navigate}
      farmersList={farmers}
    />
  );
}