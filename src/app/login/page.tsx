import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AuthForm } from "./auth-form"; // You'll create this component next

export default async function LoginPage() {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
      },
    }
  );

  const { data: { session } } = await supabase.auth.getSession();

  // If user is already logged in, send them to the dashboard
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] dark:bg-[#050505] px-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tighter">Welcome to PULSE</h1>
          <p className="text-muted-foreground mt-2">Sign in or create your account to continue</p>
        </div>
        
        {/* This would be your Supabase Auth UI component or custom form */}
        <AuthForm /> 
      </div>
    </div>
  );
}