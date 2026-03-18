import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PipelineBoard } from "@/components/features/deals/PipelineBoard";
import { Database } from "@/types/database";

export default async function PipelinePage() {
  const cookieStore = await cookies();
  
  // Initialize read-only server client
  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {
          // Server components cannot set cookies, which is fine for fetching data
        },
      },
    }
  );

  // 1. Verify Authentication
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session) {
    redirect("/login");
  }

  // 2. Fetch Initial Deals
  const { data: deals, error } = await supabase
    .from("deals")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching deals:", error);
    // In a real app, you might return an error state UI here
  }

  // 3. Render the Page
  return (
    <div className="h-full flex flex-col space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Pipeline</h2>
        <p className="text-muted-foreground mt-1">
          Drag and drop to move deals through your stages.
        </p>
      </div>
      
      {/* This is the client component we built earlier. 
        It takes the server-fetched deals and makes them interactive.
      */}
      <PipelineBoard initialDeals={deals || []} />
    </div>
  );
}