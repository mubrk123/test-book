import { Link } from "wouter";
import { Clock, FileText, ChevronRight } from "lucide-react";

interface SetCardProps {
  id: number;
  title: string;
  examType: string;
  description?: string | null;
  questionCount?: number;
}

export function SetCard({ id, title, examType, description, questionCount = 10 }: SetCardProps) {
  return (
    <Link href={`/quiz/${id}`} className="block w-full">
      <div className="bg-card p-5 rounded-2xl shadow-sm border border-border/60 hover:shadow-md hover:border-primary/20 active:scale-[0.98] transition-all duration-200">
        <div className="flex justify-between items-start mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
            {examType}
          </span>
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
        
        <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-1">
          {title}
        </h3>
        
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {description}
          </p>
        )}
        
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center text-xs text-muted-foreground font-medium">
            <FileText className="w-3.5 h-3.5 mr-1.5" />
            {questionCount} Questions
          </div>
          <div className="flex items-center text-xs text-muted-foreground font-medium">
            <Clock className="w-3.5 h-3.5 mr-1.5" />
            ~{Math.ceil(questionCount * 1.5)} mins
          </div>
        </div>
      </div>
    </Link>
  );
}
