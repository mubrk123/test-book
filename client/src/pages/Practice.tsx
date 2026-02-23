import { usePracticeSets } from "@/hooks/use-api";
import { SetCard } from "@/components/SetCard";
import { Filter } from "lucide-react";

export default function Practice() {
  const { data: sets, isLoading } = usePracticeSets();

  return (
    <div className="px-6 py-4 flex flex-col h-full">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">All Sets</h1>
        <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center active:scale-95 transition-transform">
          <Filter className="w-5 h-5 text-foreground" />
        </button>
      </header>

      {/* Tags */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6 mb-2">
        {['All', 'UPSC', 'JEE', 'NEET', 'SSC', 'BOARDS'].map((tag, i) => (
          <button 
            key={tag}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              i === 0 
                ? 'bg-foreground text-background shadow-md' 
                : 'bg-card text-muted-foreground border border-border hover:bg-secondary'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="bg-card h-32 rounded-2xl animate-pulse border border-border" />
            ))}
          </div>
        ) : sets?.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No sets available.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sets?.map((set) => (
              <SetCard key={set.id} {...set} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
