import React from "react";
import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../Pages/Home";
import MyService from "../Pages/MyService";
import Profile from "../Pages/Profile";
import ServiceDetails from "../components/ServiceDetails";
import Login from "../components/Login";
import Register from "../components/Register";
import PrivateRouter from "../Providers/PrivateRouter";
import ErrorPage1 from "../Pages/ErrorPage1";
import ErrorPage2 from "../Pages/ErrorPage2";
import Loading from "../Pages/Loading";
import UpdateProfile from "../Pages/UpdateProfile";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement:<Loading/>,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("../petsData.json"),
      },
      {
        path: "service",
        Component: MyService,
        loader: () => fetch("../petsData.json"),
      },
      {
        path: "profile",
        Component: Profile,
      },
      {
        path: "updateProfile",
        Component: UpdateProfile,
      },
      {
        path: "/serviceDetails/:id",
        element: (
          <PrivateRouter>
            <ServiceDetails></ServiceDetails>
          </PrivateRouter>
        ),
        loader: () => fetch("../petsData.json"),
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
      {
        path: "/*",
        element: <ErrorPage2/>,
      },
    ],
  },
]);

export default router;
