import { Bell, Search, UserCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TopbarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Topbar({ className }: TopbarProps) {
  return (
    <header className={cn("h-14 border-b bg-background flex items-center justify-between px-4 md:px-6", className)}>
      
      {/* Mobile spacer / Global Search */}
      <div className="flex-1 flex items-center gap-4">
        <div className="relative w-full max-w-md hidden md:flex">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search contacts, deals, or companies..."
            className="w-full bg-muted/50 pl-9 focus-visible:bg-background"
          />
        </div>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        
        <Button variant="ghost" size="icon" className="rounded-full ml-2">
          <UserCircle className="h-7 w-7 text-muted-foreground" />
          <span className="sr-only">User Menu</span>
        </Button>
      </div>
      
    </header>
  );
}