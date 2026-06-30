import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";
import { AdminRoute } from "./AdminRoute";
import { ROUTES } from "./routePaths";

// Lazy-loaded page components
const HomePage = lazy(() => import("../pages/HomePage"));
const AllProductsPage = lazy(() => import("../pages/AllProductsPage"));
const ProductDetailsPage = lazy(() => import("../pages/ProductDetailsPage"));
const CartPage = lazy(() => import("../pages/CartPage"));
const CheckoutPage = lazy(() => import("../pages/CheckoutPage"));
const UserProfilePage = lazy(() => import("../pages/UserProfilePage"));
const ChangePasswordPage = lazy(() => import("../pages/ChangePasswordPage"));
const SavedAddressesPage = lazy(() => import("../pages/SavedAddressesPage"));
const AddAddressPage = lazy(() => import("../pages/AddAddressPage"));
const PaymentMethodsPage = lazy(() => import("../pages/PaymentMethodsPage"));
const OrderHistoryPage = lazy(() => import("../pages/OrderHistoryPage"));
const FarmerProfilePage = lazy(() => import("../pages/FarmerProfilePage"));
const FarmersListPage = lazy(() => import("../pages/FarmersListPage"));
const FarmerSettingsPage = lazy(() => import("../pages/FarmerSettingsPage"));
const MyProductsPage = lazy(() => import("../pages/MyProductsPage"));
const FarmerOrdersPage = lazy(() => import("../pages/FarmerOrdersPage"));
const AddCropPage = lazy(() => import("../pages/AddCropPage"));
const FarmerAnalyticsPage = lazy(() => import("../pages/FarmerAnalyticsPage"));
const AdminLoginPage = lazy(() => import("../pages/AdminLoginPage"));
const AdminForgotPasswordPage = lazy(() => import("../pages/AdminForgotPasswordPage"));
const AdminDashboardPage = lazy(() => import("../pages/AdminDashboardPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

function LoadingFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-on-surface-variant font-medium">Loading...</p>
      </div>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Public routes */}
        <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.PRODUCTS_ALL} replace />} />
        <Route path={ROUTES.PRODUCTS_ALL} element={<AllProductsPage />} />
        <Route path={ROUTES.PRODUCTS_CATEGORY} element={<AllProductsPage />} />
        <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetailsPage />} />
        <Route path={ROUTES.PRODUCTS_CART} element={<CartPage />} />
        <Route path={ROUTES.PRODUCTS_CHECKOUT} element={<CheckoutPage />} />
        <Route path={ROUTES.FARMERS} element={<FarmersListPage />} />
        <Route path={ROUTES.FARMER_PROFILE} element={<FarmerProfilePage />} />

        {/* Admin routes */}
        <Route path={ROUTES.ADMIN_LOGIN} element={<AdminLoginPage />} />
        <Route path={ROUTES.ADMIN_FORGOT_PASSWORD} element={<AdminForgotPasswordPage />} />
        <Route
          path={ROUTES.ADMIN_DASHBOARD}
          element={
            <AdminRoute>
              <AdminDashboardPage />
            </AdminRoute>
          }
        />

        {/* Farmer routes */}
        <Route
          path={ROUTES.FARMER_PROFILE_SETTINGS}
          element={
            <ProtectedRoute requiredRole="farmer">
              <FarmerSettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.FARMER_ORDERS}
          element={
            <ProtectedRoute requiredRole="farmer">
              <FarmerOrdersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.FARMER_ANALYTICS}
          element={
            <ProtectedRoute requiredRole="farmer">
              <FarmerAnalyticsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.FARMER_MY_PRODUCTS}
          element={
            <ProtectedRoute requiredRole="farmer">
              <MyProductsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.FARMER_ADD_CROP}
          element={
            <ProtectedRoute requiredRole="farmer">
              <AddCropPage />
            </ProtectedRoute>
          }
        />

        {/* User routes (require authentication) */}
        <Route
          path={ROUTES.USER_PROFILE}
          element={
            <ProtectedRoute requiredRole="consumer">
              <UserProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.USER_CHANGE_PASSWORD}
          element={
            <ProtectedRoute requiredRole="consumer">
              <ChangePasswordPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.USER_SAVED_ADDRESSES}
          element={
            <ProtectedRoute requiredRole="consumer">
              <SavedAddressesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.USER_ADD_ADDRESS}
          element={
            <ProtectedRoute requiredRole="consumer">
              <AddAddressPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.USER_PAYMENT_METHODS}
          element={
            <ProtectedRoute requiredRole="consumer">
              <PaymentMethodsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.USER_ORDER_HISTORY}
          element={
            <ProtectedRoute requiredRole="consumer">
              <OrderHistoryPage />
            </ProtectedRoute>
          }
        />

        {/* Legacy farmer routes (redirect) */}
        <Route path="farmer/orders" element={<Navigate to="/user/farmer/orders" replace />} />
        <Route path="farmer/analytics" element={<Navigate to="/user/farmer/analytics" replace />} />
        <Route path="farmer/my-products" element={<Navigate to="/user/farmer/my-products" replace />} />
        <Route path="farmer/add-crop" element={<Navigate to="/user/farmer/add-crop" replace />} />
        <Route path="farmer/profile-settings" element={<Navigate to="/user/farmer/profile-settings" replace />} />
        <Route path="farmer/prdofile-settings" element={<Navigate to="/user/farmer/profile-settings" replace />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}