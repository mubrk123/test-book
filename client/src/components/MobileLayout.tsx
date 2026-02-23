import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

interface MobileLayoutProps {
  children: ReactNode;
}

export function MobileLayout({ children }: MobileLayoutProps) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-gray-100 sm:py-8 flex items-center justify-center">
      <div className="mobile-app-container sm:rounded-[2.5rem] sm:h-[844px] sm:min-h-0 bg-background overflow-hidden relative">
        {/* Fake iOS status bar area for desktop preview */}
        <div className="hidden sm:flex h-7 w-full items-center justify-center absolute top-0 z-50">
          <div className="w-1/3 h-5 bg-black rounded-b-3xl"></div>
        </div>

        <main className="flex-1 overflow-y-auto no-scrollbar sm:pt-8 pb-4 relative z-10">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={location}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full flex flex-col"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}
