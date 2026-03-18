"use client";

import React, { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Loader2, Sparkles } from "lucide-react";
import { createDeal } from "@/actions/crm";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CreateDealModal() {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handlers for World-Class UX
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      await createDeal(formData);
      setOpen(false); // Close modal on success
      // Trigger a toast here if you have sonner/toast installed
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="btn-shimmer gap-2 rounded-full px-4 bg-primary text-primary-foreground">
          <Plus className="h-4 w-4" />
          <span className="font-bold">New Deal</span>
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px] glass rounded-[2rem] border-white/10 p-8 shadow-2xl">
        <DialogHeader className="space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-2">
            <Sparkles className="text-primary w-6 h-6" />
          </div>
          <DialogTitle className="text-2xl font-black tracking-tighter italic uppercase text-foreground">
            Create New Deal
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-medium">
            Fill in the details below to add a new opportunity to your pipeline.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-muted-foreground">
              Deal Name
            </Label>
            <Input 
              id="name" 
              name="name" 
              placeholder="e.g., Website Redesign" 
              required 
              autoFocus 
              className="h-12 rounded-xl bg-white/5 border-white/10 focus:ring-primary font-medium"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount" className="text-xs font-black uppercase tracking-widest text-muted-foreground">
              Deal Value ($)
            </Label>
            <Input 
              id="amount" 
              name="amount" 
              type="number" 
              placeholder="5000" 
              min="0"
              step="0.01"
              required 
              className="h-12 rounded-xl bg-white/5 border-white/10 focus:ring-primary font-medium"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <Button 
              type="button" 
              variant="ghost" 
              className="flex-1 h-12 rounded-xl font-bold"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1 h-12 rounded-xl bg-primary text-primary-foreground font-black btn-shimmer"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Create Deal"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}