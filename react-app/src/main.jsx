// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom"; // ✅ IMPORTA ESTO
import router from "./router/index.jsx";           // ✅ tu router por defecto
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />             {/* ✅ úsalo aquí */}
  </React.StrictMode>
);
