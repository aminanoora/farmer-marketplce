import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  email: string | null;
  name: string | null;
  role: "consumer" | "farmer" | "admin" | null;
  avatar: string;
}

interface AuthContextType extends User {
  setUser: (user: Partial<User>) => void;
  signOut: () => void;
  isAuthenticated: boolean;
  isFarmer: boolean;
  isAdmin: boolean;
  userEmail: string | null;
  userName: string | null;
  userAvatar: string;
  userRole: "consumer" | "farmer" | "admin" | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDB4joQOWKXogLJyQFSS7AZ_jvMtT6G8EXxCAZ37X1JrJUZLXxwHis0gdBIaVpxEYhspn0ixUdBQOsXI71D8ZnQG3MQhfl5TaSFsSOboocjPU93P--NiiAuIL-07GCODasucfj_T4_EirEmQFq1uvSczzFFvwkEbkX1LW7JnaK7gMww-xiIHy6QEY-Q7OZy7smYU5glwPeNnnwDJX9plMTcrD4Iv33bC1GLvlB3UZ6HF6CBF5FSXBr7f1Cw61_pQMRhntGcOzVfoQKS";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User>(() => ({
    email: getStoredItem("krishi_user_email"),
    name: getStoredItem("krishi_user_name"),
    role: (getStoredItem("krishi_user_role") as User["role"]) || null,
    avatar: getStoredItem("krishi_user_avatar") || DEFAULT_AVATAR,
  }));

  useEffect(() => {
    if (user.avatar) {
      try {
        localStorage.setItem("krishi_user_avatar", user.avatar);
      } catch (e) {
        console.warn("Storage write error for avatar:", e);
      }
    }
  }, [user.avatar]);

  useEffect(() => {
    try {
      if (user.email) {
        localStorage.setItem("krishi_user_email", user.email);
      } else {
        localStorage.removeItem("krishi_user_email");
      }
    } catch {}
  }, [user.email]);

  useEffect(() => {
    try {
      if (user.name) {
        localStorage.setItem("krishi_user_name", user.name);
      } else {
        localStorage.removeItem("krishi_user_name");
      }
    } catch {}
  }, [user.name]);

  useEffect(() => {
    try {
      if (user.role) {
        localStorage.setItem("krishi_user_role", user.role);
      } else {
        localStorage.removeItem("krishi_user_role");
      }
    } catch {}
  }, [user.role]);

  const setUser = (updates: Partial<User>) => {
    setUserState((prev) => ({ ...prev, ...updates }));
  };

  const signOut = () => {
    setUserState({
      email: null,
      name: null,
      role: null,
      avatar: DEFAULT_AVATAR,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        ...user,
        setUser,
        signOut,
        isAuthenticated: !!user.email,
        isFarmer: user.role === "farmer",
        isAdmin: user.role === "admin",
        userEmail: user.email,
        userName: user.name,
        userAvatar: user.avatar,
        userRole: user.role,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function getStoredItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}