import { createRouter, createWebHistory } from "vue-router";

//lazy lodaing
const Home = () => import("../views/Home.vue");

import Products from "../views/Products.vue";
//eager lodaing
import ProductDetails from "../views/ProductDetails.vue";
import AddProduct from "../views/AddProduct.vue";
import NotFound from "../views/NotFound.vue";

const routes = [
  { path: "/", component: Home, alias: "/home" },
  { path: "/products", component: Products },
  { path: "/products/:id", component: ProductDetails },
  { path: "/addProduct", component: AddProduct },
  {
    path: "/:pathMatch(.*)*",
    component: NotFound,
    meta: {
      hideNavBar: true,
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;