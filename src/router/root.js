import { Children, lazy, Suspense } from "react";
const { createBrowserRouter } = require("react-router-dom");
const Home = lazy(() => import("../pages/MainPage"));
const Main = lazy(() => import("../pages/CategoryPage"));
const Sub = lazy(() => import("../pages/CategoryPage"));
const Product = lazy(() => import("../pages/ProductDetailPage"));
const User = lazy(() => import("../pages/UserPage"));
const Login = lazy(() => import("../pages/LoginPage"));
const Join = lazy(() => import("../pages/JoinPage"));
const UserUpdate = lazy(() => import("../pages/UserUpdatePage"));
const Cart = lazy(() => import("../pages/ShoppingCartPage"));
const Event = lazy(() => import("../pages/EventPage"));
const EventDetail = lazy(() => import("../pages/EventDetailPage"));

//Suspense 중지 , Main Component 가져오기 전에는  Loading 을 띄운다
const root = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={null}>
        <Home />
      </Suspense>
    ),
  },
  {
    path: "category/:main", // 예: /category/Men
    element: (
      <Suspense fallback={null}>
        <Main />
      </Suspense>
    ),
  },
  {
    path: "category/:main/:sub", // 예: /category/Men/Running
    element: (
      <Suspense fallback={null}>
        <Sub />
      </Suspense>
    ),
  },
  {
    path: "product/:productId", // 예: /product/1
    element: (
      <Suspense fallback={null}>
        <Product />
      </Suspense>
    ),
  },
  {
    path: "events",
    element: (
      <Suspense fallback={null}>
        <Event />
      </Suspense>
    ),
  },
  {
    path: "events/:id",
    element: (
      <Suspense fallback={null}>
        <EventDetail />
      </Suspense>
    ),
  },
  {
    path: "user",
    element: (
      <Suspense fallback={null}>
        <User />
      </Suspense>
    ),
  },
  {
    path: "user/update",
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <UserUpdate />
      </Suspense>
    ),
  },
  {
    path: "login",
    element: (
      <Suspense fallback={null}>
        <Login />
      </Suspense>
    ),
  },
  {
    path: "join",
    element: (
      <Suspense fallback={null}>
        <Join />
      </Suspense>
    ),
  },
  {
    path: "cart",
    element: (
      <Suspense fallback={null}>
        <Cart />
      </Suspense>
    ),
  },
]);

export default root;
