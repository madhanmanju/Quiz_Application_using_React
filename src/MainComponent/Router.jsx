import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Home";
import Welcome from "./Welcome";
import Login from "./Login";
import Signup from "./Signup";
import Quiz from "../QuizComponent/Quiz";
import Result from "../QuizComponent/Result";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      {
        index: true,
        element: <Welcome />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "login",
        element: <Login />,
      },
    ],
  },
  {
    path: "/quiz",
    element: <Quiz />,
  },
  {
    path: "/result",
    element: <Result />,
  },
]);

const Router = () => {
  return <RouterProvider router={router} />;
};

export default Router;
