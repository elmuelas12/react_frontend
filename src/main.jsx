import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Landing from "./pages/Landing.jsx";
import Ingresar from "./pages/Ingresar.jsx";
import Registro from "./pages/Registro.jsx";
import ProfesoresRegistrados from "./pages/ProfesoresRegistrados.jsx";
import Admin from "./pages/Admin.jsx";
import CambiarContrasena from "./pages/CambiarContrasena.jsx";
import HistorialMovimientos from "./pages/HistorialMovimientos.jsx";
import EditarUsuario from "./pages/EditarUsuario.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,              // layout contenedor
    children: [
      { index: true, element: <Landing /> },   // "/"
      { path: "ingresar", element: <Ingresar /> },
      { path: "registro", element: <Registro /> },
      { path: "profesores", element: <ProfesoresRegistrados /> },
      { path: "admin", element: <Admin /> },
      { path: "admin/recuperar", element: <CambiarContrasena /> },
      { path: "admin/historial", element: <HistorialMovimientos /> },
      { path: "admin/editar/:id", element: <EditarUsuario /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
