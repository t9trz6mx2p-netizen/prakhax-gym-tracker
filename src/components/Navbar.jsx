import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Dumbbell, LayoutDashboard, History, BarChart3, User, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/workouts", icon: History, label: "Workouts" },
    { path: "/exercises", icon: Dumbbell, label: "Exercises" },
    { path: "/stats", icon: BarChart3, label: "Stats" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-t-2 border-accent/20 md:top-0 md:bottom-auto md:border-b-2 md:border-t-0 shadow-lg">
      <div className="container flex items-center justify-between h-20 px-6 mx-auto">
        <div className="hidden md:flex items-center gap-3 font-black text-2xl text-primary tracking-tighter">
          <div className="p-2 rounded-lg bg-accent text-accent-foreground shadow-md">
            <Crown className="w-6 h-6" />
          </div>
          <span className="uppercase tracking-widest">FlexFlow</span>
        </div>
        
        <div className="flex items-center justify-around w-full md:w-auto md:gap-12">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 text-[10px] font-black uppercase tracking-widest transition-all md:flex-row md:text-sm md:gap-2 px-4 py-2 rounded-full",
                  isActive 
                    ? "text-accent bg-primary/5 shadow-inner" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "animate-pulse")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <button className="p-3 rounded-full bg-accent text-accent-foreground hover:scale-110 transition-transform shadow-lg">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;