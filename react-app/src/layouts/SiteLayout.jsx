// src/layouts/SiteLayout.jsx
import { Outlet } from "react-router-dom";
import NavBar from "../components/navbar.jsx"; // <- coincide con tu archivo 'navbar.jsx'
import Footer from "../components/Footer.jsx";

export default function SiteLayout() {
  return (
    <>
      <NavBar />
      <main className="container section">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
