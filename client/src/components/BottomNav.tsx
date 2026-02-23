import { Link, useLocation } from "wouter";
import { Home, BookOpen, PlusCircle, User } from "lucide-react";
import { motion } from "framer-motion";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/practice", icon: BookOpen, label: "Practice" },
    { path: "/upload", icon: PlusCircle, label: "Upload" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  // Hide bottom nav on quiz screens for immersive experience
  if (location.startsWith("/quiz/")) return null;

  return (
    <div className="mt-auto bg-card border-t border-border pb-safe pt-2 px-6">
      <div className="flex justify-between items-center mb-2">
        {navItems.map((item) => {
          const isActive = location === item.path || (item.path !== "/" && location.startsWith(item.path));
          
          return (
            <Link 
              key={item.path} 
              href={item.path}
              className="relative flex flex-col items-center p-2 w-16 tap-highlight-transparent"
            >
              <item.icon 
                className={`w-6 h-6 mb-1 transition-colors duration-200 ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-[10px] font-medium transition-colors duration-200 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}>
                {item.label}
              </span>
              
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute -top-2 w-12 h-1 bg-primary rounded-b-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
