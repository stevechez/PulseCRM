"use client";

import { motion } from "framer-motion";
import { Check, Zap, Shield, Crown, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for solo founders and small pilot teams.",
    price: { monthly: 0, yearly: 0 },
    features: ["Up to 3 users", "Basic Pipeline Tracking", "Email Integration", "24h Support Response"],
    cta: "Start for Free",
    highlight: false,
    icon: <Zap className="w-5 h-5 text-blue-500" />
  },
  {
    name: "Pro",
    description: "The powerhouse for scaling sales organizations.",
    price: { monthly: 49, yearly: 39 },
    features: ["Unlimited users", "Advanced AI Forecasting", "Custom Workflows", "Priority 1h Support", "API Access"],
    cta: "Start Free Trial",
    highlight: true,
    icon: <Star className="w-5 h-5 text-primary" />
  },
  {
    name: "Enterprise",
    description: "Custom infrastructure for global scale.",
    price: { monthly: "Custom", yearly: "Custom" },
    features: ["Dedicated Account Manager", "SSO & SAML", "Custom Data Retention", "On-premise Options"],
    cta: "Contact Sales",
    highlight: false,
    icon: <Crown className="w-5 h-5 text-amber-500" />
  }
];

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="relative py-12 md:py-18 px-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(var(--primary-rgb),0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black tracking-tight mb-6"
          >
            Pricing that <span className="text-primary">scales</span> with you.
          </motion.h2>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-bold ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
            <Switch 
              checked={isYearly} 
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-primary"
            />
            <span className={`text-sm font-bold ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Yearly <span className="ml-1 text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative group p-8 rounded-[2.5rem] border ${
                plan.highlight 
                ? "border-primary bg-primary/[0.02] shadow-[0_0_50px_-12px_rgba(var(--primary-rgb),0.2)]" 
                : "border-border bg-card/50"
              } flex flex-col transition-all hover:scale-[1.02]`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  {plan.icon}
                  <h3 className="text-xl font-black tracking-tight">{plan.name}</h3>
                </div>
                <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black tracking-tighter">
                    {typeof plan.price.monthly === 'number' 
                      ? `$${isYearly ? plan.price.yearly : plan.price.monthly}` 
                      : plan.price.monthly}
                  </span>
                  {typeof plan.price.monthly === 'number' && (
                    <span className="text-muted-foreground font-bold">/mo</span>
                  )}
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
                    <div className="p-0.5 rounded-full bg-primary/10">
                        <Check className="w-3.5 h-3.5 text-primary" />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full h-14 rounded-2xl font-black text-lg transition-all ${
                  plan.highlight 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-90" 
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust Badge */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-12 p-8 rounded-[2rem] border border-dashed border-border text-muted-foreground font-medium">
            <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span>Enterprise Grade Security</span>
            </div>
            <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                <span>99.9% Uptime SLA</span>
            </div>
            <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                <span>Cancel anytime</span>
            </div>
        </div>
      </div>
    </section>
  );
}