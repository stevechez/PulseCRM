export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      activities: {
        Row: {
          id: string
          user_id: string
          contact_id: string | null
          deal_id: string | null
          type: Database["public"]["Enums"]["activity_type"]
          content: string | null
          metadata: Json | null
          occurred_at: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['activities']['Row'], 'id' | 'created_at' | 'occurred_at'> & { id?: string, created_at?: string, occurred_at?: string }
        Update: Partial<Database['public']['Tables']['activities']['Insert']>
      }
      contacts: {
        Row: {
          id: string
          user_id: string
          company_id: string | null
          first_name: string
          last_name: string | null
          email: string | null
          phone: string | null
          tags: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['contacts']['Row'], 'id' | 'created_at' | 'updated_at'> & { id?: string, created_at?: string, updated_at?: string }
        Update: Partial<Database['public']['Tables']['contacts']['Insert']>
      }
      deals: {
        Row: {
          id: string
          user_id: string
          contact_id: string | null
          company_id: string | null
          name: string
          amount: number | null
          stage: Database["public"]["Enums"]["deal_stage"]
          expected_close_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['deals']['Row'], 'id' | 'created_at' | 'updated_at'> & { id?: string, created_at?: string, updated_at?: string }
        Update: Partial<Database['public']['Tables']['deals']['Insert']>
      }
      companies: {
        Row: {
          id: string
          user_id: string
          name: string
          domain: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['companies']['Row'], 'id' | 'created_at' | 'updated_at'> & { id?: string, created_at?: string, updated_at?: string }
        Update: Partial<Database['public']['Tables']['companies']['Insert']>
      }
    }
    Enums: {
      activity_type: "note" | "email" | "call" | "task" | "stage_change" | "meeting"
      deal_stage: "lead" | "contacted" | "qualified" | "proposal" | "won" | "lost"
    }
  }
}