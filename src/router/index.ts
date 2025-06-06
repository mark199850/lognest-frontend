// Import Vue Router
import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";

// Import view components (we'll create these later)
// You'll need to update these imports once you create the actual components
// import Login from "../views/Login.vue";
// import Register from "../views/Register.vue";
// import Dashboard from "../views/Dashboard.vue";
// import NotFound from "../views/NotFound.vue";

// Define routes
const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "Home",
    component: () => import("../views/Home.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("../views/Login.vue"),
  },
  {
    path: "/register",
    name: "Register",
    component: () => import("../views/Register.vue"),
  },
  {
    path: "/userspace",
    component: () => import("../views/Userspace.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "/dashboard",
        name: "Dashboard",
        meta: { requiresAuth: true },
        component: () => import("../views/Dashboard.vue"),
      },
      {
        path: "/clients",
        name: "Clients",
        meta: { requiresAuth: true },
        component: () => import("../views/Clients.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("../views/NotFound.vue"),
  },
];

// Create router instance
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("token") !== null;
  console.log(isAuthenticated);
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Redirect to login if trying to access a protected route
    next({ name: "Register" });
  } else {
    next();
  }
});

// Export router
export default router;
