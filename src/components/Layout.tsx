import React from "react";
import Navbar from "./Navbar";
import { MadeWithDyad } from "./made-with-dyad";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20 md:pb-0 md:pt-16">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {children}
      </main>
      <footer className="hidden md:block py-8 border-t mt-auto">
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default Layout;