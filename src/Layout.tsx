import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full">
      <Sidebar/>
      <main className="flex flex-col w-full">
        <Navbar />
        {children}
      </main>
    </div>
  );
}

export default Layout;
