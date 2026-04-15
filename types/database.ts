// ============================================================
// AGRILT Systems — Supabase Database Types
// Generated from schema: supabase/migrations/001_initial_schema.sql
// ============================================================

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type ProfileRole = 'FARMER' | 'BUYER' | 'PROVIDER' | 'ADMIN';
export type KycStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type ListingType = 'PRODUCE' | 'EQUIPMENT';
export type PaymentMethod = 'MTN_MOMO' | 'AIRTEL_MONEY' | 'BANK';
export type PaymentStatus = 'UNPAID' | 'HELD' | 'RELEASED' | 'REFUNDED' | 'FAILED';
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string | null;
          role: ProfileRole;
          kyc_status: KycStatus;
          kyc_documents: Json | null;
          avatar_url: string | null;
          district: string | null;
          bio: string | null;
          language: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          phone?: string | null;
          role: ProfileRole;
          kyc_status?: KycStatus;
          kyc_documents?: Json | null;
          avatar_url?: string | null;
          district?: string | null;
          bio?: string | null;
          language?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          phone?: string | null;
          role?: ProfileRole;
          kyc_status?: KycStatus;
          kyc_documents?: Json | null;
          avatar_url?: string | null;
          district?: string | null;
          bio?: string | null;
          language?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      listings: {
        Row: {
          id: string;
          seller_id: string;
          type: ListingType;
          title: string;
          description: string | null;
          category: string;
          price: number;
          price_unit: string;
          currency: string;
          quantity: number | null;
          stock: number;
          images: string[];
          district: string | null;
          latitude: number | null;
          longitude: number | null;
          expiry_date: string | null;
          is_active: boolean;
          is_featured: boolean;
          view_count: number;
          metadata: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          seller_id: string;
          type: ListingType;
          title: string;
          description?: string | null;
          category: string;
          price: number;
          price_unit: string;
          currency?: string;
          quantity?: number | null;
          stock?: number;
          images?: string[];
          district?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          expiry_date?: string | null;
          is_active?: boolean;
          is_featured?: boolean;
          view_count?: number;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          seller_id?: string;
          type?: ListingType;
          title?: string;
          description?: string | null;
          category?: string;
          price?: number;
          price_unit?: string;
          currency?: string;
          quantity?: number | null;
          stock?: number;
          images?: string[];
          district?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          expiry_date?: string | null;
          is_active?: boolean;
          is_featured?: boolean;
          view_count?: number;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'listings_seller_id_fkey';
            columns: ['seller_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      orders: {
        Row: {
          id: string;
          buyer_id: string;
          listing_id: string;
          quantity: number;
          unit_price: number;
          subtotal: number;
          commission: number;
          logistics_fee: number;
          total: number;
          payment_method: PaymentMethod | null;
          payment_status: PaymentStatus;
          order_status: OrderStatus;
          delivery_address: string | null;
          tx_reference: string | null;
          status_history: Json;
          escrow_released_at: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          buyer_id: string;
          listing_id: string;
          quantity: number;
          unit_price: number;
          subtotal: number;
          commission: number;
          logistics_fee: number;
          total: number;
          payment_method?: PaymentMethod | null;
          payment_status?: PaymentStatus;
          order_status?: OrderStatus;
          delivery_address?: string | null;
          tx_reference?: string | null;
          status_history?: Json;
          escrow_released_at?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          buyer_id?: string;
          listing_id?: string;
          quantity?: number;
          unit_price?: number;
          subtotal?: number;
          commission?: number;
          logistics_fee?: number;
          total?: number;
          payment_method?: PaymentMethod | null;
          payment_status?: PaymentStatus;
          order_status?: OrderStatus;
          delivery_address?: string | null;
          tx_reference?: string | null;
          status_history?: Json;
          escrow_released_at?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'orders_buyer_id_fkey';
            columns: ['buyer_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'orders_listing_id_fkey';
            columns: ['listing_id'];
            isOneToOne: false;
            referencedRelation: 'listings';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      profile_role: ProfileRole;
      kyc_status: KycStatus;
      listing_type: ListingType;
      payment_method: PaymentMethod;
      payment_status: PaymentStatus;
      order_status: OrderStatus;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}

// Utility types for convenience
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
export type TablesInsert<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];
export type TablesUpdate<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];
export type Enums<T extends keyof Database['public']['Enums']> =
  Database['public']['Enums'][T];

// Convenience aliases
export type Profile = Tables<'profiles'>;
export type Listing = Tables<'listings'>;
export type Order = Tables<'orders'>;

// Listing with joined seller profile
export interface ListingWithSeller extends Listing {
  profiles: Pick<Profile, 'full_name' | 'district' | 'avatar_url'>;
}
