import { Sidebar } from "@/components/shared/Sidebar";
import { Topbar } from "@/components/shared/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-muted/20">
      {/* Fixed Sidebar for desktop */}
      <Sidebar className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 border-r bg-background" />
      
      {/* Main content wrapper */}
      <div className="md:pl-64 flex flex-col flex-1">
        <Topbar className="sticky top-0 z-40" />
        
        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}