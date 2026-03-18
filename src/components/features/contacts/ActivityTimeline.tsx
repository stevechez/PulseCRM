import { 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle2, 
  Calendar,
  ArrowRightLeft
} from "lucide-react";
import { Database } from "@/types/database";
import { cn } from "@/lib/utils";

type Activity = Database['public']['Tables']['activities']['Row'];

// Map the enum types to specific icons and colors
const ACTIVITY_CONFIG: Record<string, { icon: React.ElementType, color: string }> = {
  call: { icon: Phone, color: "text-blue-500 bg-blue-500/10" },
  email: { icon: Mail, color: "text-amber-500 bg-amber-500/10" },
  note: { icon: FileText, color: "text-emerald-500 bg-emerald-500/10" },
  task: { icon: CheckCircle2, color: "text-purple-500 bg-purple-500/10" },
  meeting: { icon: Calendar, color: "text-indigo-500 bg-indigo-500/10" },
  stage_change: { icon: ArrowRightLeft, color: "text-slate-500 bg-slate-500/10" },
};

export function ActivityTimeline({ activities }: { activities: Activity[] }) {
  if (!activities?.length) {
    return <div className="text-muted-foreground text-sm py-4">No recent activity.</div>;
  }

  return (
    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
      {activities.map((activity) => {
        const config = ACTIVITY_CONFIG[activity.type] || ACTIVITY_CONFIG.note;
        const Icon = config.icon;

        return (
          <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Timeline Marker */}
            <div className={cn("flex items-center justify-center w-10 h-10 rounded-full border-2 border-background shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm", config.color)}>
              <Icon className="w-4 h-4" />
            </div>

            {/* Content Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg border bg-card shadow-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm capitalize">{activity.type.replace('_', ' ')}</span>
                <time className="text-xs text-muted-foreground">
                  {new Date(activity.occurred_at || activity.created_at).toLocaleDateString()}
                </time>
              </div>
              
              {/* Render dynamic content based on metadata or content body */}
              <div className="text-sm text-muted-foreground">
                {activity.type === 'stage_change' ? (
                  <span>Moved deal to <strong className="text-foreground">{activity.metadata?.new_stage}</strong></span>
                ) : (
                  <p>{activity.content}</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}