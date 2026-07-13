export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: string;
          created_at: string;
          first_name: string;
          last_name: string;
          email: string;
          phone: string | null;
          country: string | null;
          current_role: string | null;
          experience_years: string | null;
          sap_module: string;
          career_goal: string | null;
          preferred_contact: string | null;
          status: "NEW" | "CONTACTED" | "BOOKED" | "CANCELLED";
          source: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          first_name: string;
          last_name: string;
          email: string;
          phone?: string | null;
          country?: string | null;
          current_role?: string | null;
          experience_years?: string | null;
          sap_module: string;
          career_goal?: string | null;
          preferred_contact?: string | null;
          status?: "NEW" | "CONTACTED" | "BOOKED" | "CANCELLED";
          source?: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          first_name?: string;
          last_name?: string;
          email?: string;
          phone?: string | null;
          country?: string | null;
          current_role?: string | null;
          experience_years?: string | null;
          sap_module?: string;
          career_goal?: string | null;
          preferred_contact?: string | null;
          status?: "NEW" | "CONTACTED" | "BOOKED" | "CANCELLED";
          source?: string;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          name: string;
          role: string | null;
          company: string | null;
          testimonial: string;
          image_url: string | null;
          display_order: number;
          active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          role?: string | null;
          company?: string | null;
          testimonial: string;
          image_url?: string | null;
          display_order?: number;
          active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          role?: string | null;
          company?: string | null;
          testimonial?: string;
          image_url?: string | null;
          display_order?: number;
          active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          display_order: number;
          active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          question: string;
          answer: string;
          display_order?: number;
          active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          question?: string;
          answer?: string;
          display_order?: number;
          active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          value?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
