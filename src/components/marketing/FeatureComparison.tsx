import React from "react";
import { Check, Minus, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// --- DATA ---
// Adjusted to a Competitor Comparison layout
const comparisonFeatures = [
  {
    category: "Platform Performance",
    items: [
      { name: "Real-time Sync", pulse: true, competitorA: false, competitorB: false },
      { name: "Global Edge Network", pulse: true, competitorA: false, competitorB: false },
      { name: "UI Load Time", pulse: "< 50ms", competitorA: "1.2s", competitorB: "800ms" },
    ]
  },
  {
    category: "Modern Features",
    items: [
      { name: "Built-in AI Scoring", pulse: true, competitorA: "Paid Add-on", competitorB: true },
      { name: "Dark Mode Native", pulse: true, competitorA: false, competitorB: false },
      { name: "Transparent Pricing", pulse: true, competitorA: false, competitorB: false },
    ]
  }
];

// Helper to render checkmarks, dashes, or text perfectly
const renderValue = (val: string | boolean) => {
  if (typeof val === "boolean") {
    return val ? (
      <Check className="w-5 h-5 text-primary mx-auto" />
    ) : (
      <Minus className="w-5 h-5 text-muted-foreground/30 mx-auto" />
    );
  }
  return <span className="font-medium">{val}</span>;
};

export function FeatureComparison() {
  return (
    <section className="py-12 md:py-18 px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
          Why teams switch to Pulse
        </h2>
        <p className="text-muted-foreground font-medium text-lg">
          Stop paying for bloated legacy software.
        </p>
      </div>

      <div className="hidden md:block rounded-[2.5rem] border overflow-hidden bg-card/30 backdrop-blur-sm shadow-xl">
        <table className="w-full text-left">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="p-8 text-xs font-black uppercase tracking-widest w-1/3">
                Feature Breakdown
              </th>
              <th className="p-8 text-center font-black uppercase tracking-widest text-primary bg-primary/5 text-lg">
                Pulse
              </th>
              <th className="p-8 text-center font-bold uppercase tracking-widest text-muted-foreground">
                Legacy CRM
              </th>
              <th className="p-8 text-center font-bold uppercase tracking-widest text-muted-foreground">
                Trendy Startup
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonFeatures.map((group) => (
              <React.Fragment key={group.category}>
                <tr className="bg-muted/20">
                  <td colSpan={4} className="p-4 px-8 text-[10px] font-black text-primary uppercase tracking-widest">
                    {group.category}
                  </td>
                </tr>
                {group.items.map((item) => (
                  <tr key={item.name} className="border-b last:border-0 hover:bg-muted/10 transition-colors group">
                    <td className="p-6 px-8 text-sm font-bold flex items-center gap-2">
                      {item.name}
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="w-3.5 h-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
                          </TooltipTrigger>
                          <TooltipContent>How {item.name} impacts your workflow</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </td>
                    <td className="p-6 text-center text-sm font-black bg-primary/5">
                      {renderValue(item.pulse)}
                    </td>
                    <td className="p-6 text-center text-sm text-muted-foreground">
                      {renderValue(item.competitorA)}
                    </td>
                    <td className="p-6 text-center text-sm text-muted-foreground">
                      {renderValue(item.competitorB)}
                    </td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}