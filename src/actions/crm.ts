"use server";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { Database } from "@/types/database";

/**
 * Utility to get a Supabase client inside Server Actions.
 */
const getSupabase = async () => {
  const cookieStore = await cookies();
  
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set({ name, value, ...options });
            });
          } catch {
            // Safe to ignore in Server Actions
          }
        },
      },
    }
  );
};

/**
 * Creates a new Deal and logs the initial activity.
 */
export async function createDeal(formData: FormData) {
  try {
    const supabase = await getSupabase(); 
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) return { success: false, error: "Unauthorized" };

    const name = formData.get("name") as string;
    const amount = parseFloat(formData.get("amount") as string) || 0;
    const contactId = formData.get("contact_id") as string || null;

    // 1. Insert Deal with explicit type casting to bypass 'never'
    const { data: deal, error: dealError } = (await supabase
      .from("deals") as any)
      .insert({
        user_id: session.user.id,
        name,
        amount,
        contact_id: contactId, 
        stage: "lead", 
      })
      .select()
      .single() as { data: any; error: any }; 

    if (dealError) return { success: false, error: dealError.message };
    if (!deal) return { success: false, error: "Failed to retrieve deal." };

    // 2. Log Activity with 'as any' to prevent the property 'id' error
    await supabase.from("activities").insert({
      user_id: session.user.id,
      deal_id: (deal as any).id,
      contact_id: contactId,
      type: "note", 
      content: `System: Deal "${(deal as any).name}" initialized at $${amount.toLocaleString()}.`,
    } as any);

    revalidatePath("/pipeline");
    revalidatePath("/");
    return { success: true, data: deal };

  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Creates a new Contact.
 */
export async function createContact(formData: FormData) {
  try {
    const supabase = await getSupabase(); 
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) return { success: false, error: "Unauthorized" };

    const first_name = formData.get("first_name") as string;
    const last_name = formData.get("last_name") as string;
    const email = formData.get("email") as string;

    const { data, error } = await (supabase
      .from("contacts") as any)
      .insert({
        user_id: session.user.id,
        first_name,
        last_name,
        email,
      })
      .select()
      .single() as { data: any; error: any }; // The Bypass
    
    if (error) return { success: false, error: error.message };

    revalidatePath("/contacts");
    return { success: true, data };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}