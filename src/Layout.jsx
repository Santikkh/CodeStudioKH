import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SupportButton from "./components/SupportButton";
import ScrollToTopButton from "./pages/ScrollToTopButton";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Outlet />  {/* Render page content here */}
      </main>
      <SupportButton />
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
