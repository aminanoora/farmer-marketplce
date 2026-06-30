export const ROUTES = {
  HOME: "/",
  ADMIN_LOGIN: "/admin/login",
  ADMIN_FORGOT_PASSWORD: "/admin/forgot-password",
  ADMIN_DASHBOARD: "/admin/dashboard",
  FARMERS: "/farmers",
  FARMER_PROFILE: "/farmer/:farmerId",
  FARMER_PROFILE_SETTINGS: "/user/farmer/profile-settings",
  FARMER_ORDERS: "/user/farmer/orders",
  FARMER_ANALYTICS: "/user/farmer/analytics",
  FARMER_MY_PRODUCTS: "/user/farmer/my-products",
  FARMER_ADD_CROP: "/user/farmer/add-crop",
  PRODUCTS_ALL: "/products/all",
  PRODUCTS_CATEGORY: "/products/:categoryId",
  PRODUCT_DETAILS: "/products/details/:productId",
  PRODUCTS_CART: "/products/cart",
  PRODUCTS_CHECKOUT: "/products/checkout",
  USER_PROFILE: "/user/profile",
  USER_CHANGE_PASSWORD: "/user/profile/change-password",
  USER_SAVED_ADDRESSES: "/user/saved-address",
  USER_ADD_ADDRESS: "/user/saved-address/add-address",
  USER_PAYMENT_METHODS: "/user/payment-methods",
  USER_ORDER_HISTORY: "/user/order-history",
} as const;

export type RoutePath = typeof ROUTES[keyof typeof ROUTES];

export const PROTECTED_ROUTES = {
  FARMER: [
    ROUTES.FARMER_PROFILE_SETTINGS,
    ROUTES.FARMER_ORDERS,
    ROUTES.FARMER_ANALYTICS,
    ROUTES.FARMER_MY_PRODUCTS,
    ROUTES.FARMER_ADD_CROP,
  ],
  ADMIN: [ROUTES.ADMIN_DASHBOARD],
  USER: [
    ROUTES.USER_PROFILE,
    ROUTES.USER_CHANGE_PASSWORD,
    ROUTES.USER_SAVED_ADDRESSES,
    ROUTES.USER_ADD_ADDRESS,
    ROUTES.USER_PAYMENT_METHODS,
    ROUTES.USER_ORDER_HISTORY,
  ],
} as const;