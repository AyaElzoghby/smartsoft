import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Signup from "./pages/Signup/Signup";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";
import Layout from "./Layout/Layout";
import { Toaster } from "react-hot-toast";


export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Login /> },

        { path: "Home", element: <Home /> },
        { path: "Signup", element: <Signup /> },
      ],
    },
  ]);

  return (
    <>
      
          <RouterProvider router={router} />
     
      <Toaster position="top-right" />
    </>
  );
}
