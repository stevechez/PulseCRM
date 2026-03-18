import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  KanbanSquare, 
  Mail, 
  Settings,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className }: SidebarProps) {
  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Contacts", href: "/contacts", icon: Users },
    { name: "Pipeline", href: "/pipeline", icon: KanbanSquare },
    { name: "Campaigns", href: "/campaigns", icon: Mail },
  ];

  return (
    <div className={cn("pb-12", className)}>
      <div className="space-y-4 py-4 h-full flex flex-col">
        {/* Brand Header */}
        <div className="px-6 py-2 flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-bold tracking-tight">PulseCRM</h2>
        </div>
        
        {/* Primary Navigation */}
        <div className="px-3 py-2 flex-1">
          <div className="space-y-1">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                className="w-full justify-start gap-3 text-muted-foreground hover:text-primary"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              </Button>
            ))}
          </div>
        </div>

        {/* Bottom Settings */}
        <div className="px-3 mt-auto">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-muted-foreground"
            asChild
          >
            <Link href="/settings">
              <Settings className="h-4 w-4" />
              Settings
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}