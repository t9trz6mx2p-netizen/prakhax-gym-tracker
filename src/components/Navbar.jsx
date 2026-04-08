import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Dumbbell, LayoutDashboard, History, BarChart3, User } from "lucide-react";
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <div className="container flex items-center justify-between h-16 px-4 mx-auto">
        <div className="hidden md:flex items-center gap-2 font-bold text-xl text-primary">
          <Dumbbell className="w-6 h-6" />
          <span>FlexFlow</span>
        </div>
        
        <div className="flex items-center justify-around w-full md:w-auto md:gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 text-xs font-medium transition-colors md:flex-row md:text-sm md:gap-2",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "animate-pulse")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <button className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;