import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Database } from "@/types/database";
import { DollarSign, Clock } from "lucide-react";

type Deal = Database['public']['Tables']['deals']['Row'];

interface DealCardProps {
  deal: Deal;
  onClick: () => void;
}

export function DealCard({ deal, onClick }: DealCardProps) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: deal.id,
    data: { stage: deal.stage } // Attach metadata for the drop handler
  });

  const style = {
    transform: CSS.Transform.toString(transform),
  };

  // Format currency for the UI
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(deal.amount || 0);

  // Format date if it exists
  const closeDate = deal.expected_close_date 
    ? new Date(deal.expected_close_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    : 'No date';

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="touch-none" // Prevents mobile scrolling issues while dragging
    >
      <Card onClick={onClick} className={`cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors ${isDragging ? 'opacity-50 ring-2 ring-primary' : 'shadow-sm'}`}>
        <CardHeader className="p-3 pb-2">
          <CardTitle className="text-sm font-medium leading-tight">
            {deal.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 pt-0 flex flex-col gap-2">
          
          <div className="flex items-center justify-between text-muted-foreground">
            {/* Amount */}
            <div className="flex items-center text-xs font-semibold text-foreground">
              <DollarSign className="h-3 w-3 mr-0.5 text-green-600" />
              {formattedAmount}
            </div>
            
            {/* Expected Close Date */}
            <div className="flex items-center text-xs">
              <Clock className="h-3 w-3 mr-1" />
              {closeDate}
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}