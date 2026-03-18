"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { createBrowserClient } from "@supabase/ssr";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Activity,
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  Github,
} from "lucide-react";
import { toast } from "sonner";

export function AuthForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState<string>("login");

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      if (view === "magic-link") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        toast.success("Check your email for the login link!");
      } else if (view === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast.success("Account created! Please verify your email.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        window.location.href = "/dashboard";
      }
    } catch (error: any) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: "github" | "google") => {
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-full max-w-[400px] space-y-6"
    >
      {/* View Switcher */}
      <div className="bg-muted mb-6 flex rounded-xl p-1">
        <button
          onClick={() => setView("login")}
          className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${view === "login" ? "bg-white shadow-sm dark:bg-slate-800" : "text-muted-foreground"}`}
        >
          Login
        </button>
        <button
          onClick={() => setView("signup")}
          className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${view === "signup" ? "bg-white shadow-sm dark:bg-slate-800" : "text-muted-foreground"}`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleAuth} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <div className="relative">
            <Mail className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@company.com"
              className="h-12 rounded-xl pl-10"
              required
            />
          </div>
        </div>

        {view !== "magic-link" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <button
                type="button"
                onClick={() => setView("magic-link")}
                className="text-primary text-xs font-medium hover:underline"
              >
                Use Magic Link instead?
              </button>
            </div>
            <div className="relative">
              <Lock className="text-muted-foreground absolute top-3 left-3 h-4 w-4" />
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                className="h-12 rounded-xl pl-10"
                required={view !== "magic-link"}
              />
            </div>
          </div>
        )}

        <Button
          disabled={isLoading}
          className="bg-primary h-12 w-full rounded-xl text-base font-bold transition-all hover:opacity-90"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : view === "login" ? (
            "Sign In"
          ) : view === "signup" ? (
            "Create Account"
          ) : (
            "Send Magic Link"
          )}
          {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <span className="border-muted w-full border-t" />
        </div>
        <div className="text-muted-foreground relative flex justify-center text-xs uppercase">
          <span className="bg-[#fafafa] px-2 font-black tracking-widest dark:bg-[#050505]">
            Or continue with
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button
          variant="outline"
          onClick={() => handleSocialLogin("github")}
          className="border-muted hover:bg-muted/50 h-12 rounded-xl font-bold"
        >
          <Github className="mr-2 h-4 w-4" /> Github
        </Button>
        <Button
          variant="outline"
          className="border-muted hover:bg-muted/50 h-12 rounded-xl font-bold"
        >
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Google
        </Button>
      </div>

      <p className="text-muted-foreground mt-8 text-center text-xs">
        By continuing, you agree to our{" "}
        <a href="/terms" className="hover:text-primary underline">
          Terms
        </a>{" "}
        and{" "}
        <a href="/privacy" className="hover:text-primary underline">
          Privacy Policy
        </a>
        .
      </p>
    </motion.div>
  );
}
