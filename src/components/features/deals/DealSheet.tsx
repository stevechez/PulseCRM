import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle 
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActivityTimeline } from "../contacts/ActivityTimeline";
import { Database } from "@/types/database";
import { DollarSign, Building2, User } from "lucide-react";

type Deal = Database['public']['Tables']['deals']['Row'];

interface DealSheetProps {
  deal: Deal | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DealSheet({ deal, isOpen, onOpenChange }: DealSheetProps) {
  if (!deal) return null;

  // Formatter for the header
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(deal.amount || 0);

  // MOCK DATA: So you can see the timeline immediately. 
  // We will wire this to fetch from Supabase based on deal.id next.
  const mockActivities: Database['public']['Tables']['activities']['Row'][] = [
    {
      id: '1',
      user_id: deal.user_id,
      contact_id: deal.contact_id,
      deal_id: deal.id,
      type: 'note',
      content: 'Initial discovery call completed. The client is highly interested in the marketing automation features.',
      metadata: null,
      occurred_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      user_id: deal.user_id,
      contact_id: deal.contact_id,
      deal_id: deal.id,
      type: 'stage_change',
      content: null,
      metadata: { new_stage: 'contacted' },
      occurred_at: new Date(Date.now() - 86400000).toISOString(),
      created_at: new Date(Date.now() - 86400000).toISOString(),
    }
  ];

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl overflow-y-auto border-l">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-2xl">{deal.name}</SheetTitle>
          <div className="flex items-center gap-3 text-sm mt-2">
            <span className="flex items-center font-semibold text-foreground bg-green-500/10 text-green-700 dark:text-green-400 px-2 py-1 rounded-md">
              <DollarSign className="w-4 h-4 mr-0.5" />
              {formattedAmount}
            </span>
            <span className="capitalize px-2 py-1 bg-muted rounded-md font-medium text-muted-foreground">
              {deal.stage.replace('_', ' ')}
            </span>
          </div>
        </SheetHeader>

        <Tabs defaultValue="timeline" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
          
          <TabsContent value="timeline" className="mt-0">
            <ActivityTimeline activities={mockActivities} />
          </TabsContent>
          
          <TabsContent value="details" className="mt-0">
            <div className="space-y-6 bg-muted/30 p-4 rounded-lg border">
              <div>
                <h4 className="text-sm font-medium mb-1 flex items-center gap-2 text-foreground">
                  <User className="w-4 h-4 text-muted-foreground" /> Contact ID
                </h4>
                <p className="text-sm text-muted-foreground font-mono">
                  {deal.contact_id || 'Unassigned'}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-1 flex items-center gap-2 text-foreground">
                  <Building2 className="w-4 h-4 text-muted-foreground" /> Company ID
                </h4>
                <p className="text-sm text-muted-foreground font-mono">
                  {deal.company_id || 'Unassigned'}
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}