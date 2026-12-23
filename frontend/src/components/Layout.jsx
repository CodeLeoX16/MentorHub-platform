// Purpose: Renders the reusable React Layout interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import React from "react";
import Footer from "./Footer";
import { Nav } from "./Nav";

const Layout = ({ children }) => {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#F8FAFC] text-slate-900 antialiased selection:bg-[#1D4ED8] selection:text-white">
      {/* Subtle cobalt wash behind the header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-80 overflow-hidden">
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[640px] h-[300px] bg-[#1D4ED8]/10 rounded-full blur-[120px]" />
      </div>

      {/* Sticky Header Layer */}
      <header className="sticky top-0 z-50">
        <Nav />
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {children}
      </main>

      {/* Wave Footer sits directly on the page surface */}
      <div className="relative z-10 mt-auto">
        <Footer />
      </div>
    </div>
  );
};

export default Layout;