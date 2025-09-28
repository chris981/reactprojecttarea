import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import routes from "./router/index.jsx";
import Footer from "./components/Footer.jsx";
import navbar from "./components/navbar.jsx";
import SiteLayout from "./layouts/SiteLayout.jsx";
export default function App() {
const element = useRoutes(routes);
return (
    <>
     <Suspense fallback={<div style={{ padding: 24 }}>Cargando…</div>}>
      {element}
    </Suspense>
    </>
 
  );
}