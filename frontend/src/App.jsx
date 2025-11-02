import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./pages/Home"
import AppLayout from "./AppLayout"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import OtpVerification from "./pages/OtpVerification"

function App() {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/register",
      element: <Register />
    },
    {
      path: "/user/otpverification/:id",
      element: <OtpVerification />
    },
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/dashboard",
          element: <Dashboard />
        }
      ]
    },
  ])

  return (
    <RouterProvider router={router}/>
  )
}

export default App
