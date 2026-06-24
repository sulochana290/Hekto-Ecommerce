import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from "./Header";
import Signup from "./Signup";
import ProductListApi from "./ProductListApi";


function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Outlet /> 
      </main>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "",
        element: <ProductListApi />, 
      },
      {
        path: "signup",
        element: <Signup />, 
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}