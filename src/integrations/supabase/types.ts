export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      enquiry_rate_limits: {
        Row: {
          attempts: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          key: string
          window_start?: string
        }
        Update: {
          attempts?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      investor_alert_deliveries: {
        Row: {
          created_at: string
          error: string | null
          gmail_message_id: string | null
          id: string
          investor_id: string
          opportunity_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          gmail_message_id?: string | null
          id?: string
          investor_id: string
          opportunity_id: string
          status?: string
        }
        Update: {
          created_at?: string
          error?: string | null
          gmail_message_id?: string | null
          id?: string
          investor_id?: string
          opportunity_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "investor_alert_deliveries_investor_id_fkey"
            columns: ["investor_id"]
            isOneToOne: false
            referencedRelation: "investor_interests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "investor_alert_deliveries_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "investor_opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      investor_alert_send_gate: {
        Row: {
          last_started_at: string | null
          singleton: boolean
        }
        ComputedFields: never
        Insert: {
          last_started_at?: string | null
          singleton?: boolean
        }
        Update: {
          last_started_at?: string | null
          singleton?: boolean
        }
        Relationships: []
      }
      investor_enquiries: {
        Row: {
          created_at: string
          delivery_error: string | null
          email: string
          enquiry_sent: boolean
          id: string
          interests: string
          name: string
          next_steps: Json | null
          organisation: string
          phone: string
          recommendations: Json | null
          submission_id: string
          summary: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_error?: string | null
          email: string
          enquiry_sent?: boolean
          id?: string
          interests: string
          name: string
          next_steps?: Json | null
          organisation?: string
          phone?: string
          recommendations?: Json | null
          submission_id: string
          summary?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          delivery_error?: string | null
          email?: string
          enquiry_sent?: boolean
          id?: string
          interests?: string
          name?: string
          next_steps?: Json | null
          organisation?: string
          phone?: string
          recommendations?: Json | null
          submission_id?: string
          summary?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      investor_interests: {
        Row: {
          alerts_consent: boolean
          created_at: string
          email: string
          id: string
          name: string
          organisation: string
          sectors: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alerts_consent?: boolean
          created_at?: string
          email: string
          id?: string
          name: string
          organisation?: string
          sectors: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          alerts_consent?: boolean
          created_at?: string
          email?: string
          id?: string
          name?: string
          organisation?: string
          sectors?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      investor_opportunities: {
        Row: {
          approved_at: string | null
          created_at: string
          created_by: string
          id: string
          page_path: string
          preview_expires_at: string | null
          preview_token: string | null
          sectors: string[]
          summary: string
          title: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          created_at?: string
          created_by: string
          id?: string
          page_path: string
          preview_expires_at?: string | null
          preview_token?: string | null
          sectors: string[]
          summary: string
          title: string
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          created_by?: string
          id?: string
          page_path?: string
          preview_expires_at?: string | null
          preview_token?: string | null
          sectors?: string[]
          summary?: string
          title?: string
        }
        Relationships: []
      }
      payment_items: {
        Row: {
          amount: number
          category: string
          checkout_reference: string | null
          checkout_url: string | null
          checkout_user_id: string | null
          code: string
          created_at: string
          currency: string
          customer_email: string
          description: string
          id: string
          kind: string
          label: string
          paid_at: string | null
          paid_reference: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          checkout_reference?: string | null
          checkout_url?: string | null
          checkout_user_id?: string | null
          code: string
          created_at?: string
          currency?: string
          customer_email?: string
          description?: string
          id?: string
          kind: string
          label: string
          paid_at?: string | null
          paid_reference?: string | null
          status?: string
        }
        Update: {
          amount?: number
          category?: string
          checkout_reference?: string | null
          checkout_url?: string | null
          checkout_user_id?: string | null
          code?: string
          created_at?: string
          currency?: string
          customer_email?: string
          description?: string
          id?: string
          kind?: string
          label?: string
          paid_at?: string | null
          paid_reference?: string | null
          status?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          category: string
          channel: string | null
          checkout_user_id: string | null
          created_at: string
          currency: string
          description: string
          email: string
          emails_sent: boolean
          id: string
          item_code: string
          name: string
          paid_at: string | null
          paystack_transaction_id: string | null
          phone: string
          provider: string
          provider_tracking_id: string | null
          reference: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          channel?: string | null
          checkout_user_id?: string | null
          created_at?: string
          currency?: string
          description: string
          email: string
          emails_sent?: boolean
          id?: string
          item_code?: string
          name: string
          paid_at?: string | null
          paystack_transaction_id?: string | null
          phone?: string
          provider?: string
          provider_tracking_id?: string | null
          reference: string
          status?: string
        }
        Update: {
          amount?: number
          category?: string
          channel?: string | null
          checkout_user_id?: string | null
          created_at?: string
          currency?: string
          description?: string
          email?: string
          emails_sent?: boolean
          id?: string
          item_code?: string
          name?: string
          paid_at?: string | null
          paystack_transaction_id?: string | null
          phone?: string
          provider?: string
          provider_tracking_id?: string | null
          reference?: string
          status?: string
        }
        Relationships: []
      }
      product_reviews: {
        Row: {
          comment: string
          created_at: string
          display_name: string
          id: string
          product_key: string
          rating: number
          reviewed_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          display_name: string
          id?: string
          product_key: string
          rating: number
          reviewed_at?: string | null
          status?: string
          user_id?: string
        }
        Update: {
          comment?: string
          created_at?: string
          display_name?: string
          id?: string
          product_key?: string
          rating?: number
          reviewed_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      real_artisan_enquiries: {
        Row: {
          artisan_count: number | null
          buyer_type: string
          consent: boolean
          country: string
          crafts: string[]
          created_at: string
          delivery_date: string | null
          email: string
          id: string
          kind: string
          message: string
          monthly_capacity: string
          name: string
          organisation: string
          page_path: string
          phone: string
          quantities: string
          region: string
          submission_id: string | null
          target_price: string
        }
        ComputedFields: never
        Insert: {
          artisan_count?: number | null
          buyer_type?: string
          consent: boolean
          country: string
          crafts?: string[]
          created_at?: string
          delivery_date?: string | null
          email?: string
          id?: string
          kind: string
          message?: string
          monthly_capacity?: string
          name: string
          organisation?: string
          page_path: string
          phone?: string
          quantities?: string
          region?: string
          submission_id?: string | null
          target_price?: string
        }
        Update: {
          artisan_count?: number | null
          buyer_type?: string
          consent?: boolean
          country?: string
          crafts?: string[]
          created_at?: string
          delivery_date?: string | null
          email?: string
          id?: string
          kind?: string
          message?: string
          monthly_capacity?: string
          name?: string
          organisation?: string
          page_path?: string
          phone?: string
          quantities?: string
          region?: string
          submission_id?: string | null
          target_price?: string
        }
        Relationships: []
      }
      real_artisan_rate_limits: {
        Row: {
          attempts: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          key: string
          window_start?: string
        }
        Update: {
          attempts?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      scheduled_social_posts: {
        Row: {
          author_id: string
          content: string
          created_at: string
          external_id: string | null
          last_error: string | null
          publish_after: string
          publish_before: string
          slug: string
          started_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string
          external_id?: string | null
          last_error?: string | null
          publish_after: string
          publish_before: string
          slug: string
          started_at?: string | null
          status?: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          external_id?: string | null
          last_error?: string | null
          publish_after?: string
          publish_before?: string
          slug?: string
          started_at?: string | null
          status?: string
        }
        Relationships: []
      }
      seller_products: {
        Row: {
          ai_checked_at: string | null
          ai_flags: Json | null
          ai_recommendation: string | null
          ai_score: number | null
          ai_status: string
          ai_summary: string | null
          created_at: string
          description: string
          id: string
          image_path: string
          name: string
          payment_code: string | null
          price: number
          review_note: string
          reviewed_at: string | null
          seller_id: string
          seller_name: string
          seller_phone: string
          status: string
          venture: string
        }
        ComputedFields: never
        Insert: {
          ai_checked_at?: string | null
          ai_flags?: Json | null
          ai_recommendation?: string | null
          ai_score?: number | null
          ai_status?: string
          ai_summary?: string | null
          created_at?: string
          description: string
          id?: string
          image_path: string
          name: string
          payment_code?: string | null
          price: number
          review_note?: string
          reviewed_at?: string | null
          seller_id: string
          seller_name: string
          seller_phone?: string
          status?: string
          venture: string
        }
        Update: {
          ai_checked_at?: string | null
          ai_flags?: Json | null
          ai_recommendation?: string | null
          ai_score?: number | null
          ai_status?: string
          ai_summary?: string | null
          created_at?: string
          description?: string
          id?: string
          image_path?: string
          name?: string
          payment_code?: string | null
          price?: number
          review_note?: string
          reviewed_at?: string | null
          seller_id?: string
          seller_name?: string
          seller_phone?: string
          status?: string
          venture?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      venture_enquiries: {
        Row: {
          consent: boolean
          country: string
          created_at: string
          email: string
          id: string
          interest: string
          message: string
          name: string
          organisation: string
          page_path: string
          phone: string
          region: string
          role: string
          submission_id: string | null
          venture: string
        }
        ComputedFields: never
        Insert: {
          consent: boolean
          country: string
          created_at?: string
          email?: string
          id?: string
          interest?: string
          message?: string
          name: string
          organisation?: string
          page_path: string
          phone: string
          region?: string
          role: string
          submission_id?: string | null
          venture: string
        }
        Update: {
          consent?: boolean
          country?: string
          created_at?: string
          email?: string
          id?: string
          interest?: string
          message?: string
          name?: string
          organisation?: string
          page_path?: string
          phone?: string
          region?: string
          role?: string
          submission_id?: string | null
          venture?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      approved_product_reviews: {
        Args: { p_product_key: string }
        Returns: {
          comment: string
          created_at: string
          display_name: string
          id: string
          rating: number
        }[]
      }
      approved_seller_listings: {
        Args: { p_venture?: string }
        Returns: {
          description: string
          id: string
          name: string
          payment_code: string
          price: number
          venture: string
        }[]
      }
      claim_investor_alert_campaign: {
        Args: {
          p_opportunity_id: string
          p_owner_id: string
          p_preview_token: string
        }
        Returns: Json
      }
      claim_scheduled_social_post: {
        Args: { p_slug: string }
        Returns: {
          author_id: string
          content: string
          created_at: string
          external_id: string | null
          last_error: string | null
          publish_after: string
          publish_before: string
          slug: string
          started_at: string | null
          status: string
        }[]
        SetofOptions: {
          from: "*"
          to: "scheduled_social_posts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      consume_enquiry_limits: { Args: { p_keys: string[] }; Returns: boolean }
      consume_real_artisan_limit: { Args: { p_key: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      product_rating_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          average: number
          product_key: string
          review_count: number
        }[]
      }
    }
    Enums: {
      app_role: "owner"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["owner"],
    },
  },
} as const
