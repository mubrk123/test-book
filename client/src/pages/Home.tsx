import { usePracticeSets } from "@/hooks/use-api";
import { SetCard } from "@/components/SetCard";
import { Search, Bell, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { data: sets, isLoading } = usePracticeSets();

  // Show only top 3 on home
  const recentSets = sets?.slice(0, 3) || [];

  return (
    <div className="px-6 py-4 flex flex-col h-full">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Good morning,</p>
          <h1 className="text-2xl font-display font-bold text-foreground">Student 👋</h1>
        </div>
        <button className="w-10 h-10 rounded-full bg-card shadow-sm border border-border flex items-center justify-center relative active:scale-95 transition-transform">
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-card" />
        </button>
      </header>

      {/* Search Bar */}
      <div className="relative mb-8">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-3.5 bg-card border border-border rounded-2xl text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
          placeholder="Search subjects, topics..."
        />
      </div>

      {/* Daily Goal Card */}
      <div className="bg-gradient-to-br from-primary to-indigo-500 rounded-3xl p-6 text-white shadow-lg shadow-primary/25 mb-8 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-black/10 rounded-full blur-2xl" />
        
        <div className="relative z-10 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-xs font-semibold tracking-wider uppercase text-white/80">Daily Goal</span>
            </div>
            <h2 className="text-xl font-display font-bold mb-1">Keep it up!</h2>
            <p className="text-sm text-white/80">You're 2 sets away from your goal.</p>
          </div>
          <div className="w-16 h-16 rounded-full border-4 border-white/20 flex items-center justify-center relative">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-white drop-shadow-md"
                strokeDasharray="60, 100"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              />
            </svg>
            <span className="font-bold text-lg">60%</span>
          </div>
        </div>
      </div>

      {/* Recent Practice Sets */}
      <div className="flex-1">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-lg font-display font-bold text-foreground">Recent Practice</h2>
          <Link href="/practice" className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
            See all
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-card h-32 rounded-2xl animate-pulse border border-border" />
            ))}
          </div>
        ) : sets?.length === 0 ? (
          <div className="text-center py-10 bg-card rounded-2xl border border-dashed border-border">
            <p className="text-muted-foreground text-sm">No practice sets yet.</p>
            <Link href="/upload" className="text-primary font-medium text-sm mt-2 inline-block">Upload a PDF to start</Link>
          </div>
        ) : (
          <div className="space-y-4 pb-6">
            {recentSets.map((set) => (
              <SetCard key={set.id} {...set} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
