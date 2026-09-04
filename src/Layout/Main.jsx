import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer";

const Main = () => {
  return (
    <div className="flex flex-col min-h-screen bg-base-200 text-base-content selection:bg-primary selection:text-primary-content transition-colors duration-200 overflow-x-clip">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Main;
