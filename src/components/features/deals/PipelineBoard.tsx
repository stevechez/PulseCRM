"use client";

import { useState, useEffect } from "react";
import { DndContext, DragEndEvent, closestCorners } from "@dnd-kit/core";
import { DealColumn } from "./DealColumn";
import { createClient } from "@/lib/supabase/client";
import { Database } from "@/types/database";
import { DealSheet } from "./DealSheet";

type Deal = Database['public']['Tables']['deals']['Row'];
type Stage = Database['public']['Enums']['deal_stage'];

const STAGES: Stage[] = ['lead', 'contacted', 'qualified', 'proposal', 'won', 'lost'];

export function PipelineBoard({ initialDeals }: { initialDeals: Deal[] }) {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const supabase = createClient();

  useEffect(() => {
    // Subscribe to ALL changes on the 'deals' table
    const channel = supabase
      .channel('realtime_deals')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'deals' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setDeals((prev) => [...prev, payload.new as Deal]);
          }
          if (payload.eventType === 'UPDATE') {
            setDeals((prev) =>
              prev.map((deal) => (deal.id === payload.new.id ? (payload.new as Deal) : deal))
            );
          }
          if (payload.eventType === 'DELETE') {
            setDeals((prev) => prev.filter((deal) => deal.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase]);

  const handleDragEnd = async (event: DragEndEvent) => {
    // ... (Keep your optimistic UI logic here from the previous step)
    // The realtime subscription acts as a safety net to ensure consistency
  };

 return (
    <>
      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 h-[calc(100vh-12rem)]">
          {STAGES.map((stage) => (
            <DealColumn 
              key={stage} 
              stage={stage} 
              deals={deals.filter(d => d.stage === stage)}
              onDealClick={(deal) => setSelectedDeal(deal)} // Pass handler down
            />
          ))}
        </div>
      </DndContext>

      {/* Global Sheet Component */}
      <DealSheet 
        deal={selectedDeal} 
        isOpen={!!selectedDeal} 
        onOpenChange={(isOpen) => !isOpen && setSelectedDeal(null)} 
      />
    </>
  );
}
