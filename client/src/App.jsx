import { useState } from 'react'
import "./App.css";
import Dashboard from '../src/Component/Dashboard/Dashboard';
import Login from '../src/Component/Login/Login';
import Register from '../src/Component/Register/Register';
//Import react-router-dom components
import {createBrowserRouter,RouterProvider,} from "react-router-dom";

const router = createBrowserRouter([
 {
      path: "/",
      element: <div> <Login /> </div>,
    },
    {
      path: "/register",
      element: <div> <Register /> </div>,
    },
    {
      path: "/dashboard",
      element: <div> <Dashboard /> </div>,
    },
  ]);

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <RouterProvider router={router} />
  </div>
  )
}

export default App
