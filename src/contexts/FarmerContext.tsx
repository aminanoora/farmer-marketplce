import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Farmer } from "../types";
import { farmers as initialFarmers } from "../data";

interface FarmerContextType {
  farmers: Farmer[];
  addFarmer: (farmer: Farmer) => void;
  updateFarmer: (farmer: Farmer) => void;
  deleteFarmer: (farmerId: string) => void;
  toggleVerifyFarmer: (farmerId: string) => void;
  toggleBlockFarmer: (farmerId: string) => void;
  getFarmer: (farmerId: string) => Farmer | undefined;
}

const FarmerContext = createContext<FarmerContextType | undefined>(undefined);

export function FarmerProvider({ children }: { children: ReactNode }) {
  const [farmers, setFarmers] = useState<Farmer[]>(() => {
    try {
      const saved = localStorage.getItem("krishi_farmers_list");
      return saved ? JSON.parse(saved) : initialFarmers;
    } catch {
      return initialFarmers;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("krishi_farmers_list", JSON.stringify(farmers));
    } catch {}
  }, [farmers]);

  const addFarmer = (newFarmer: Farmer) => {
    setFarmers((prev) => [...prev, newFarmer]);
  };

  const updateFarmer = (updatedFarmer: Farmer) => {
    setFarmers((prev) =>
      prev.map((f) => (f.id === updatedFarmer.id ? updatedFarmer : f))
    );
  };

  const deleteFarmer = (farmerId: string) => {
    setFarmers((prev) => prev.filter((f) => f.id !== farmerId));
  };

  const toggleVerifyFarmer = (farmerId: string) => {
    setFarmers((prev) =>
      prev.map((f) =>
        f.id === farmerId ? { ...f, isVerified: !f.isVerified } : f
      )
    );
  };

  const toggleBlockFarmer = (farmerId: string) => {
    setFarmers((prev) =>
      prev.map((f) =>
        f.id === farmerId ? { ...f, isBlocked: !f.isBlocked } : f
      )
    );
  };

  const getFarmer = (farmerId: string) => {
    return farmers.find((f) => f.id === farmerId);
  };

  return (
    <FarmerContext.Provider
      value={{
        farmers,
        addFarmer,
        updateFarmer,
        deleteFarmer,
        toggleVerifyFarmer,
        toggleBlockFarmer,
        getFarmer,
      }}
    >
      {children}
    </FarmerContext.Provider>
  );
}

export function useFarmers(): FarmerContextType {
  const context = useContext(FarmerContext);
  if (!context) {
    throw new Error("useFarmers must be used within a FarmerProvider");
  }
  return context;
}