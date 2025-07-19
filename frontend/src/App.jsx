import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Registre from "./pages/Registre";
import { Toaster } from "react-hot-toast";

function App() {
  let route = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/connexion",
      element: <Login />,
    },
    {
      path: "/inscription",
      element: <Registre />,
    },
  ]);

  return (
    <>
      <Toaster />
      <RouterProvider router={route} />
    </>
  );
}

export default App;
