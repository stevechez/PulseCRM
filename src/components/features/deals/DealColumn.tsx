import { useDroppable } from "@dnd-kit/core";
import { DealCard } from "./DealCard";
import { Database } from "@/types/database";
import { cn } from "@/lib/utils";

type Deal = Database['public']['Tables']['deals']['Row'];
type Stage = Database['public']['Enums']['deal_stage'];

interface DealColumnProps {
  stage: Stage;
  deals: Deal[];
  onDealClick: (deal: Deal) => void;
}

// Helper to format stage names cleanly (e.g., "stage_change" -> "Stage Change")
const formatStageName = (stage: string) => {
  return stage.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
};

// Add onDealClick here 👇
export function DealColumn({ stage, deals, onDealClick }: DealColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: stage,
  });

  return (
    <div className="flex flex-col w-80 shrink-0">
      {/* Column Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-semibold text-sm text-foreground">
          {formatStageName(stage)}
        </h3>
        <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {deals.length}
        </span>
      </div>

      {/* Drop Zone */}
      <div 
        ref={setNodeRef}
        className={cn(
          "flex-1 bg-muted/30 rounded-lg p-2 flex flex-col gap-2 border-2 transition-colors min-h-[150px]",
          isOver ? "border-primary/50 bg-muted/50" : "border-transparent"
        )}
      >
        {deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} onClick={() => onDealClick(deal)} />
        ))}
      </div>
    </div>
  );
}