import { Outlet } from "react-router-dom";
import "./index.css"; // o tu global

export default function App() {
  return <Outlet />; // renderiza la ruta hija (Landing, Ingresar, Admin)
}
