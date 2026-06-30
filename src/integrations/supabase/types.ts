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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      venue_extensions: {
        Row: {
          created_at: string
          granted_by: string | null
          id: string
          length_label: string | null
          new_expiry: string
          notes: string | null
          previous_expiry: string | null
          reason: string | null
          venue_id: string
        }
        Insert: {
          created_at?: string
          granted_by?: string | null
          id?: string
          length_label?: string | null
          new_expiry: string
          notes?: string | null
          previous_expiry?: string | null
          reason?: string | null
          venue_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          id?: string
          length_label?: string | null
          new_expiry?: string
          notes?: string | null
          previous_expiry?: string | null
          reason?: string | null
          venue_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          key: string
          updated_at: string
          user_id: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          user_id: string
          value?: Json
        }
        Update: {
          key?: string
          updated_at?: string
          user_id?: string
          value?: Json
        }
        Relationships: []
      }
      _glewstone_recovery_snapshot_20260422: {
        Row: {
          account_manager_id: string | null
          ad_platforms: string[] | null
          ads_specialist_id: string | null
          avg_wedding_cost: number | null
          best_fit_couples: string | null
          biggest_challenge: string | null
          brand_primary_colour: string | null
          brand_primary_font: string | null
          brand_secondary_colour: string | null
          brand_secondary_font: string | null
          call_booked_at: string | null
          contact_email: string | null
          contact_phone: string | null
          content_uploaded_at: string | null
          country: string | null
          county: string | null
          created_at: string | null
          creative_strategist_id: string | null
          crm_name: string | null
          directory_listings: string[] | null
          draft_token: string | null
          duration: Database["public"]["Enums"]["venue_duration"] | null
          email_brief_completed_at: string | null
          email_brief_generated_at: string | null
          email_brief_text: string | null
          enquiries_per_month: number | null
          expiry_date: string | null
          facebook_url: string | null
          first_name: string | null
          google_drive_folder_url: string | null
          google_maps_url: string | null
          has_crm: boolean | null
          has_logo_brand_kit: boolean | null
          has_meta_access: string | null
          has_no_social_media: boolean | null
          has_wedding_brochure: boolean | null
          has_whatsapp_business: boolean | null
          hero_images_folder_url: string | null
          id: string | null
          instagram_password: string | null
          instagram_url: string | null
          job_title: string | null
          journey_completed_at: string | null
          journey_stage: string | null
          last_name: string | null
          last_reminder_sent_at: string | null
          lowest_wedding_cost: number | null
          max_viewings_per_day: number | null
          meta_access_completed_at: string | null
          needs_ads: boolean | null
          needs_brand_kit: boolean | null
          needs_brochure: boolean | null
          needs_email_newsletter: boolean | null
          needs_landing_page: boolean | null
          needs_social_media_management: boolean | null
          needs_social_media_setup: boolean | null
          needs_venue_specialist: boolean | null
          needs_venueflow_build: boolean | null
          needs_website_build: boolean | null
          operations_constraints: Json | null
          other_marketing: string | null
          packages: Json | null
          postcode: string | null
          preferred_viewing_days: string | null
          programme: Database["public"]["Enums"]["venue_programme"] | null
          reminder_count: number | null
          reviewed_at: string | null
          reviewed_by: string | null
          running_paid_ads: boolean | null
          snapshot_taken_at: string | null
          solve_one_problem: string | null
          status: Database["public"]["Enums"]["submission_status"] | null
          street_address: string | null
          submitted_at: string | null
          target_weddings_per_year: number | null
          town_city: string | null
          updated_at: string | null
          venue_description: string | null
          venue_features: string[] | null
          venue_id: string | null
          venue_logo_url: string | null
          venue_name: string | null
          venue_specialist_id: string | null
          venue_story: string | null
          venue_style: string[] | null
          venue_tier: string | null
          venue_type: string[] | null
          venue_usps: string | null
          venueflow_expert_id: string | null
          viewing_advance_weeks: number | null
          viewing_availability: string | null
          viewing_buffer_minutes: number | null
          viewing_duration: number | null
          viewing_min_notice_hours: number | null
          website_url: string | null
          wedding_review_1: string | null
          wedding_review_2: string | null
          wedding_review_3: string | null
          wedding_reviews_count: string | null
          weddings_booked_next_year: number | null
          whatsapp_number: string | null
        }
        Insert: {
          account_manager_id?: string | null
          ad_platforms?: string[] | null
          ads_specialist_id?: string | null
          avg_wedding_cost?: number | null
          best_fit_couples?: string | null
          biggest_challenge?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          call_booked_at?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_uploaded_at?: string | null
          country?: string | null
          county?: string | null
          created_at?: string | null
          creative_strategist_id?: string | null
          crm_name?: string | null
          directory_listings?: string[] | null
          draft_token?: string | null
          duration?: Database["public"]["Enums"]["venue_duration"] | null
          email_brief_completed_at?: string | null
          email_brief_generated_at?: string | null
          email_brief_text?: string | null
          enquiries_per_month?: number | null
          expiry_date?: string | null
          facebook_url?: string | null
          first_name?: string | null
          google_drive_folder_url?: string | null
          google_maps_url?: string | null
          has_crm?: boolean | null
          has_logo_brand_kit?: boolean | null
          has_meta_access?: string | null
          has_no_social_media?: boolean | null
          has_wedding_brochure?: boolean | null
          has_whatsapp_business?: boolean | null
          hero_images_folder_url?: string | null
          id?: string | null
          instagram_password?: string | null
          instagram_url?: string | null
          job_title?: string | null
          journey_completed_at?: string | null
          journey_stage?: string | null
          last_name?: string | null
          last_reminder_sent_at?: string | null
          lowest_wedding_cost?: number | null
          max_viewings_per_day?: number | null
          meta_access_completed_at?: string | null
          needs_ads?: boolean | null
          needs_brand_kit?: boolean | null
          needs_brochure?: boolean | null
          needs_email_newsletter?: boolean | null
          needs_landing_page?: boolean | null
          needs_social_media_management?: boolean | null
          needs_social_media_setup?: boolean | null
          needs_venue_specialist?: boolean | null
          needs_venueflow_build?: boolean | null
          needs_website_build?: boolean | null
          operations_constraints?: Json | null
          other_marketing?: string | null
          packages?: Json | null
          postcode?: string | null
          preferred_viewing_days?: string | null
          programme?: Database["public"]["Enums"]["venue_programme"] | null
          reminder_count?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          running_paid_ads?: boolean | null
          snapshot_taken_at?: string | null
          solve_one_problem?: string | null
          status?: Database["public"]["Enums"]["submission_status"] | null
          street_address?: string | null
          submitted_at?: string | null
          target_weddings_per_year?: number | null
          town_city?: string | null
          updated_at?: string | null
          venue_description?: string | null
          venue_features?: string[] | null
          venue_id?: string | null
          venue_logo_url?: string | null
          venue_name?: string | null
          venue_specialist_id?: string | null
          venue_story?: string | null
          venue_style?: string[] | null
          venue_tier?: string | null
          venue_type?: string[] | null
          venue_usps?: string | null
          venueflow_expert_id?: string | null
          viewing_advance_weeks?: number | null
          viewing_availability?: string | null
          viewing_buffer_minutes?: number | null
          viewing_duration?: number | null
          viewing_min_notice_hours?: number | null
          website_url?: string | null
          wedding_review_1?: string | null
          wedding_review_2?: string | null
          wedding_review_3?: string | null
          wedding_reviews_count?: string | null
          weddings_booked_next_year?: number | null
          whatsapp_number?: string | null
        }
        Update: {
          account_manager_id?: string | null
          ad_platforms?: string[] | null
          ads_specialist_id?: string | null
          avg_wedding_cost?: number | null
          best_fit_couples?: string | null
          biggest_challenge?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          call_booked_at?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_uploaded_at?: string | null
          country?: string | null
          county?: string | null
          created_at?: string | null
          creative_strategist_id?: string | null
          crm_name?: string | null
          directory_listings?: string[] | null
          draft_token?: string | null
          duration?: Database["public"]["Enums"]["venue_duration"] | null
          email_brief_completed_at?: string | null
          email_brief_generated_at?: string | null
          email_brief_text?: string | null
          enquiries_per_month?: number | null
          expiry_date?: string | null
          facebook_url?: string | null
          first_name?: string | null
          google_drive_folder_url?: string | null
          google_maps_url?: string | null
          has_crm?: boolean | null
          has_logo_brand_kit?: boolean | null
          has_meta_access?: string | null
          has_no_social_media?: boolean | null
          has_wedding_brochure?: boolean | null
          has_whatsapp_business?: boolean | null
          hero_images_folder_url?: string | null
          id?: string | null
          instagram_password?: string | null
          instagram_url?: string | null
          job_title?: string | null
          journey_completed_at?: string | null
          journey_stage?: string | null
          last_name?: string | null
          last_reminder_sent_at?: string | null
          lowest_wedding_cost?: number | null
          max_viewings_per_day?: number | null
          meta_access_completed_at?: string | null
          needs_ads?: boolean | null
          needs_brand_kit?: boolean | null
          needs_brochure?: boolean | null
          needs_email_newsletter?: boolean | null
          needs_landing_page?: boolean | null
          needs_social_media_management?: boolean | null
          needs_social_media_setup?: boolean | null
          needs_venue_specialist?: boolean | null
          needs_venueflow_build?: boolean | null
          needs_website_build?: boolean | null
          operations_constraints?: Json | null
          other_marketing?: string | null
          packages?: Json | null
          postcode?: string | null
          preferred_viewing_days?: string | null
          programme?: Database["public"]["Enums"]["venue_programme"] | null
          reminder_count?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          running_paid_ads?: boolean | null
          snapshot_taken_at?: string | null
          solve_one_problem?: string | null
          status?: Database["public"]["Enums"]["submission_status"] | null
          street_address?: string | null
          submitted_at?: string | null
          target_weddings_per_year?: number | null
          town_city?: string | null
          updated_at?: string | null
          venue_description?: string | null
          venue_features?: string[] | null
          venue_id?: string | null
          venue_logo_url?: string | null
          venue_name?: string | null
          venue_specialist_id?: string | null
          venue_story?: string | null
          venue_style?: string[] | null
          venue_tier?: string | null
          venue_type?: string[] | null
          venue_usps?: string | null
          venueflow_expert_id?: string | null
          viewing_advance_weeks?: number | null
          viewing_availability?: string | null
          viewing_buffer_minutes?: number | null
          viewing_duration?: number | null
          viewing_min_notice_hours?: number | null
          website_url?: string | null
          wedding_review_1?: string | null
          wedding_review_2?: string | null
          wedding_review_3?: string | null
          wedding_reviews_count?: string | null
          weddings_booked_next_year?: number | null
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      activity_logs: {
        Row: {
          action: string
          created_at: string
          details: string | null
          id: string
          metadata: Json | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          details?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_campaigns: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          campaign_type: string
          created_at: string
          created_by: string | null
          cta_button_preference: string | null
          deliverable_id: string
          generated_at: string | null
          generated_by: string | null
          generation_input: Json
          id: string
          placements_requested: string[]
          revision: number
          run_window_end: string | null
          run_window_start: string | null
          status: string
          system_prompt_snapshot: string | null
          updated_at: string
          variant_count: number
          venue_id: string
          wedding_show_id: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          campaign_type?: string
          created_at?: string
          created_by?: string | null
          cta_button_preference?: string | null
          deliverable_id: string
          generated_at?: string | null
          generated_by?: string | null
          generation_input?: Json
          id?: string
          placements_requested?: string[]
          revision?: number
          run_window_end?: string | null
          run_window_start?: string | null
          status?: string
          system_prompt_snapshot?: string | null
          updated_at?: string
          variant_count?: number
          venue_id: string
          wedding_show_id?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          campaign_type?: string
          created_at?: string
          created_by?: string | null
          cta_button_preference?: string | null
          deliverable_id?: string
          generated_at?: string | null
          generated_by?: string | null
          generation_input?: Json
          id?: string
          placements_requested?: string[]
          revision?: number
          run_window_end?: string | null
          run_window_start?: string | null
          status?: string
          system_prompt_snapshot?: string | null
          updated_at?: string
          variant_count?: number
          venue_id?: string
          wedding_show_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_campaigns_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_campaigns_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_campaigns_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_campaigns_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_campaigns_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_campaigns_wedding_show_id_fkey"
            columns: ["wedding_show_id"]
            isOneToOne: false
            referencedRelation: "wedding_shows"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_variants: {
        Row: {
          ai_rationale: string | null
          campaign_id: string
          canva_design_id: string | null
          canva_design_url: string | null
          composed_at: string | null
          composed_image_urls: Json
          composition_error: string | null
          composition_status: Json
          created_at: string
          cta_button: string
          description: string | null
          headline: string
          headline_overlay: string | null
          hero_image_url: string | null
          id: string
          layout_template: string | null
          position: number
          primary_text: string
          rejection_notes: string | null
          status: string
          text_treatment: string | null
          updated_at: string
          variant_label: string | null
          venue_id: string
        }
        Insert: {
          ai_rationale?: string | null
          campaign_id: string
          canva_design_id?: string | null
          canva_design_url?: string | null
          composed_at?: string | null
          composed_image_urls?: Json
          composition_error?: string | null
          composition_status?: Json
          created_at?: string
          cta_button?: string
          description?: string | null
          headline?: string
          headline_overlay?: string | null
          hero_image_url?: string | null
          id?: string
          layout_template?: string | null
          position?: number
          primary_text?: string
          rejection_notes?: string | null
          status?: string
          text_treatment?: string | null
          updated_at?: string
          variant_label?: string | null
          venue_id: string
        }
        Update: {
          ai_rationale?: string | null
          campaign_id?: string
          canva_design_id?: string | null
          canva_design_url?: string | null
          composed_at?: string | null
          composed_image_urls?: Json
          composition_error?: string | null
          composition_status?: Json
          created_at?: string
          cta_button?: string
          description?: string | null
          headline?: string
          headline_overlay?: string | null
          hero_image_url?: string | null
          id?: string
          layout_template?: string | null
          position?: number
          primary_text?: string
          rejection_notes?: string | null
          status?: string
          text_treatment?: string | null
          updated_at?: string
          variant_label?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_variants_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "ad_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_variants_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      agenda_review_requests: {
        Row: {
          created_at: string
          id: string
          manager_id: string
          note: string | null
          requested_by: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        Insert: {
          created_at?: string
          id?: string
          manager_id: string
          note?: string | null
          requested_by: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          manager_id?: string
          note?: string | null
          requested_by?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "agenda_review_requests_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agenda_review_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agenda_review_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_invocations: {
        Row: {
          cost_cents: number
          error_message: string | null
          id: string
          input_tokens: number | null
          invoked_at: string
          latency_ms: number
          media_count: number | null
          media_seconds: number | null
          media_type: string
          model: string
          output_tokens: number | null
          provider: string
          slug: string
          success: boolean
          user_id: string | null
          venue_id: string | null
        }
        Insert: {
          cost_cents?: number
          error_message?: string | null
          id?: string
          input_tokens?: number | null
          invoked_at?: string
          latency_ms?: number
          media_count?: number | null
          media_seconds?: number | null
          media_type?: string
          model: string
          output_tokens?: number | null
          provider?: string
          slug: string
          success: boolean
          user_id?: string | null
          venue_id?: string | null
        }
        Update: {
          cost_cents?: number
          error_message?: string | null
          id?: string
          input_tokens?: number | null
          invoked_at?: string
          latency_ms?: number
          media_count?: number | null
          media_seconds?: number | null
          media_type?: string
          model?: string
          output_tokens?: number | null
          provider?: string
          slug?: string
          success?: boolean
          user_id?: string | null
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_invocations_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_prompt_versions: {
        Row: {
          change_note: string | null
          changed_at: string
          changed_by: string | null
          id: string
          max_tokens: number | null
          model: string
          prompt_id: string
          system_prompt: string | null
          temperature: number | null
          user_prompt_template: string
          version: number
        }
        Insert: {
          change_note?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: string
          max_tokens?: number | null
          model: string
          prompt_id: string
          system_prompt?: string | null
          temperature?: number | null
          user_prompt_template: string
          version: number
        }
        Update: {
          change_note?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: string
          max_tokens?: number | null
          model?: string
          prompt_id?: string
          system_prompt?: string | null
          temperature?: number | null
          user_prompt_template?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "ai_prompt_versions_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "ai_prompts"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_prompts: {
        Row: {
          category: string
          created_at: string
          description: string | null
          fallback_models: string[] | null
          file_path: string | null
          id: string
          is_active: boolean
          max_tokens: number | null
          model: string
          name: string
          output_format_notes: string | null
          provider: string
          slug: string
          system_prompt: string | null
          temperature: number | null
          trigger_description: string | null
          updated_at: string
          updated_by: string | null
          user_prompt_template: string
          variables: Json | null
          version: number
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          fallback_models?: string[] | null
          file_path?: string | null
          id?: string
          is_active?: boolean
          max_tokens?: number | null
          model: string
          name: string
          output_format_notes?: string | null
          provider: string
          slug: string
          system_prompt?: string | null
          temperature?: number | null
          trigger_description?: string | null
          updated_at?: string
          updated_by?: string | null
          user_prompt_template: string
          variables?: Json | null
          version?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          fallback_models?: string[] | null
          file_path?: string | null
          id?: string
          is_active?: boolean
          max_tokens?: number | null
          model?: string
          name?: string
          output_format_notes?: string | null
          provider?: string
          slug?: string
          system_prompt?: string | null
          temperature?: number | null
          trigger_description?: string | null
          updated_at?: string
          updated_by?: string | null
          user_prompt_template?: string
          variables?: Json | null
          version?: number
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      availability_overrides: {
        Row: {
          created_at: string
          date: string
          end_time: string | null
          host_user_id: string
          id: string
          reason: string | null
          start_time: string | null
          type: string
        }
        Insert: {
          created_at?: string
          date: string
          end_time?: string | null
          host_user_id: string
          id?: string
          reason?: string | null
          start_time?: string | null
          type: string
        }
        Update: {
          created_at?: string
          date?: string
          end_time?: string | null
          host_user_id?: string
          id?: string
          reason?: string | null
          start_time?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "availability_overrides_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      availability_rules: {
        Row: {
          created_at: string
          effective_from: string
          effective_until: string | null
          end_time: string
          host_user_id: string
          id: string
          meeting_type_id: string | null
          start_time: string
          timezone: string
          weekday: number
        }
        Insert: {
          created_at?: string
          effective_from?: string
          effective_until?: string | null
          end_time: string
          host_user_id: string
          id?: string
          meeting_type_id?: string | null
          start_time: string
          timezone: string
          weekday: number
        }
        Update: {
          created_at?: string
          effective_from?: string
          effective_until?: string | null
          end_time?: string
          host_user_id?: string
          id?: string
          meeting_type_id?: string | null
          start_time?: string
          timezone?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "availability_rules_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_rules_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_events: {
        Row: {
          actor_id: string | null
          actor_type: string
          booking_id: string
          event_type: string
          id: string
          metadata: Json
          occurred_at: string
        }
        Insert: {
          actor_id?: string | null
          actor_type: string
          booking_id: string
          event_type: string
          id?: string
          metadata?: Json
          occurred_at?: string
        }
        Update: {
          actor_id?: string | null
          actor_type?: string
          booking_id?: string
          event_type?: string
          id?: string
          metadata?: Json
          occurred_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_events_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_events_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_bookings_for_me"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_events_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_my_upcoming_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_surfaces: {
        Row: {
          auth_required: boolean
          brand: string
          created_at: string
          description_md: string | null
          enabled: boolean
          id: string
          meeting_type_id: string
          post_booking_hooks: Json
          routing_strategy: Json
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          auth_required?: boolean
          brand?: string
          created_at?: string
          description_md?: string | null
          enabled?: boolean
          id?: string
          meeting_type_id: string
          post_booking_hooks?: Json
          routing_strategy: Json
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          auth_required?: boolean
          brand?: string
          created_at?: string
          description_md?: string | null
          enabled?: boolean
          id?: string
          meeting_type_id?: string
          post_booking_hooks?: Json
          routing_strategy?: Json
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_surfaces_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          additional_attendee_user_ids: string[] | null
          cancellation_reason: string | null
          cancellation_token: string
          client_venue_id: string | null
          created_at: string
          external_attendee_emails: string[]
          external_attendee_names: string[]
          gcal_calendar_id: string | null
          gcal_event_id: string | null
          gcal_meet_link: string | null
          host_user_id: string
          ics_uid: string
          id: string
          intake_answers: Json
          meeting_type_id: string
          no_show_marked_at: string | null
          parent_booking_id: string | null
          reminder_sent_at: string | null
          reschedule_token: string
          scheduled_end: string
          scheduled_start: string
          status: string
          surface_id: string
          updated_at: string
          visitor_email: string
          visitor_name: string
          visitor_phone: string | null
          visitor_timezone: string
          visitor_user_id: string | null
          visitor_venue_id: string | null
        }
        Insert: {
          additional_attendee_user_ids?: string[] | null
          cancellation_reason?: string | null
          cancellation_token: string
          client_venue_id?: string | null
          created_at?: string
          external_attendee_emails?: string[]
          external_attendee_names?: string[]
          gcal_calendar_id?: string | null
          gcal_event_id?: string | null
          gcal_meet_link?: string | null
          host_user_id: string
          ics_uid: string
          id?: string
          intake_answers?: Json
          meeting_type_id: string
          no_show_marked_at?: string | null
          parent_booking_id?: string | null
          reminder_sent_at?: string | null
          reschedule_token: string
          scheduled_end: string
          scheduled_start: string
          status?: string
          surface_id: string
          updated_at?: string
          visitor_email: string
          visitor_name: string
          visitor_phone?: string | null
          visitor_timezone?: string
          visitor_user_id?: string | null
          visitor_venue_id?: string | null
        }
        Update: {
          additional_attendee_user_ids?: string[] | null
          cancellation_reason?: string | null
          cancellation_token?: string
          client_venue_id?: string | null
          created_at?: string
          external_attendee_emails?: string[]
          external_attendee_names?: string[]
          gcal_calendar_id?: string | null
          gcal_event_id?: string | null
          gcal_meet_link?: string | null
          host_user_id?: string
          ics_uid?: string
          id?: string
          intake_answers?: Json
          meeting_type_id?: string
          no_show_marked_at?: string | null
          parent_booking_id?: string | null
          reminder_sent_at?: string | null
          reschedule_token?: string
          scheduled_end?: string
          scheduled_start?: string
          status?: string
          surface_id?: string
          updated_at?: string
          visitor_email?: string
          visitor_name?: string
          visitor_phone?: string | null
          visitor_timezone?: string
          visitor_user_id?: string | null
          visitor_venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_client_venue_id_fkey"
            columns: ["client_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_bookings_for_me"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_my_upcoming_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_surface_id_fkey"
            columns: ["surface_id"]
            isOneToOne: false
            referencedRelation: "booking_surfaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_visitor_user_id_fkey"
            columns: ["visitor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_visitor_venue_id_fkey"
            columns: ["visitor_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_cs_picks: {
        Row: {
          active: boolean | null
          id: string
          item_id: string
          item_type: string
          picked_at: string | null
          picked_by: string
        }
        Insert: {
          active?: boolean | null
          id?: string
          item_id: string
          item_type: string
          picked_at?: string | null
          picked_by: string
        }
        Update: {
          active?: boolean | null
          id?: string
          item_id?: string
          item_type?: string
          picked_at?: string | null
          picked_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_cs_picks_picked_by_fkey"
            columns: ["picked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_playbooks: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          departments: string[] | null
          description: string | null
          expires_at: string | null
          how_to_approach: string | null
          id: string
          owner_id: string
          reminder_at: string | null
          season: string | null
          status: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          venue_id: string | null
          view_count: number | null
          when_to_use: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          departments?: string[] | null
          description?: string | null
          expires_at?: string | null
          how_to_approach?: string | null
          id?: string
          owner_id: string
          reminder_at?: string | null
          season?: string | null
          status?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          venue_id?: string | null
          view_count?: number | null
          when_to_use?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          departments?: string[] | null
          description?: string | null
          expires_at?: string | null
          how_to_approach?: string | null
          id?: string
          owner_id?: string
          reminder_at?: string | null
          season?: string | null
          status?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          venue_id?: string | null
          view_count?: number | null
          when_to_use?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brain_playbooks_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_playbooks_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_playbooks_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_reactions: {
        Row: {
          created_at: string | null
          emoji: string
          id: string
          item_id: string
          item_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          emoji: string
          id?: string
          item_id: string
          item_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          emoji?: string
          id?: string
          item_id?: string
          item_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_reactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_resource_playbooks: {
        Row: {
          playbook_id: string
          resource_id: string
        }
        Insert: {
          playbook_id: string
          resource_id: string
        }
        Update: {
          playbook_id?: string
          resource_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_resource_playbooks_playbook_id_fkey"
            columns: ["playbook_id"]
            isOneToOne: false
            referencedRelation: "brain_playbooks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_resource_playbooks_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "brain_resources"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_resources: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          content: string | null
          created_at: string | null
          departments: string[] | null
          description: string | null
          expires_at: string | null
          file_name: string | null
          file_size: number | null
          file_url: string | null
          id: string
          is_internal: boolean | null
          is_monthly_strategy: boolean
          notes: string | null
          reminder_at: string | null
          resource_type: string
          season: string | null
          status: string | null
          strategy_month: string | null
          submitter_id: string
          tags: string[] | null
          title: string
          updated_at: string | null
          url: string | null
          venue_id: string | null
          view_count: number | null
          why_useful: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string | null
          created_at?: string | null
          departments?: string[] | null
          description?: string | null
          expires_at?: string | null
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          id?: string
          is_internal?: boolean | null
          is_monthly_strategy?: boolean
          notes?: string | null
          reminder_at?: string | null
          resource_type: string
          season?: string | null
          status?: string | null
          strategy_month?: string | null
          submitter_id: string
          tags?: string[] | null
          title: string
          updated_at?: string | null
          url?: string | null
          venue_id?: string | null
          view_count?: number | null
          why_useful?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          content?: string | null
          created_at?: string | null
          departments?: string[] | null
          description?: string | null
          expires_at?: string | null
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          id?: string
          is_internal?: boolean | null
          is_monthly_strategy?: boolean
          notes?: string | null
          reminder_at?: string | null
          resource_type?: string
          season?: string | null
          status?: string | null
          strategy_month?: string | null
          submitter_id?: string
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          url?: string | null
          venue_id?: string | null
          view_count?: number | null
          why_useful?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brain_resources_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_resources_submitter_id_fkey"
            columns: ["submitter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_resources_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_save_folders: {
        Row: {
          created_at: string | null
          id: string
          name: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_save_folders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_saves: {
        Row: {
          created_at: string | null
          folder_id: string | null
          id: string
          item_id: string
          item_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          folder_id?: string | null
          id?: string
          item_id: string
          item_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          folder_id?: string | null
          id?: string
          item_id?: string
          item_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_saves_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "brain_save_folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_saves_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_scores: {
        Row: {
          created_at: string | null
          id: string
          item_id: string
          item_type: string
          score: number
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          item_id: string
          item_type: string
          score: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          item_id?: string
          item_type?: string
          score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_scores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_seasonal: {
        Row: {
          active: boolean | null
          added_by: string
          created_at: string | null
          id: string
          item_id: string
          item_type: string
          season: string
        }
        Insert: {
          active?: boolean | null
          added_by: string
          created_at?: string | null
          id?: string
          item_id: string
          item_type: string
          season: string
        }
        Update: {
          active?: boolean | null
          added_by?: string
          created_at?: string | null
          id?: string
          item_id?: string
          item_type?: string
          season?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_seasonal_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_sop_playbooks: {
        Row: {
          playbook_id: string
          sop_id: string
        }
        Insert: {
          playbook_id: string
          sop_id: string
        }
        Update: {
          playbook_id?: string
          sop_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_sop_playbooks_playbook_id_fkey"
            columns: ["playbook_id"]
            isOneToOne: false
            referencedRelation: "brain_playbooks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_sop_playbooks_sop_id_fkey"
            columns: ["sop_id"]
            isOneToOne: false
            referencedRelation: "brain_sops"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_sop_versions: {
        Row: {
          change_summary: string | null
          created_at: string | null
          edited_by: string
          id: string
          snapshot: Json
          sop_id: string
          version: number
        }
        Insert: {
          change_summary?: string | null
          created_at?: string | null
          edited_by: string
          id?: string
          snapshot: Json
          sop_id: string
          version: number
        }
        Update: {
          change_summary?: string | null
          created_at?: string | null
          edited_by?: string
          id?: string
          snapshot?: Json
          sop_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "brain_sop_versions_edited_by_fkey"
            columns: ["edited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_sop_versions_sop_id_fkey"
            columns: ["sop_id"]
            isOneToOne: false
            referencedRelation: "brain_sops"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_sops: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          common_mistakes: string | null
          created_at: string | null
          created_by: string
          current_version: number | null
          department: string | null
          id: string
          last_reviewed_at: string | null
          last_reviewed_by: string | null
          loom_url: string | null
          next_review_date: string | null
          platform_tool: string | null
          status: string | null
          steps: Json | null
          tags: string[] | null
          title: string
          updated_at: string | null
          view_count: number | null
          visible_to_roles: string[] | null
          when_to_use: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          common_mistakes?: string | null
          created_at?: string | null
          created_by: string
          current_version?: number | null
          department?: string | null
          id?: string
          last_reviewed_at?: string | null
          last_reviewed_by?: string | null
          loom_url?: string | null
          next_review_date?: string | null
          platform_tool?: string | null
          status?: string | null
          steps?: Json | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          view_count?: number | null
          visible_to_roles?: string[] | null
          when_to_use?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          common_mistakes?: string | null
          created_at?: string | null
          created_by?: string
          current_version?: number | null
          department?: string | null
          id?: string
          last_reviewed_at?: string | null
          last_reviewed_by?: string | null
          loom_url?: string | null
          next_review_date?: string | null
          platform_tool?: string | null
          status?: string | null
          steps?: Json | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          view_count?: number | null
          visible_to_roles?: string[] | null
          when_to_use?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brain_sops_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_sops_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_sops_last_reviewed_by_fkey"
            columns: ["last_reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_views: {
        Row: {
          created_at: string | null
          id: string
          item_id: string
          item_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          item_id: string
          item_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          item_id?: string
          item_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_kit_briefs: {
        Row: {
          additional_comments: string | null
          brief_url: string | null
          contact_email: string | null
          contact_name: string | null
          created_at: string | null
          deliverable_id: string | null
          existing_colours: Json | null
          existing_fonts: Json | null
          existing_logo_files: Json | null
          existing_logo_url: string | null
          has_existing_colours: boolean | null
          has_existing_fonts: boolean | null
          has_existing_logo: boolean | null
          id: string
          inspiration_notes: string | null
          inspiration_urls: Json | null
          last_saved_at: string | null
          liked_colours: Json | null
          liked_fonts: string | null
          logo_avoid: string | null
          logo_must_include: string | null
          logo_style_preferences: Json | null
          reference_files: Json | null
          status: string
          submission_token: string
          submitted_at: string | null
          themes: Json | null
          updated_at: string | null
          venue_id: string
          venue_name: string | null
          vibes: string | null
          wants_new_logo: boolean | null
        }
        Insert: {
          additional_comments?: string | null
          brief_url?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string | null
          deliverable_id?: string | null
          existing_colours?: Json | null
          existing_fonts?: Json | null
          existing_logo_files?: Json | null
          existing_logo_url?: string | null
          has_existing_colours?: boolean | null
          has_existing_fonts?: boolean | null
          has_existing_logo?: boolean | null
          id?: string
          inspiration_notes?: string | null
          inspiration_urls?: Json | null
          last_saved_at?: string | null
          liked_colours?: Json | null
          liked_fonts?: string | null
          logo_avoid?: string | null
          logo_must_include?: string | null
          logo_style_preferences?: Json | null
          reference_files?: Json | null
          status?: string
          submission_token?: string
          submitted_at?: string | null
          themes?: Json | null
          updated_at?: string | null
          venue_id: string
          venue_name?: string | null
          vibes?: string | null
          wants_new_logo?: boolean | null
        }
        Update: {
          additional_comments?: string | null
          brief_url?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string | null
          deliverable_id?: string | null
          existing_colours?: Json | null
          existing_fonts?: Json | null
          existing_logo_files?: Json | null
          existing_logo_url?: string | null
          has_existing_colours?: boolean | null
          has_existing_fonts?: boolean | null
          has_existing_logo?: boolean | null
          id?: string
          inspiration_notes?: string | null
          inspiration_urls?: Json | null
          last_saved_at?: string | null
          liked_colours?: Json | null
          liked_fonts?: string | null
          logo_avoid?: string | null
          logo_must_include?: string | null
          logo_style_preferences?: Json | null
          reference_files?: Json | null
          status?: string
          submission_token?: string
          submitted_at?: string | null
          themes?: Json | null
          updated_at?: string | null
          venue_id?: string
          venue_name?: string | null
          vibes?: string | null
          wants_new_logo?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_kit_briefs_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brand_kit_briefs_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      brochure_briefs: {
        Row: {
          brand_notes: string | null
          brand_primary_colour: string | null
          brand_primary_font: string | null
          brand_secondary_colour: string | null
          brand_secondary_font: string | null
          brief_url: string | null
          capacity: string | null
          ceremony_spaces: string | null
          contact_email: string | null
          contact_name: string | null
          content_blocks: Json | null
          created_at: string | null
          custom_ratio: string | null
          custom_sections: Json | null
          deliverable_id: string | null
          faqs: Json | null
          format_selection: string | null
          id: string
          last_saved_at: string | null
          layout_preferences: Json | null
          location: string | null
          package_types: Json | null
          pricing_files: Json | null
          pricing_structures: Json | null
          reception_spaces: string | null
          selling_points: Json | null
          status: string
          storytelling_preferences: string | null
          submission_token: string
          submitted_at: string | null
          topics: Json | null
          updated_at: string | null
          venue_highlights: Json | null
          venue_id: string
          venue_name: string | null
        }
        Insert: {
          brand_notes?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          brief_url?: string | null
          capacity?: string | null
          ceremony_spaces?: string | null
          contact_email?: string | null
          contact_name?: string | null
          content_blocks?: Json | null
          created_at?: string | null
          custom_ratio?: string | null
          custom_sections?: Json | null
          deliverable_id?: string | null
          faqs?: Json | null
          format_selection?: string | null
          id?: string
          last_saved_at?: string | null
          layout_preferences?: Json | null
          location?: string | null
          package_types?: Json | null
          pricing_files?: Json | null
          pricing_structures?: Json | null
          reception_spaces?: string | null
          selling_points?: Json | null
          status?: string
          storytelling_preferences?: string | null
          submission_token?: string
          submitted_at?: string | null
          topics?: Json | null
          updated_at?: string | null
          venue_highlights?: Json | null
          venue_id: string
          venue_name?: string | null
        }
        Update: {
          brand_notes?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          brief_url?: string | null
          capacity?: string | null
          ceremony_spaces?: string | null
          contact_email?: string | null
          contact_name?: string | null
          content_blocks?: Json | null
          created_at?: string | null
          custom_ratio?: string | null
          custom_sections?: Json | null
          deliverable_id?: string | null
          faqs?: Json | null
          format_selection?: string | null
          id?: string
          last_saved_at?: string | null
          layout_preferences?: Json | null
          location?: string | null
          package_types?: Json | null
          pricing_files?: Json | null
          pricing_structures?: Json | null
          reception_spaces?: string | null
          selling_points?: Json | null
          status?: string
          storytelling_preferences?: string | null
          submission_token?: string
          submitted_at?: string | null
          topics?: Json | null
          updated_at?: string | null
          venue_highlights?: Json | null
          venue_id?: string
          venue_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brochure_briefs_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brochure_briefs_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      brochure_leads: {
        Row: {
          brochure_id: string
          email: string | null
          id: string
          name: string | null
          phone: string | null
          submitted_at: string
        }
        Insert: {
          brochure_id: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          submitted_at?: string
        }
        Update: {
          brochure_id?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "brochure_leads_brochure_id_fkey"
            columns: ["brochure_id"]
            isOneToOne: false
            referencedRelation: "venue_brochures"
            referencedColumns: ["id"]
          },
        ]
      }
      bug_report_votes: {
        Row: {
          bug_id: string
          created_at: string
          user_id: string
        }
        Insert: {
          bug_id: string
          created_at?: string
          user_id: string
        }
        Update: {
          bug_id?: string
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bug_report_votes_bug_id_fkey"
            columns: ["bug_id"]
            isOneToOne: false
            referencedRelation: "bug_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bug_report_votes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bug_reports: {
        Row: {
          actual_behavior: string | null
          assigned_to: string | null
          browser_info: Json | null
          category: string | null
          console_errors: string | null
          context: Json | null
          created_at: string
          current_workaround: string | null
          description: string | null
          expected_behavior: string | null
          founder_comments: Json | null
          frequency: string | null
          hub_seq: number | null
          id: string
          impact_score: number
          page_url: string | null
          priority: string
          problem_statement: string | null
          proposed_solution: string | null
          references_urls: string[]
          reported_by: string
          reporter_role: string | null
          resolved_at: string | null
          screenshot_urls: string[]
          status: string
          steps_to_reproduce: string | null
          success_criteria: string | null
          tags: string[] | null
          timeline: Json | null
          title: string
          type: string
          updated_at: string
          use_frequency: string | null
          venue_id: string | null
          vote_count: number
          when_started: string | null
          who_benefits: string[]
        }
        Insert: {
          actual_behavior?: string | null
          assigned_to?: string | null
          browser_info?: Json | null
          category?: string | null
          console_errors?: string | null
          context?: Json | null
          created_at?: string
          current_workaround?: string | null
          description?: string | null
          expected_behavior?: string | null
          founder_comments?: Json | null
          frequency?: string | null
          hub_seq?: number | null
          id?: string
          impact_score?: number
          page_url?: string | null
          priority?: string
          problem_statement?: string | null
          proposed_solution?: string | null
          references_urls?: string[]
          reported_by: string
          reporter_role?: string | null
          resolved_at?: string | null
          screenshot_urls?: string[]
          status?: string
          steps_to_reproduce?: string | null
          success_criteria?: string | null
          tags?: string[] | null
          timeline?: Json | null
          title: string
          type?: string
          updated_at?: string
          use_frequency?: string | null
          venue_id?: string | null
          vote_count?: number
          when_started?: string | null
          who_benefits?: string[]
        }
        Update: {
          actual_behavior?: string | null
          assigned_to?: string | null
          browser_info?: Json | null
          category?: string | null
          console_errors?: string | null
          context?: Json | null
          created_at?: string
          current_workaround?: string | null
          description?: string | null
          expected_behavior?: string | null
          founder_comments?: Json | null
          frequency?: string | null
          hub_seq?: number | null
          id?: string
          impact_score?: number
          page_url?: string | null
          priority?: string
          problem_statement?: string | null
          proposed_solution?: string | null
          references_urls?: string[]
          reported_by?: string
          reporter_role?: string | null
          resolved_at?: string | null
          screenshot_urls?: string[]
          status?: string
          steps_to_reproduce?: string | null
          success_criteria?: string | null
          tags?: string[] | null
          timeline?: Json | null
          title?: string
          type?: string
          updated_at?: string
          use_frequency?: string | null
          venue_id?: string | null
          vote_count?: number
          when_started?: string | null
          who_benefits?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "bug_reports_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bug_reports_reported_by_fkey"
            columns: ["reported_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bug_reports_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_email_attachments: {
        Row: {
          bulk_email_id: string
          created_at: string
          file_name: string
          file_path: string
          file_size: number
          id: string
          mime_type: string
          uploaded_by: string | null
        }
        Insert: {
          bulk_email_id: string
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number
          id?: string
          mime_type?: string
          uploaded_by?: string | null
        }
        Update: {
          bulk_email_id?: string
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          mime_type?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bulk_email_attachments_bulk_email_id_fkey"
            columns: ["bulk_email_id"]
            isOneToOne: false
            referencedRelation: "bulk_emails"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_email_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_email_recipients: {
        Row: {
          bulk_email_id: string
          created_at: string
          error: string | null
          gmail_message_id: string | null
          gmail_thread_id: string | null
          id: string
          last_outbound_rfc_message_id: string | null
          profile_id: string | null
          recipient_email: string | null
          recipient_first_name: string | null
          recipient_last_name: string | null
          recipient_name: string | null
          sent_at: string | null
          skip_reason: string | null
          status: string
          updated_at: string
          venue_id: string | null
        }
        Insert: {
          bulk_email_id: string
          created_at?: string
          error?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          id?: string
          last_outbound_rfc_message_id?: string | null
          profile_id?: string | null
          recipient_email?: string | null
          recipient_first_name?: string | null
          recipient_last_name?: string | null
          recipient_name?: string | null
          sent_at?: string | null
          skip_reason?: string | null
          status?: string
          updated_at?: string
          venue_id?: string | null
        }
        Update: {
          bulk_email_id?: string
          created_at?: string
          error?: string | null
          gmail_message_id?: string | null
          gmail_thread_id?: string | null
          id?: string
          last_outbound_rfc_message_id?: string | null
          profile_id?: string | null
          recipient_email?: string | null
          recipient_first_name?: string | null
          recipient_last_name?: string | null
          recipient_name?: string | null
          sent_at?: string | null
          skip_reason?: string | null
          status?: string
          updated_at?: string
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bulk_email_recipients_bulk_email_id_fkey"
            columns: ["bulk_email_id"]
            isOneToOne: false
            referencedRelation: "bulk_emails"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_email_recipients_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_email_recipients_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_email_replies: {
        Row: {
          body_html: string | null
          body_text: string | null
          bulk_email_id: string
          created_at: string
          direction: string
          from_email: string | null
          from_name: string | null
          gmail_message_id: string
          gmail_thread_id: string | null
          id: string
          metadata: Json
          received_at: string | null
          recipient_id: string | null
          sent_at: string | null
          snippet: string | null
          subject: string | null
        }
        Insert: {
          body_html?: string | null
          body_text?: string | null
          bulk_email_id: string
          created_at?: string
          direction?: string
          from_email?: string | null
          from_name?: string | null
          gmail_message_id: string
          gmail_thread_id?: string | null
          id?: string
          metadata?: Json
          received_at?: string | null
          recipient_id?: string | null
          sent_at?: string | null
          snippet?: string | null
          subject?: string | null
        }
        Update: {
          body_html?: string | null
          body_text?: string | null
          bulk_email_id?: string
          created_at?: string
          direction?: string
          from_email?: string | null
          from_name?: string | null
          gmail_message_id?: string
          gmail_thread_id?: string | null
          id?: string
          metadata?: Json
          received_at?: string | null
          recipient_id?: string | null
          sent_at?: string | null
          snippet?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bulk_email_replies_bulk_email_id_fkey"
            columns: ["bulk_email_id"]
            isOneToOne: false
            referencedRelation: "bulk_emails"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_email_replies_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "bulk_email_recipients"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_email_reply_attachments: {
        Row: {
          bulk_email_id: string
          content_id: string | null
          created_at: string
          direction: string
          file_name: string
          file_path: string
          file_size: number
          id: string
          is_inline: boolean
          mime_type: string
          recipient_id: string | null
          reply_id: string
          uploaded_by: string | null
        }
        Insert: {
          bulk_email_id: string
          content_id?: string | null
          created_at?: string
          direction: string
          file_name: string
          file_path: string
          file_size?: number
          id?: string
          is_inline?: boolean
          mime_type?: string
          recipient_id?: string | null
          reply_id: string
          uploaded_by?: string | null
        }
        Update: {
          bulk_email_id?: string
          content_id?: string | null
          created_at?: string
          direction?: string
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          is_inline?: boolean
          mime_type?: string
          recipient_id?: string | null
          reply_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bulk_email_reply_attachments_bulk_email_id_fkey"
            columns: ["bulk_email_id"]
            isOneToOne: false
            referencedRelation: "bulk_emails"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_email_reply_attachments_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "bulk_email_recipients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_email_reply_attachments_reply_id_fkey"
            columns: ["reply_id"]
            isOneToOne: false
            referencedRelation: "bulk_email_replies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulk_email_reply_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_emails: {
        Row: {
          audience_all_internal_users: boolean | null
          audience_all_venues: boolean | null
          audience_profile_ids: string[] | null
          audience_recipient_type: string
          audience_role_filter: string[] | null
          audience_status_filter: string[] | null
          audience_venue_ids: string[] | null
          body_text: string | null
          created_at: string
          created_by: string | null
          failed_count: number
          has_attachments: boolean
          id: string
          is_draft: boolean
          last_saved_at: string | null
          last_saved_by: string | null
          scheduled_send_at: string | null
          send_error: string | null
          send_via_service: string
          sent_at: string | null
          sent_count: number
          skipped_count: number
          status: string
          subject: string | null
          total_recipients: number
          updated_at: string
        }
        Insert: {
          audience_all_internal_users?: boolean | null
          audience_all_venues?: boolean | null
          audience_profile_ids?: string[] | null
          audience_recipient_type?: string
          audience_role_filter?: string[] | null
          audience_status_filter?: string[] | null
          audience_venue_ids?: string[] | null
          body_text?: string | null
          created_at?: string
          created_by?: string | null
          failed_count?: number
          has_attachments?: boolean
          id?: string
          is_draft?: boolean
          last_saved_at?: string | null
          last_saved_by?: string | null
          scheduled_send_at?: string | null
          send_error?: string | null
          send_via_service?: string
          sent_at?: string | null
          sent_count?: number
          skipped_count?: number
          status?: string
          subject?: string | null
          total_recipients?: number
          updated_at?: string
        }
        Update: {
          audience_all_internal_users?: boolean | null
          audience_all_venues?: boolean | null
          audience_profile_ids?: string[] | null
          audience_recipient_type?: string
          audience_role_filter?: string[] | null
          audience_status_filter?: string[] | null
          audience_venue_ids?: string[] | null
          body_text?: string | null
          created_at?: string
          created_by?: string | null
          failed_count?: number
          has_attachments?: boolean
          id?: string
          is_draft?: boolean
          last_saved_at?: string | null
          last_saved_by?: string | null
          scheduled_send_at?: string | null
          send_error?: string | null
          send_via_service?: string
          sent_at?: string | null
          sent_count?: number
          skipped_count?: number
          status?: string
          subject?: string | null
          total_recipients?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bulk_emails_last_saved_by_fkey"
            columns: ["last_saved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      call_bookings: {
        Row: {
          booked_at: string
          booked_with: string
          cycle_id: string
          id: string
          user_id: string
        }
        Insert: {
          booked_at?: string
          booked_with: string
          cycle_id: string
          id?: string
          user_id: string
        }
        Update: {
          booked_at?: string
          booked_with?: string
          cycle_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      call_notes: {
        Row: {
          agreed_actions: string | null
          ai_generated_summary: string | null
          created_at: string
          discussion_summary: string | null
          edited_summary: string | null
          id: string
          raw_transcript_text: string | null
          review_cycle_id: string
          support_provided: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          agreed_actions?: string | null
          ai_generated_summary?: string | null
          created_at?: string
          discussion_summary?: string | null
          edited_summary?: string | null
          id?: string
          raw_transcript_text?: string | null
          review_cycle_id: string
          support_provided?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agreed_actions?: string | null
          ai_generated_summary?: string | null
          created_at?: string
          discussion_summary?: string | null
          edited_summary?: string | null
          id?: string
          raw_transcript_text?: string | null
          review_cycle_id?: string
          support_provided?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_notes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      capacity_scenarios: {
        Row: {
          baseline_taken_at: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          state: Json
          updated_at: string
        }
        Insert: {
          baseline_taken_at: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          state: Json
          updated_at?: string
        }
        Update: {
          baseline_taken_at?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          state?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "capacity_scenarios_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_webhooks: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          label: string
          notes: string | null
          provider: string
          slug: string
          updated_at: string
          webhook_url: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          notes?: string | null
          provider?: string
          slug: string
          updated_at?: string
          webhook_url: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          notes?: string | null
          provider?: string
          slug?: string
          updated_at?: string
          webhook_url?: string
        }
        Relationships: []
      }
      client_portal_access: {
        Row: {
          display_name: string | null
          email: string
          first_login_at: string | null
          id: string
          invited_at: string
          invited_by: string | null
          last_seen_at: string | null
          revoked_at: string | null
          role: string
          user_id: string | null
          venue_id: string
        }
        Insert: {
          display_name?: string | null
          email: string
          first_login_at?: string | null
          id?: string
          invited_at?: string
          invited_by?: string | null
          last_seen_at?: string | null
          revoked_at?: string | null
          role?: string
          user_id?: string | null
          venue_id: string
        }
        Update: {
          display_name?: string | null
          email?: string
          first_login_at?: string | null
          id?: string
          invited_at?: string
          invited_by?: string | null
          last_seen_at?: string | null
          revoked_at?: string | null
          role?: string
          user_id?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_portal_access_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_portal_access_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      comment_acknowledgments: {
        Row: {
          acknowledged_at: string
          comment_id: string
          user_id: string
        }
        Insert: {
          acknowledged_at?: string
          comment_id: string
          user_id: string
        }
        Update: {
          acknowledged_at?: string
          comment_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_acknowledgments_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comment_acknowledgments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      comment_flags: {
        Row: {
          category: string | null
          comment_id: string
          created_at: string
          note: string | null
          remind_at: string | null
          user_id: string
        }
        Insert: {
          category?: string | null
          comment_id: string
          created_at?: string
          note?: string | null
          remind_at?: string | null
          user_id: string
        }
        Update: {
          category?: string | null
          comment_id?: string
          created_at?: string
          note?: string | null
          remind_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_flags_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comment_flags_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      comment_reactions: {
        Row: {
          comment_id: string
          created_at: string
          emoji: string
          user_id: string
        }
        Insert: {
          comment_id: string
          created_at?: string
          emoji: string
          user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          emoji?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_reactions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comment_reactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          edited_at: string | null
          entity_id: string
          entity_type: Database["public"]["Enums"]["comment_entity_type"]
          gif_url: string | null
          id: string
          mentioned_roles: string[]
          mentioned_user_ids: string[]
          parent_id: string | null
          resolved_at: string | null
          resolved_by: string | null
        }
        Insert: {
          author_id: string
          body: string
          created_at?: string
          edited_at?: string | null
          entity_id: string
          entity_type: Database["public"]["Enums"]["comment_entity_type"]
          gif_url?: string | null
          id?: string
          mentioned_roles?: string[]
          mentioned_user_ids?: string[]
          parent_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          edited_at?: string | null
          entity_id?: string
          entity_type?: Database["public"]["Enums"]["comment_entity_type"]
          gif_url?: string | null
          id?: string
          mentioned_roles?: string[]
          mentioned_user_ids?: string[]
          parent_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "comments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      company_holiday_mode: {
        Row: {
          created_at: string
          enabled: boolean
          ends_at: string | null
          message: string | null
          singleton: string
          starts_at: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          enabled?: boolean
          ends_at?: string | null
          message?: string | null
          singleton?: string
          starts_at?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          enabled?: boolean
          ends_at?: string | null
          message?: string | null
          singleton?: string
          starts_at?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_holiday_mode_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      confidential_feedback: {
        Row: {
          created_at: string
          cycle_id: string
          id: string
          is_read: boolean
          message: string
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          cycle_id: string
          id?: string
          is_read?: boolean
          message: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          cycle_id?: string
          id?: string
          is_read?: boolean
          message?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "confidential_feedback_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      content_plan_drafts: {
        Row: {
          deliverable_id: string
          state: Json
          updated_at: string
          updated_by: string | null
          venue_id: string
        }
        Insert: {
          deliverable_id: string
          state: Json
          updated_at?: string
          updated_by?: string | null
          venue_id: string
        }
        Update: {
          deliverable_id?: string
          state?: Json
          updated_at?: string
          updated_by?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_drafts_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: true
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_drafts_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_drafts_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      content_plan_media_assets: {
        Row: {
          aspect_ratio: number | null
          auto_detected: Json
          content_plan_id: string
          created_at: string
          crop_rect: Json | null
          description: string | null
          duration_seconds: number | null
          group_id: string | null
          group_position: number | null
          id: string
          intent: string
          media_type: string
          mentions: Json
          note: string | null
          original_url: string | null
          position: number
          thumbnail_url: string | null
          updated_at: string
          url: string
          venue_id: string
        }
        Insert: {
          aspect_ratio?: number | null
          auto_detected?: Json
          content_plan_id: string
          created_at?: string
          crop_rect?: Json | null
          description?: string | null
          duration_seconds?: number | null
          group_id?: string | null
          group_position?: number | null
          id?: string
          intent?: string
          media_type: string
          mentions?: Json
          note?: string | null
          original_url?: string | null
          position?: number
          thumbnail_url?: string | null
          updated_at?: string
          url: string
          venue_id: string
        }
        Update: {
          aspect_ratio?: number | null
          auto_detected?: Json
          content_plan_id?: string
          created_at?: string
          crop_rect?: Json | null
          description?: string | null
          duration_seconds?: number | null
          group_id?: string | null
          group_position?: number | null
          id?: string
          intent?: string
          media_type?: string
          mentions?: Json
          note?: string | null
          original_url?: string | null
          position?: number
          thumbnail_url?: string | null
          updated_at?: string
          url?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_media_assets_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plan_metrics"
            referencedColumns: ["plan_id"]
          },
          {
            foreignKeyName: "content_plan_media_assets_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_media_assets_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "internal_rejection_label_events"
            referencedColumns: ["content_plan_id"]
          },
          {
            foreignKeyName: "content_plan_media_assets_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "content_plan_media_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      content_plan_media_groups: {
        Row: {
          content_plan_id: string
          created_at: string
          id: string
          kind: string
          label: string | null
          position: number
          updated_at: string
          venue_id: string
        }
        Insert: {
          content_plan_id: string
          created_at?: string
          id?: string
          kind: string
          label?: string | null
          position?: number
          updated_at?: string
          venue_id: string
        }
        Update: {
          content_plan_id?: string
          created_at?: string
          id?: string
          kind?: string
          label?: string | null
          position?: number
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_media_groups_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plan_metrics"
            referencedColumns: ["plan_id"]
          },
          {
            foreignKeyName: "content_plan_media_groups_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_media_groups_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "internal_rejection_label_events"
            referencedColumns: ["content_plan_id"]
          },
        ]
      }
      content_plan_post_activity: {
        Row: {
          action: string
          actor_email: string | null
          actor_kind: string
          actor_name: string | null
          actor_user_id: string | null
          created_at: string
          id: string
          metadata: Json
          post_id: string
          venue_id: string
        }
        Insert: {
          action: string
          actor_email?: string | null
          actor_kind: string
          actor_name?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json
          post_id: string
          venue_id: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_kind?: string
          actor_name?: string | null
          actor_user_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json
          post_id?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_post_activity_actor_user_id_fkey"
            columns: ["actor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_activity_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "content_plan_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_activity_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      content_plan_post_edits: {
        Row: {
          created_at: string
          editor_client_email: string | null
          editor_client_name: string | null
          editor_kind: string
          editor_user_id: string | null
          field: string
          id: string
          new_value: Json | null
          post_id: string
          previous_value: Json | null
          venue_id: string
        }
        Insert: {
          created_at?: string
          editor_client_email?: string | null
          editor_client_name?: string | null
          editor_kind: string
          editor_user_id?: string | null
          field: string
          id?: string
          new_value?: Json | null
          post_id: string
          previous_value?: Json | null
          venue_id: string
        }
        Update: {
          created_at?: string
          editor_client_email?: string | null
          editor_client_name?: string | null
          editor_kind?: string
          editor_user_id?: string | null
          field?: string
          id?: string
          new_value?: Json | null
          post_id?: string
          previous_value?: Json | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_post_edits_editor_user_id_fkey"
            columns: ["editor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_edits_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "content_plan_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_edits_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      content_plan_post_loves: {
        Row: {
          client_email: string | null
          client_name: string | null
          content_plan_id: string
          created_at: string
          credited_user_id: string | null
          id: string
          note: string | null
          post_id: string
          shoutout_id: string | null
          venue_id: string
        }
        Insert: {
          client_email?: string | null
          client_name?: string | null
          content_plan_id: string
          created_at?: string
          credited_user_id?: string | null
          id?: string
          note?: string | null
          post_id: string
          shoutout_id?: string | null
          venue_id: string
        }
        Update: {
          client_email?: string | null
          client_name?: string | null
          content_plan_id?: string
          created_at?: string
          credited_user_id?: string | null
          id?: string
          note?: string | null
          post_id?: string
          shoutout_id?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_post_loves_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plan_metrics"
            referencedColumns: ["plan_id"]
          },
          {
            foreignKeyName: "content_plan_post_loves_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_loves_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "internal_rejection_label_events"
            referencedColumns: ["content_plan_id"]
          },
          {
            foreignKeyName: "content_plan_post_loves_credited_user_id_fkey"
            columns: ["credited_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_loves_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "content_plan_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_loves_shoutout_id_fkey"
            columns: ["shoutout_id"]
            isOneToOne: false
            referencedRelation: "shoutouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_loves_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      content_plan_posts: {
        Row: {
          ai_rationale: string | null
          ai_timing_rationale: string | null
          caption: string
          client_comment: string | null
          client_decision_at: string | null
          client_resolved_at: string | null
          client_resolved_with: string | null
          client_status: string | null
          content_plan_id: string
          created_at: string
          critique_flags: Json
          id: string
          internal_comment: string | null
          internal_decided_at: string | null
          internal_decided_by: string | null
          internal_rejection_category: string | null
          internal_rejection_future_notes: string | null
          internal_rejection_is_consistent: boolean | null
          internal_rejection_labels: string[]
          internal_rejection_what_better: string | null
          internal_rejection_what_wrong: string | null
          internal_status: string | null
          media_items: Json
          media_urls: string[]
          metricool_error: string | null
          metricool_last_synced_at: string | null
          metricool_post_id: string | null
          metricool_scheduled_at: string | null
          metricool_status: string | null
          original_caption_snapshot: string | null
          platforms: string[]
          position: number
          post_type: string
          rejection_category: string | null
          rejection_future_notes: string | null
          rejection_is_consistent: boolean
          rejection_what_better: string | null
          rejection_what_wrong: string | null
          revised_at: string | null
          revised_by: string | null
          revised_by_user_id: string | null
          revised_caption: string | null
          revision_note: string | null
          scheduled_for: string
          updated_at: string
          venue_id: string
        }
        Insert: {
          ai_rationale?: string | null
          ai_timing_rationale?: string | null
          caption?: string
          client_comment?: string | null
          client_decision_at?: string | null
          client_resolved_at?: string | null
          client_resolved_with?: string | null
          client_status?: string | null
          content_plan_id: string
          created_at?: string
          critique_flags?: Json
          id?: string
          internal_comment?: string | null
          internal_decided_at?: string | null
          internal_decided_by?: string | null
          internal_rejection_category?: string | null
          internal_rejection_future_notes?: string | null
          internal_rejection_is_consistent?: boolean | null
          internal_rejection_labels?: string[]
          internal_rejection_what_better?: string | null
          internal_rejection_what_wrong?: string | null
          internal_status?: string | null
          media_items?: Json
          media_urls?: string[]
          metricool_error?: string | null
          metricool_last_synced_at?: string | null
          metricool_post_id?: string | null
          metricool_scheduled_at?: string | null
          metricool_status?: string | null
          original_caption_snapshot?: string | null
          platforms?: string[]
          position?: number
          post_type?: string
          rejection_category?: string | null
          rejection_future_notes?: string | null
          rejection_is_consistent?: boolean
          rejection_what_better?: string | null
          rejection_what_wrong?: string | null
          revised_at?: string | null
          revised_by?: string | null
          revised_by_user_id?: string | null
          revised_caption?: string | null
          revision_note?: string | null
          scheduled_for: string
          updated_at?: string
          venue_id: string
        }
        Update: {
          ai_rationale?: string | null
          ai_timing_rationale?: string | null
          caption?: string
          client_comment?: string | null
          client_decision_at?: string | null
          client_resolved_at?: string | null
          client_resolved_with?: string | null
          client_status?: string | null
          content_plan_id?: string
          created_at?: string
          critique_flags?: Json
          id?: string
          internal_comment?: string | null
          internal_decided_at?: string | null
          internal_decided_by?: string | null
          internal_rejection_category?: string | null
          internal_rejection_future_notes?: string | null
          internal_rejection_is_consistent?: boolean | null
          internal_rejection_labels?: string[]
          internal_rejection_what_better?: string | null
          internal_rejection_what_wrong?: string | null
          internal_status?: string | null
          media_items?: Json
          media_urls?: string[]
          metricool_error?: string | null
          metricool_last_synced_at?: string | null
          metricool_post_id?: string | null
          metricool_scheduled_at?: string | null
          metricool_status?: string | null
          original_caption_snapshot?: string | null
          platforms?: string[]
          position?: number
          post_type?: string
          rejection_category?: string | null
          rejection_future_notes?: string | null
          rejection_is_consistent?: boolean
          rejection_what_better?: string | null
          rejection_what_wrong?: string | null
          revised_at?: string | null
          revised_by?: string | null
          revised_by_user_id?: string | null
          revised_caption?: string | null
          revision_note?: string | null
          scheduled_for?: string
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_posts_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plan_metrics"
            referencedColumns: ["plan_id"]
          },
          {
            foreignKeyName: "content_plan_posts_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_posts_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "internal_rejection_label_events"
            referencedColumns: ["content_plan_id"]
          },
          {
            foreignKeyName: "content_plan_posts_revised_by_user_id_fkey"
            columns: ["revised_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_posts_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      content_plans: {
        Row: {
          approved_at: string | null
          approved_by_email: string | null
          created_at: string
          created_by: string | null
          critique_overall_note: string | null
          deliverable_id: string
          generated_at: string | null
          generated_by: string | null
          generation_input: Json
          id: string
          revision: number
          scheduled_at: string | null
          scheduled_by: string | null
          status: string
          system_prompt_snapshot: string | null
          updated_at: string
          venue_id: string
        }
        Insert: {
          approved_at?: string | null
          approved_by_email?: string | null
          created_at?: string
          created_by?: string | null
          critique_overall_note?: string | null
          deliverable_id: string
          generated_at?: string | null
          generated_by?: string | null
          generation_input?: Json
          id?: string
          revision?: number
          scheduled_at?: string | null
          scheduled_by?: string | null
          status?: string
          system_prompt_snapshot?: string | null
          updated_at?: string
          venue_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by_email?: string | null
          created_at?: string
          created_by?: string | null
          critique_overall_note?: string | null
          deliverable_id?: string
          generated_at?: string | null
          generated_by?: string | null
          generation_input?: Json
          id?: string
          revision?: number
          scheduled_at?: string | null
          scheduled_by?: string | null
          status?: string
          system_prompt_snapshot?: string | null
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_plans_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plans_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plans_generated_by_fkey"
            columns: ["generated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plans_scheduled_by_fkey"
            columns: ["scheduled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plans_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      content_scans: {
        Row: {
          ai_summary: string | null
          clients_folder_id: string
          completed_at: string | null
          error_message: string | null
          id: string
          scanned_venues: number | null
          started_at: string
          started_by: string
          status: string
          total_venues: number | null
        }
        Insert: {
          ai_summary?: string | null
          clients_folder_id: string
          completed_at?: string | null
          error_message?: string | null
          id?: string
          scanned_venues?: number | null
          started_at?: string
          started_by: string
          status?: string
          total_venues?: number | null
        }
        Update: {
          ai_summary?: string | null
          clients_folder_id?: string
          completed_at?: string | null
          error_message?: string | null
          id?: string
          scanned_venues?: number | null
          started_at?: string
          started_by?: string
          status?: string
          total_venues?: number | null
        }
        Relationships: []
      }
      contract_templates: {
        Row: {
          admin_notes: string | null
          allowed_service_categories: string[] | null
          applies_to_employment_types: string[] | null
          audience: string | null
          body_md: string
          can_be_standalone: boolean | null
          country_relevance: string | null
          created_at: string
          created_by: string | null
          default_signatory_name: string | null
          default_signatory_title: string | null
          effective_date: string | null
          id: string
          is_active: boolean
          is_legacy: boolean | null
          is_placeholder: boolean | null
          kind: string | null
          name: string
          notes: string | null
          ready_for_use: boolean | null
          requires_signature: boolean | null
          review_date: string | null
          short_description: string | null
          slug: string
          status: string | null
          updated_at: string
          updated_by: string | null
          version: number
        }
        Insert: {
          admin_notes?: string | null
          allowed_service_categories?: string[] | null
          applies_to_employment_types?: string[] | null
          audience?: string | null
          body_md: string
          can_be_standalone?: boolean | null
          country_relevance?: string | null
          created_at?: string
          created_by?: string | null
          default_signatory_name?: string | null
          default_signatory_title?: string | null
          effective_date?: string | null
          id?: string
          is_active?: boolean
          is_legacy?: boolean | null
          is_placeholder?: boolean | null
          kind?: string | null
          name: string
          notes?: string | null
          ready_for_use?: boolean | null
          requires_signature?: boolean | null
          review_date?: string | null
          short_description?: string | null
          slug: string
          status?: string | null
          updated_at?: string
          updated_by?: string | null
          version?: number
        }
        Update: {
          admin_notes?: string | null
          allowed_service_categories?: string[] | null
          applies_to_employment_types?: string[] | null
          audience?: string | null
          body_md?: string
          can_be_standalone?: boolean | null
          country_relevance?: string | null
          created_at?: string
          created_by?: string | null
          default_signatory_name?: string | null
          default_signatory_title?: string | null
          effective_date?: string | null
          id?: string
          is_active?: boolean
          is_legacy?: boolean | null
          is_placeholder?: boolean | null
          kind?: string | null
          name?: string
          notes?: string | null
          ready_for_use?: boolean | null
          requires_signature?: boolean | null
          review_date?: string | null
          short_description?: string | null
          slug?: string
          status?: string | null
          updated_at?: string
          updated_by?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "contract_templates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_templates_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          body_md: string
          client_signatory_name: string
          client_signatory_title: string
          created_at: string
          external_pdf_url: string | null
          id: string
          notes: string | null
          pdf_url: string | null
          profile_id: string | null
          signature_ip: unknown
          signature_text: string | null
          signature_user_agent: string | null
          signed_at: string | null
          signed_externally: boolean
          status: string
          submission_id: string
          superseded_at: string | null
          superseded_by: string | null
          template_id: string
          template_version: number
          updated_at: string
          void_reason: string | null
          voided_at: string | null
        }
        Insert: {
          body_md: string
          client_signatory_name: string
          client_signatory_title: string
          created_at?: string
          external_pdf_url?: string | null
          id?: string
          notes?: string | null
          pdf_url?: string | null
          profile_id?: string | null
          signature_ip?: unknown
          signature_text?: string | null
          signature_user_agent?: string | null
          signed_at?: string | null
          signed_externally?: boolean
          status?: string
          submission_id: string
          superseded_at?: string | null
          superseded_by?: string | null
          template_id: string
          template_version: number
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
        }
        Update: {
          body_md?: string
          client_signatory_name?: string
          client_signatory_title?: string
          created_at?: string
          external_pdf_url?: string | null
          id?: string
          notes?: string | null
          pdf_url?: string | null
          profile_id?: string | null
          signature_ip?: unknown
          signature_text?: string | null
          signature_user_agent?: string | null
          signed_at?: string | null
          signed_externally?: boolean
          status?: string
          submission_id?: string
          superseded_at?: string | null
          superseded_by?: string | null
          template_id?: string
          template_version?: number
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "team_onboarding_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_superseded_by_fkey"
            columns: ["superseded_by"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_topics: {
        Row: {
          created_at: string
          id: string
          topic_1: string
          topic_2: string
          topic_3: string
          updated_at: string
          updated_by: string | null
          week_start: string
        }
        Insert: {
          created_at?: string
          id?: string
          topic_1: string
          topic_2: string
          topic_3: string
          updated_at?: string
          updated_by?: string | null
          week_start: string
        }
        Update: {
          created_at?: string
          id?: string
          topic_1?: string
          topic_2?: string
          topic_3?: string
          updated_at?: string
          updated_by?: string | null
          week_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_topics_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_checkin_tasks: {
        Row: {
          checkin_id: string
          created_at: string
          id: string
          task_id: string
          user_id: string
        }
        Insert: {
          checkin_id: string
          created_at?: string
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          checkin_id?: string
          created_at?: string
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_checkin_tasks_checkin_id_fkey"
            columns: ["checkin_id"]
            isOneToOne: false
            referencedRelation: "daily_checkins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_checkin_tasks_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "venue_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_checkin_tasks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_checkins: {
        Row: {
          check_date: string
          check_type: string
          created_at: string
          goals_or_achievements: string
          help_details: string | null
          id: string
          is_overtime: boolean | null
          needs_help: boolean
          thought_of_day: string | null
          user_id: string
        }
        Insert: {
          check_date?: string
          check_type: string
          created_at?: string
          goals_or_achievements?: string
          help_details?: string | null
          id?: string
          is_overtime?: boolean | null
          needs_help?: boolean
          thought_of_day?: string | null
          user_id: string
        }
        Update: {
          check_date?: string
          check_type?: string
          created_at?: string
          goals_or_achievements?: string
          help_details?: string | null
          id?: string
          is_overtime?: boolean | null
          needs_help?: boolean
          thought_of_day?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_checkins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      deliverable_approval_tokens: {
        Row: {
          asset_urls: Json | null
          client_rating: number | null
          comment: string | null
          created_at: string | null
          created_by: string | null
          deliverable_id: string
          deliverable_title: string
          deliverable_type: string
          expires_at: string
          first_viewed_at: string | null
          id: string
          last_viewed_at: string | null
          message_to_client: string | null
          reminder_count: number | null
          reminder_sent_at: string | null
          responded_at: string | null
          reviewer_email: string | null
          reviewer_name: string | null
          status: string
          token: string
          venue_name: string
          view_count: number | null
        }
        Insert: {
          asset_urls?: Json | null
          client_rating?: number | null
          comment?: string | null
          created_at?: string | null
          created_by?: string | null
          deliverable_id: string
          deliverable_title: string
          deliverable_type: string
          expires_at?: string
          first_viewed_at?: string | null
          id?: string
          last_viewed_at?: string | null
          message_to_client?: string | null
          reminder_count?: number | null
          reminder_sent_at?: string | null
          responded_at?: string | null
          reviewer_email?: string | null
          reviewer_name?: string | null
          status?: string
          token?: string
          venue_name: string
          view_count?: number | null
        }
        Update: {
          asset_urls?: Json | null
          client_rating?: number | null
          comment?: string | null
          created_at?: string | null
          created_by?: string | null
          deliverable_id?: string
          deliverable_title?: string
          deliverable_type?: string
          expires_at?: string
          first_viewed_at?: string | null
          id?: string
          last_viewed_at?: string | null
          message_to_client?: string | null
          reminder_count?: number | null
          reminder_sent_at?: string | null
          responded_at?: string | null
          reviewer_email?: string | null
          reviewer_name?: string | null
          status?: string
          token?: string
          venue_name?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "deliverable_approval_tokens_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverable_approval_tokens_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
        ]
      }
      deliverable_links: {
        Row: {
          created_at: string | null
          created_by: string | null
          deliverable_id: string
          entity_id: string
          entity_type: string
          id: string
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          deliverable_id: string
          entity_id: string
          entity_type: string
          id?: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          deliverable_id?: string
          entity_id?: string
          entity_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deliverable_links_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverable_links_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
        ]
      }
      deliverable_quality_checks: {
        Row: {
          checked_at: string | null
          checked_by: string | null
          checks: Json
          deliverable_id: string
          id: string
          score: number
        }
        Insert: {
          checked_at?: string | null
          checked_by?: string | null
          checks?: Json
          deliverable_id: string
          id?: string
          score?: number
        }
        Update: {
          checked_at?: string | null
          checked_by?: string | null
          checks?: Json
          deliverable_id?: string
          id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "deliverable_quality_checks_checked_by_fkey"
            columns: ["checked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverable_quality_checks_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
        ]
      }
      deliverables: {
        Row: {
          account_manager_id: string | null
          ad_campaign_id: string | null
          added_to_venueflow: boolean
          agency_revision_round: number | null
          agency_stage: string | null
          agency_submitted_at: string | null
          ai_doc_link: string | null
          ai_output_content: string | null
          am_approved: boolean
          approval_stage: string | null
          approved_by_email: string | null
          blocked_reason: string | null
          brief_status: string | null
          brief_url: string | null
          client_comment: string | null
          client_decision_at: string | null
          client_last_viewed_at: string | null
          client_rating: number | null
          client_rating_at: string | null
          client_signed_off: boolean
          content_plan_from: string | null
          content_plan_id: string | null
          content_plan_to: string | null
          created_at: string
          created_by: string | null
          due_date: string | null
          escalated: boolean
          escalated_reason: string | null
          escalated_to: string | null
          escalated_to_id: string | null
          extra_links: Json
          ghl_template_id: string | null
          ghl_template_ids: Json | null
          id: string
          latest_reviewer_id: string | null
          linked_file_url: string | null
          linked_url: string | null
          metricool_link: string | null
          month_cycle: string | null
          owner_id: string | null
          priority: Database["public"]["Enums"]["task_priority"]
          review_stage: number
          revision_count: number
          source_id: string | null
          source_type: string | null
          status: Database["public"]["Enums"]["deliverable_status"]
          title: string
          type: Database["public"]["Enums"]["deliverable_type"]
          updated_at: string
          venue_id: string
          vs_humanised: boolean
        }
        Insert: {
          account_manager_id?: string | null
          ad_campaign_id?: string | null
          added_to_venueflow?: boolean
          agency_revision_round?: number | null
          agency_stage?: string | null
          agency_submitted_at?: string | null
          ai_doc_link?: string | null
          ai_output_content?: string | null
          am_approved?: boolean
          approval_stage?: string | null
          approved_by_email?: string | null
          blocked_reason?: string | null
          brief_status?: string | null
          brief_url?: string | null
          client_comment?: string | null
          client_decision_at?: string | null
          client_last_viewed_at?: string | null
          client_rating?: number | null
          client_rating_at?: string | null
          client_signed_off?: boolean
          content_plan_from?: string | null
          content_plan_id?: string | null
          content_plan_to?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          escalated?: boolean
          escalated_reason?: string | null
          escalated_to?: string | null
          escalated_to_id?: string | null
          extra_links?: Json
          ghl_template_id?: string | null
          ghl_template_ids?: Json | null
          id?: string
          latest_reviewer_id?: string | null
          linked_file_url?: string | null
          linked_url?: string | null
          metricool_link?: string | null
          month_cycle?: string | null
          owner_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          review_stage?: number
          revision_count?: number
          source_id?: string | null
          source_type?: string | null
          status?: Database["public"]["Enums"]["deliverable_status"]
          title: string
          type: Database["public"]["Enums"]["deliverable_type"]
          updated_at?: string
          venue_id: string
          vs_humanised?: boolean
        }
        Update: {
          account_manager_id?: string | null
          ad_campaign_id?: string | null
          added_to_venueflow?: boolean
          agency_revision_round?: number | null
          agency_stage?: string | null
          agency_submitted_at?: string | null
          ai_doc_link?: string | null
          ai_output_content?: string | null
          am_approved?: boolean
          approval_stage?: string | null
          approved_by_email?: string | null
          blocked_reason?: string | null
          brief_status?: string | null
          brief_url?: string | null
          client_comment?: string | null
          client_decision_at?: string | null
          client_last_viewed_at?: string | null
          client_rating?: number | null
          client_rating_at?: string | null
          client_signed_off?: boolean
          content_plan_from?: string | null
          content_plan_id?: string | null
          content_plan_to?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          escalated?: boolean
          escalated_reason?: string | null
          escalated_to?: string | null
          escalated_to_id?: string | null
          extra_links?: Json
          ghl_template_id?: string | null
          ghl_template_ids?: Json | null
          id?: string
          latest_reviewer_id?: string | null
          linked_file_url?: string | null
          linked_url?: string | null
          metricool_link?: string | null
          month_cycle?: string | null
          owner_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          review_stage?: number
          revision_count?: number
          source_id?: string | null
          source_type?: string | null
          status?: Database["public"]["Enums"]["deliverable_status"]
          title?: string
          type?: Database["public"]["Enums"]["deliverable_type"]
          updated_at?: string
          venue_id?: string
          vs_humanised?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "deliverables_ad_campaign_fk"
            columns: ["ad_campaign_id"]
            isOneToOne: false
            referencedRelation: "ad_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_content_plan_fk"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plan_metrics"
            referencedColumns: ["plan_id"]
          },
          {
            foreignKeyName: "deliverables_content_plan_fk"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_content_plan_fk"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "internal_rejection_label_events"
            referencedColumns: ["content_plan_id"]
          },
          {
            foreignKeyName: "deliverables_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_escalated_to_fkey"
            columns: ["escalated_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_escalated_to_id_fkey"
            columns: ["escalated_to_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_latest_reviewer_id_fkey"
            columns: ["latest_reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      discussion_notes: {
        Row: {
          category: string | null
          color_index: number | null
          completed_at: string | null
          content: string
          created_at: string
          created_by: string
          id: string
          meeting_id: string | null
          performance_data: Json | null
          source_id: string | null
          source_type: string | null
          status: string
          updated_at: string
          venue_id: string | null
          venue_name: string | null
        }
        Insert: {
          category?: string | null
          color_index?: number | null
          completed_at?: string | null
          content: string
          created_at?: string
          created_by: string
          id?: string
          meeting_id?: string | null
          performance_data?: Json | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string
          venue_id?: string | null
          venue_name?: string | null
        }
        Update: {
          category?: string | null
          color_index?: number | null
          completed_at?: string | null
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          meeting_id?: string | null
          performance_data?: Json | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string
          venue_id?: string | null
          venue_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discussion_notes_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discussion_notes_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      email_events: {
        Row: {
          email_job_id: string | null
          event_type: string
          id: string
          occurred_at: string
          payload: Json
          resend_message_id: string | null
        }
        Insert: {
          email_job_id?: string | null
          event_type: string
          id?: string
          occurred_at?: string
          payload?: Json
          resend_message_id?: string | null
        }
        Update: {
          email_job_id?: string | null
          event_type?: string
          id?: string
          occurred_at?: string
          payload?: Json
          resend_message_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_events_email_job_id_fkey"
            columns: ["email_job_id"]
            isOneToOne: false
            referencedRelation: "email_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      email_jobs: {
        Row: {
          attempts: number
          created_at: string
          id: string
          last_error: string | null
          payload: Json
          recipient_email: string
          recipient_name: string | null
          related_booking_id: string | null
          resend_message_id: string | null
          scheduled_for: string
          sent_at: string | null
          status: string
          template_slug: string
        }
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          last_error?: string | null
          payload?: Json
          recipient_email: string
          recipient_name?: string | null
          related_booking_id?: string | null
          resend_message_id?: string | null
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          template_slug: string
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          last_error?: string | null
          payload?: Json
          recipient_email?: string
          recipient_name?: string | null
          related_booking_id?: string | null
          resend_message_id?: string | null
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          template_slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_jobs_related_booking_id_fkey"
            columns: ["related_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_jobs_related_booking_id_fkey"
            columns: ["related_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_bookings_for_me"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_jobs_related_booking_id_fkey"
            columns: ["related_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_my_upcoming_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_price_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          expense_id: string
          id: string
          new_amount: number
          pct_change: number | null
          previous_amount: number | null
          reason: string | null
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          expense_id: string
          id?: string
          new_amount: number
          pct_change?: number | null
          previous_amount?: number | null
          reason?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          expense_id?: string
          id?: string
          new_amount?: number
          pct_change?: number | null
          previous_amount?: number | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_price_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_price_history_expense_id_fkey"
            columns: ["expense_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_vendors: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          logo_url: string | null
          name: string
          notes: string | null
          website: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          logo_url?: string | null
          name: string
          notes?: string | null
          website?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          notes?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_vendors_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          auto_renew: boolean
          cadence: string
          category: string
          contract_type: string | null
          cost_type: string
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          ends_on: string | null
          id: string
          monthly_run_rate: number | null
          name: string
          next_renewal_on: string | null
          notice_period_days: number
          owner_id: string | null
          owner_scope: string
          role_label: string | null
          started_on: string
          status: string
          tags: string[]
          updated_at: string
          vendor_id: string | null
        }
        Insert: {
          amount: number
          auto_renew?: boolean
          cadence: string
          category: string
          contract_type?: string | null
          cost_type: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          ends_on?: string | null
          id?: string
          monthly_run_rate?: number | null
          name: string
          next_renewal_on?: string | null
          notice_period_days?: number
          owner_id?: string | null
          owner_scope?: string
          role_label?: string | null
          started_on: string
          status?: string
          tags?: string[]
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          amount?: number
          auto_renew?: boolean
          cadence?: string
          category?: string
          contract_type?: string | null
          cost_type?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          ends_on?: string | null
          id?: string
          monthly_run_rate?: number | null
          name?: string
          next_renewal_on?: string | null
          notice_period_days?: number
          owner_id?: string | null
          owner_scope?: string
          role_label?: string | null
          started_on?: string
          status?: string
          tags?: string[]
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "expense_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      fathom_skipped_recordings: {
        Row: {
          category: string | null
          classifier: Json | null
          confidence: string | null
          fathom_recording_id: string
          reasoning: string | null
          skipped_at: string
        }
        Insert: {
          category?: string | null
          classifier?: Json | null
          confidence?: string | null
          fathom_recording_id: string
          reasoning?: string | null
          skipped_at?: string
        }
        Update: {
          category?: string | null
          classifier?: Json | null
          confidence?: string | null
          fathom_recording_id?: string
          reasoning?: string | null
          skipped_at?: string
        }
        Relationships: []
      }
      feedback_activity: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          feedback_id: string
          id: string
        }
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          feedback_id: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          feedback_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "feedback_activity_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_activity_feedback_id_fkey"
            columns: ["feedback_id"]
            isOneToOne: false
            referencedRelation: "venue_feedback"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback_quality_scores: {
        Row: {
          created_at: string
          id: string
          manager_id: string
          review_id: string
          score: number
        }
        Insert: {
          created_at?: string
          id?: string
          manager_id: string
          review_id: string
          score: number
        }
        Update: {
          created_at?: string
          id?: string
          manager_id?: string
          review_id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "feedback_quality_scores_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_periods: {
        Row: {
          directors_spending: number | null
          gross_margin_pct: number | null
          id: string
          kai_items: Json | null
          net_cash_flow: number | null
          net_margin_pct: number | null
          other_biz_items: Json | null
          period_label: string
          period_month: number
          period_year: number
          retained_earnings: number | null
          revenue_items: Json | null
          software_items: Json | null
          staff_items: Json | null
          total_biz_expenses: number | null
          total_kai_expenses: number | null
          total_other_biz_expenses: number | null
          total_revenue: number | null
          total_software_expenses: number | null
          total_staff_costs: number | null
          total_trey_expenses: number | null
          trey_items: Json | null
          uploaded_at: string | null
          uploaded_by: string | null
        }
        Insert: {
          directors_spending?: number | null
          gross_margin_pct?: number | null
          id?: string
          kai_items?: Json | null
          net_cash_flow?: number | null
          net_margin_pct?: number | null
          other_biz_items?: Json | null
          period_label: string
          period_month: number
          period_year: number
          retained_earnings?: number | null
          revenue_items?: Json | null
          software_items?: Json | null
          staff_items?: Json | null
          total_biz_expenses?: number | null
          total_kai_expenses?: number | null
          total_other_biz_expenses?: number | null
          total_revenue?: number | null
          total_software_expenses?: number | null
          total_staff_costs?: number | null
          total_trey_expenses?: number | null
          trey_items?: Json | null
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Update: {
          directors_spending?: number | null
          gross_margin_pct?: number | null
          id?: string
          kai_items?: Json | null
          net_cash_flow?: number | null
          net_margin_pct?: number | null
          other_biz_items?: Json | null
          period_label?: string
          period_month?: number
          period_year?: number
          retained_earnings?: number | null
          revenue_items?: Json | null
          software_items?: Json | null
          staff_items?: Json | null
          total_biz_expenses?: number | null
          total_kai_expenses?: number | null
          total_other_biz_expenses?: number | null
          total_revenue?: number | null
          total_software_expenses?: number | null
          total_staff_costs?: number | null
          total_trey_expenses?: number | null
          trey_items?: Json | null
          uploaded_at?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financial_periods_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      focus_activity: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          focus_item_id: string
          id: string
        }
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          focus_item_id: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          focus_item_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "focus_activity_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "focus_activity_focus_item_id_fkey"
            columns: ["focus_item_id"]
            isOneToOne: false
            referencedRelation: "focus_items"
            referencedColumns: ["id"]
          },
        ]
      }
      focus_item_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          focus_item_id: string
          id: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          focus_item_id: string
          id?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          focus_item_id?: string
          id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "focus_item_attachments_focus_item_id_fkey"
            columns: ["focus_item_id"]
            isOneToOne: false
            referencedRelation: "focus_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "focus_item_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      focus_items: {
        Row: {
          active: boolean
          category_name: string
          cleared_at: string | null
          created_at: string
          created_by: string | null
          created_by_role: string
          id: string
          note_text: string | null
          priority_level: number
          source_review_id: string | null
          status: string
          user_id: string
          venue_id: string | null
        }
        Insert: {
          active?: boolean
          category_name: string
          cleared_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_role?: string
          id?: string
          note_text?: string | null
          priority_level?: number
          source_review_id?: string | null
          status?: string
          user_id: string
          venue_id?: string | null
        }
        Update: {
          active?: boolean
          category_name?: string
          cleared_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_role?: string
          id?: string
          note_text?: string | null
          priority_level?: number
          source_review_id?: string | null
          status?: string
          user_id?: string
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "focus_items_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "focus_items_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "focus_items_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      focus_suggestions: {
        Row: {
          created_at: string
          created_by: string
          id: string
          note_text: string | null
          status: string
          suggested_category: string
          target_user_id: string
        }
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          note_text?: string | null
          status?: string
          suggested_category: string
          target_user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          note_text?: string | null
          status?: string
          suggested_category?: string
          target_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "focus_suggestions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "focus_suggestions_target_user_id_fkey"
            columns: ["target_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      forecast_submissions: {
        Row: {
          already_invoiced: boolean | null
          billing_frequency: string | null
          confidential_notes: string | null
          contact_first_name: string | null
          contact_last_name: string | null
          created_at: string
          deal_value: number | null
          discount_applied: string | null
          expiry_date: string | null
          first_invoice_date: string | null
          id: string
          instalment_dates: string | null
          linked_onboarding_id: string | null
          matched_venue_id: string | null
          meeting_recording_links: Json | null
          monthly_rate: number | null
          notes: string | null
          onboarding_url: string | null
          paid_upfront: boolean
          payment_method: string | null
          payment_plan: string | null
          referral_source: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          services: string[]
          setup_fee: number | null
          start_date: string | null
          status: string
          submitted_at: string
          submitted_by_name: string | null
          term_months: number | null
          venue_email: string | null
          venue_name: string
        }
        Insert: {
          already_invoiced?: boolean | null
          billing_frequency?: string | null
          confidential_notes?: string | null
          contact_first_name?: string | null
          contact_last_name?: string | null
          created_at?: string
          deal_value?: number | null
          discount_applied?: string | null
          expiry_date?: string | null
          first_invoice_date?: string | null
          id?: string
          instalment_dates?: string | null
          linked_onboarding_id?: string | null
          matched_venue_id?: string | null
          meeting_recording_links?: Json | null
          monthly_rate?: number | null
          notes?: string | null
          onboarding_url?: string | null
          paid_upfront?: boolean
          payment_method?: string | null
          payment_plan?: string | null
          referral_source?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          services?: string[]
          setup_fee?: number | null
          start_date?: string | null
          status?: string
          submitted_at?: string
          submitted_by_name?: string | null
          term_months?: number | null
          venue_email?: string | null
          venue_name: string
        }
        Update: {
          already_invoiced?: boolean | null
          billing_frequency?: string | null
          confidential_notes?: string | null
          contact_first_name?: string | null
          contact_last_name?: string | null
          created_at?: string
          deal_value?: number | null
          discount_applied?: string | null
          expiry_date?: string | null
          first_invoice_date?: string | null
          id?: string
          instalment_dates?: string | null
          linked_onboarding_id?: string | null
          matched_venue_id?: string | null
          meeting_recording_links?: Json | null
          monthly_rate?: number | null
          notes?: string | null
          onboarding_url?: string | null
          paid_upfront?: boolean
          payment_method?: string | null
          payment_plan?: string | null
          referral_source?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          services?: string[]
          setup_fee?: number | null
          start_date?: string | null
          status?: string
          submitted_at?: string
          submitted_by_name?: string | null
          term_months?: number | null
          venue_email?: string | null
          venue_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "forecast_submissions_matched_venue_id_fkey"
            columns: ["matched_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forecast_submissions_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      forge_bugs: {
        Row: {
          actual_behavior: string | null
          assignee_id: string | null
          created_at: string
          description: string | null
          expected_behavior: string | null
          id: string
          reporter_id: string | null
          resolution_notes: string | null
          resolved_at: string | null
          severity: Database["public"]["Enums"]["forge_bug_severity"]
          spec_id: string | null
          status: Database["public"]["Enums"]["forge_bug_status"]
          steps_to_reproduce: string | null
          title: string
          updated_at: string
        }
        Insert: {
          actual_behavior?: string | null
          assignee_id?: string | null
          created_at?: string
          description?: string | null
          expected_behavior?: string | null
          id?: string
          reporter_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          severity?: Database["public"]["Enums"]["forge_bug_severity"]
          spec_id?: string | null
          status?: Database["public"]["Enums"]["forge_bug_status"]
          steps_to_reproduce?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          actual_behavior?: string | null
          assignee_id?: string | null
          created_at?: string
          description?: string | null
          expected_behavior?: string | null
          id?: string
          reporter_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          severity?: Database["public"]["Enums"]["forge_bug_severity"]
          spec_id?: string | null
          status?: Database["public"]["Enums"]["forge_bug_status"]
          steps_to_reproduce?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forge_bugs_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_bugs_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_bugs_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "forge_specs"
            referencedColumns: ["id"]
          },
        ]
      }
      forge_build_log: {
        Row: {
          id: string
          shipped_at: string
          shipped_by: string | null
          signed_off_by: Json
          spec_id: string
          spec_snapshot: Json
          summary: string | null
          version_id: string | null
        }
        Insert: {
          id?: string
          shipped_at?: string
          shipped_by?: string | null
          signed_off_by?: Json
          spec_id: string
          spec_snapshot?: Json
          summary?: string | null
          version_id?: string | null
        }
        Update: {
          id?: string
          shipped_at?: string
          shipped_by?: string | null
          signed_off_by?: Json
          spec_id?: string
          spec_snapshot?: Json
          summary?: string | null
          version_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "forge_build_log_shipped_by_fkey"
            columns: ["shipped_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_build_log_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "forge_specs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_build_log_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "forge_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      forge_decisions: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          spec_id: string
        }
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          spec_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          spec_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forge_decisions_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_decisions_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "forge_specs"
            referencedColumns: ["id"]
          },
        ]
      }
      forge_signoffs: {
        Row: {
          domain: Database["public"]["Enums"]["forge_signoff_domain"]
          id: string
          invalidated_at: string | null
          invalidation_reason: string | null
          note: string | null
          signed_at: string
          signer_id: string
          spec_id: string
        }
        Insert: {
          domain: Database["public"]["Enums"]["forge_signoff_domain"]
          id?: string
          invalidated_at?: string | null
          invalidation_reason?: string | null
          note?: string | null
          signed_at?: string
          signer_id: string
          spec_id: string
        }
        Update: {
          domain?: Database["public"]["Enums"]["forge_signoff_domain"]
          id?: string
          invalidated_at?: string | null
          invalidation_reason?: string | null
          note?: string | null
          signed_at?: string
          signer_id?: string
          spec_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forge_signoffs_signer_id_fkey"
            columns: ["signer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_signoffs_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "forge_specs"
            referencedColumns: ["id"]
          },
        ]
      }
      forge_specs: {
        Row: {
          approach: string | null
          blocked_by: string | null
          created_at: string
          created_by: string | null
          doc_updated_at: string
          id: string
          owner_id: string | null
          phase: Database["public"]["Enums"]["forge_spec_phase"]
          priority: Database["public"]["Enums"]["forge_priority"]
          problem: string | null
          schema_notes: string | null
          security_notes: string | null
          status: Database["public"]["Enums"]["forge_spec_status"]
          test_plan: string | null
          title: string
          updated_at: string
          version_id: string | null
        }
        Insert: {
          approach?: string | null
          blocked_by?: string | null
          created_at?: string
          created_by?: string | null
          doc_updated_at?: string
          id?: string
          owner_id?: string | null
          phase?: Database["public"]["Enums"]["forge_spec_phase"]
          priority?: Database["public"]["Enums"]["forge_priority"]
          problem?: string | null
          schema_notes?: string | null
          security_notes?: string | null
          status?: Database["public"]["Enums"]["forge_spec_status"]
          test_plan?: string | null
          title: string
          updated_at?: string
          version_id?: string | null
        }
        Update: {
          approach?: string | null
          blocked_by?: string | null
          created_at?: string
          created_by?: string | null
          doc_updated_at?: string
          id?: string
          owner_id?: string | null
          phase?: Database["public"]["Enums"]["forge_spec_phase"]
          priority?: Database["public"]["Enums"]["forge_priority"]
          problem?: string | null
          schema_notes?: string | null
          security_notes?: string | null
          status?: Database["public"]["Enums"]["forge_spec_status"]
          test_plan?: string | null
          title?: string
          updated_at?: string
          version_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "forge_specs_blocked_by_fkey"
            columns: ["blocked_by"]
            isOneToOne: false
            referencedRelation: "forge_specs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_specs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_specs_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_specs_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "forge_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      forge_versions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          label: string
          notes: string | null
          shipped_at: string | null
          target_date: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          notes?: string | null
          shipped_at?: string | null
          target_date?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          notes?: string | null
          shipped_at?: string | null
          target_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forge_versions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_checklist_state: {
        Row: {
          checked: boolean
          checked_at: string | null
          checked_by: string | null
          checklist_slug: string
          item_id: string
          note: string | null
          scope_id: string
          updated_at: string
        }
        Insert: {
          checked?: boolean
          checked_at?: string | null
          checked_by?: string | null
          checklist_slug: string
          item_id: string
          note?: string | null
          scope_id?: string
          updated_at?: string
        }
        Update: {
          checked?: boolean
          checked_at?: string | null
          checked_by?: string | null
          checklist_slug?: string
          item_id?: string
          note?: string | null
          scope_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "founder_checklist_state_checked_by_fkey"
            columns: ["checked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_confidential_notes: {
        Row: {
          author_id: string
          created_at: string
          employee_id: string
          id: string
          individual_risk_flags: string | null
          leadership_risk: string | null
          review_id: string
          severity: string | null
          strategic_notes: string | null
          team_concerns: string | null
          updated_at: string
        }
        Insert: {
          author_id: string
          created_at?: string
          employee_id: string
          id?: string
          individual_risk_flags?: string | null
          leadership_risk?: string | null
          review_id: string
          severity?: string | null
          strategic_notes?: string | null
          team_concerns?: string | null
          updated_at?: string
        }
        Update: {
          author_id?: string
          created_at?: string
          employee_id?: string
          id?: string
          individual_risk_flags?: string | null
          leadership_risk?: string | null
          review_id?: string
          severity?: string | null
          strategic_notes?: string | null
          team_concerns?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "founder_confidential_notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "founder_confidential_notes_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_decisions: {
        Row: {
          author_id: string | null
          created_at: string
          entry_date: string
          id: string
          title: string
          triggered_by: string | null
          what_changed: string | null
        }
        Insert: {
          author_id?: string | null
          created_at?: string
          entry_date?: string
          id?: string
          title: string
          triggered_by?: string | null
          what_changed?: string | null
        }
        Update: {
          author_id?: string | null
          created_at?: string
          entry_date?: string
          id?: string
          title?: string
          triggered_by?: string | null
          what_changed?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "founder_decisions_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_playbooks: {
        Row: {
          body_md: string
          category: string
          id: string
          slug: string
          sort_order: number
          sources: Json
          summary: string
          tags: string[]
          title: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          body_md?: string
          category: string
          id?: string
          slug: string
          sort_order?: number
          sources?: Json
          summary?: string
          tags?: string[]
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body_md?: string
          category?: string
          id?: string
          slug?: string
          sort_order?: number
          sources?: Json
          summary?: string
          tags?: string[]
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "founder_playbooks_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_settings: {
        Row: {
          accountant_address: string | null
          accountant_firm: string | null
          accounting_reference_mmdd: string
          companies_house_number: string | null
          company_name: string
          confirmation_statement_mmdd: string
          ico_renewal_date: string | null
          id: string
          incorporation_date: string | null
          last_accounts_filed_ye: string | null
          last_harassment_risk_assessment_date: string | null
          last_policy_review_date: string | null
          last_quarterly_review_date: string | null
          next_accounts_filing_due: string | null
          notes_md: string
          pension_redeclaration_date: string | null
          pinned_focus: string | null
          registered_office: string | null
          sic_codes: string[] | null
          tax_agent_firm: string | null
          updated_at: string
          updated_by: string | null
          vat_number: string | null
          vat_quarter_end_mmdd: string | null
          vat_registered: boolean
          vat_scheme: string | null
        }
        Insert: {
          accountant_address?: string | null
          accountant_firm?: string | null
          accounting_reference_mmdd?: string
          companies_house_number?: string | null
          company_name?: string
          confirmation_statement_mmdd?: string
          ico_renewal_date?: string | null
          id?: string
          incorporation_date?: string | null
          last_accounts_filed_ye?: string | null
          last_harassment_risk_assessment_date?: string | null
          last_policy_review_date?: string | null
          last_quarterly_review_date?: string | null
          next_accounts_filing_due?: string | null
          notes_md?: string
          pension_redeclaration_date?: string | null
          pinned_focus?: string | null
          registered_office?: string | null
          sic_codes?: string[] | null
          tax_agent_firm?: string | null
          updated_at?: string
          updated_by?: string | null
          vat_number?: string | null
          vat_quarter_end_mmdd?: string | null
          vat_registered?: boolean
          vat_scheme?: string | null
        }
        Update: {
          accountant_address?: string | null
          accountant_firm?: string | null
          accounting_reference_mmdd?: string
          companies_house_number?: string | null
          company_name?: string
          confirmation_statement_mmdd?: string
          ico_renewal_date?: string | null
          id?: string
          incorporation_date?: string | null
          last_accounts_filed_ye?: string | null
          last_harassment_risk_assessment_date?: string | null
          last_policy_review_date?: string | null
          last_quarterly_review_date?: string | null
          next_accounts_filing_due?: string | null
          notes_md?: string
          pension_redeclaration_date?: string | null
          pinned_focus?: string | null
          registered_office?: string | null
          sic_codes?: string[] | null
          tax_agent_firm?: string | null
          updated_at?: string
          updated_by?: string | null
          vat_number?: string | null
          vat_quarter_end_mmdd?: string | null
          vat_registered?: boolean
          vat_scheme?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "founder_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      founder_tax_payments: {
        Row: {
          amount_pence: number
          author_id: string | null
          bank_account: string | null
          created_at: string
          id: string
          notes: string | null
          paid_on: string
          period_end: string | null
          period_start: string | null
          receipt_url: string | null
          reference: string | null
          tax_type: string
          updated_at: string
        }
        Insert: {
          amount_pence: number
          author_id?: string | null
          bank_account?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          paid_on: string
          period_end?: string | null
          period_start?: string | null
          receipt_url?: string | null
          reference?: string | null
          tax_type: string
          updated_at?: string
        }
        Update: {
          amount_pence?: number
          author_id?: string | null
          bank_account?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          paid_on?: string
          period_end?: string | null
          period_start?: string | null
          receipt_url?: string | null
          reference?: string | null
          tax_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "founder_tax_payments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      global_content_learnings: {
        Row: {
          approved_by: string | null
          category: string
          created_at: string
          created_by: string | null
          id: string
          source_learning_id: string | null
          source_venue_id: string | null
          status: string
          strength: string
          text: string
          type: string
          updated_at: string
        }
        Insert: {
          approved_by?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          source_learning_id?: string | null
          source_venue_id?: string | null
          status?: string
          strength?: string
          text: string
          type: string
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          source_learning_id?: string | null
          source_venue_id?: string | null
          status?: string
          strength?: string
          text?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "global_content_learnings_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "global_content_learnings_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "global_content_learnings_source_learning_id_fkey"
            columns: ["source_learning_id"]
            isOneToOne: false
            referencedRelation: "venue_content_learnings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "global_content_learnings_source_venue_id_fkey"
            columns: ["source_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      global_learning_requests: {
        Row: {
          approved_learning_id: string | null
          category: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          declined_reason: string | null
          id: string
          rationale: string | null
          requested_by: string
          source_learning_id: string | null
          source_venue_id: string | null
          status: string
          strength: string
          text: string
          type: string
        }
        Insert: {
          approved_learning_id?: string | null
          category?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          declined_reason?: string | null
          id?: string
          rationale?: string | null
          requested_by: string
          source_learning_id?: string | null
          source_venue_id?: string | null
          status?: string
          strength?: string
          text: string
          type: string
        }
        Update: {
          approved_learning_id?: string | null
          category?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          declined_reason?: string | null
          id?: string
          rationale?: string | null
          requested_by?: string
          source_learning_id?: string | null
          source_venue_id?: string | null
          status?: string
          strength?: string
          text?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "global_learning_requests_approved_learning_id_fkey"
            columns: ["approved_learning_id"]
            isOneToOne: false
            referencedRelation: "global_content_learnings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "global_learning_requests_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "global_learning_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "global_learning_requests_source_learning_id_fkey"
            columns: ["source_learning_id"]
            isOneToOne: false
            referencedRelation: "venue_content_learnings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "global_learning_requests_source_venue_id_fkey"
            columns: ["source_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      gmail_support_tokens: {
        Row: {
          access_token: string
          connected_by: string | null
          created_at: string | null
          gmail_email: string | null
          id: string
          refresh_token: string
          service: string
          token_expires_at: string
          updated_at: string | null
        }
        Insert: {
          access_token: string
          connected_by?: string | null
          created_at?: string | null
          gmail_email?: string | null
          id?: string
          refresh_token: string
          service?: string
          token_expires_at: string
          updated_at?: string | null
        }
        Update: {
          access_token?: string
          connected_by?: string | null
          created_at?: string | null
          gmail_email?: string | null
          id?: string
          refresh_token?: string
          service?: string
          token_expires_at?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      gocardless_payment_links: {
        Row: {
          archived: boolean
          created_at: string
          created_by: string | null
          id: string
          name: string
          notes: string | null
          updated_at: string
          url: string
        }
        Insert: {
          archived?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          notes?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          notes?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "gocardless_payment_links_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_tokens: {
        Row: {
          access_token: string
          calendar_email: string | null
          calendar_routing: Json
          connected_at: string
          granted_scopes: string[]
          id: string
          refresh_token: string
          scheduler_last_sync_token: string | null
          scheduler_last_synced_at: string | null
          scheduler_primary_calendar_id: string | null
          scheduler_watch_channel_id: string | null
          scheduler_watch_expires_at: string | null
          scheduler_watch_resource_id: string | null
          selected_calendar_ids: string[]
          token_expires_at: string
          updated_at: string
          user_id: string
        }
        Insert: {
          access_token: string
          calendar_email?: string | null
          calendar_routing?: Json
          connected_at?: string
          granted_scopes?: string[]
          id?: string
          refresh_token: string
          scheduler_last_sync_token?: string | null
          scheduler_last_synced_at?: string | null
          scheduler_primary_calendar_id?: string | null
          scheduler_watch_channel_id?: string | null
          scheduler_watch_expires_at?: string | null
          scheduler_watch_resource_id?: string | null
          selected_calendar_ids?: string[]
          token_expires_at: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          calendar_email?: string | null
          calendar_routing?: Json
          connected_at?: string
          granted_scopes?: string[]
          id?: string
          refresh_token?: string
          scheduler_last_sync_token?: string | null
          scheduler_last_synced_at?: string | null
          scheduler_primary_calendar_id?: string | null
          scheduler_watch_channel_id?: string | null
          scheduler_watch_expires_at?: string | null
          scheduler_watch_resource_id?: string | null
          selected_calendar_ids?: string[]
          token_expires_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      google_drive_tokens: {
        Row: {
          access_token: string
          created_at: string
          drive_email: string | null
          id: string
          refresh_token: string | null
          token_expires_at: string
          updated_at: string
          user_id: string
        }
        Insert: {
          access_token: string
          created_at?: string
          drive_email?: string | null
          id?: string
          refresh_token?: string | null
          token_expires_at: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          drive_email?: string | null
          id?: string
          refresh_token?: string | null
          token_expires_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      host_meeting_type_settings: {
        Row: {
          buffer_after_min_override: number | null
          buffer_before_min_override: number | null
          confirmation_blurb_md: string | null
          created_at: string
          description_override_md: string | null
          display_name_override: string | null
          duration_minutes_override: number | null
          enabled: boolean
          event_description_override_md: string | null
          host_user_id: string
          internal_allowed_roles: string[]
          internal_allowed_user_ids: string[]
          internal_enabled: boolean
          max_horizon_days_override: number | null
          meeting_type_id: string
          min_notice_minutes_override: number | null
          show_on_personal_page: boolean
          updated_at: string
        }
        Insert: {
          buffer_after_min_override?: number | null
          buffer_before_min_override?: number | null
          confirmation_blurb_md?: string | null
          created_at?: string
          description_override_md?: string | null
          display_name_override?: string | null
          duration_minutes_override?: number | null
          enabled?: boolean
          event_description_override_md?: string | null
          host_user_id: string
          internal_allowed_roles?: string[]
          internal_allowed_user_ids?: string[]
          internal_enabled?: boolean
          max_horizon_days_override?: number | null
          meeting_type_id: string
          min_notice_minutes_override?: number | null
          show_on_personal_page?: boolean
          updated_at?: string
        }
        Update: {
          buffer_after_min_override?: number | null
          buffer_before_min_override?: number | null
          confirmation_blurb_md?: string | null
          created_at?: string
          description_override_md?: string | null
          display_name_override?: string | null
          duration_minutes_override?: number | null
          enabled?: boolean
          event_description_override_md?: string | null
          host_user_id?: string
          internal_allowed_roles?: string[]
          internal_allowed_user_ids?: string[]
          internal_enabled?: boolean
          max_horizon_days_override?: number | null
          meeting_type_id?: string
          min_notice_minutes_override?: number | null
          show_on_personal_page?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "host_meeting_type_settings_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "host_meeting_type_settings_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_config: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      invoice_review_events: {
        Row: {
          actor_id: string
          adjustment_amount: number | null
          adjustment_reason: string | null
          created_at: string
          event_type: string
          from_status: string | null
          id: string
          internal_note: string | null
          invoice_id: string
          message_to_freelancer: string | null
          reason: string | null
          to_status: string | null
        }
        Insert: {
          actor_id: string
          adjustment_amount?: number | null
          adjustment_reason?: string | null
          created_at?: string
          event_type: string
          from_status?: string | null
          id?: string
          internal_note?: string | null
          invoice_id: string
          message_to_freelancer?: string | null
          reason?: string | null
          to_status?: string | null
        }
        Update: {
          actor_id?: string
          adjustment_amount?: number | null
          adjustment_reason?: string | null
          created_at?: string
          event_type?: string
          from_status?: string | null
          id?: string
          internal_note?: string | null
          invoice_id?: string
          message_to_freelancer?: string | null
          reason?: string | null
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_review_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_review_events_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          adjustments: Json
          approved_at: string | null
          approved_by: string | null
          base_amount: number | null
          changes_requested_at: string | null
          changes_requested_by: string | null
          created_at: string
          currency: string
          drive_file_id: string | null
          drive_file_url: string | null
          drive_filing_error: string | null
          extras: Json
          filed_to_drive_at: string | null
          founder_decision_reason: string | null
          founder_internal_notes: string | null
          fx_rate_date: string | null
          fx_rate_source: string | null
          fx_rate_to_gbp: number | null
          hourly_rate: number | null
          hours_worked: number | null
          id: string
          invoice_number: string
          invoice_type: string
          legacy_pre_approval_flow: boolean
          line_items: Json
          notes: string | null
          paid_at: string | null
          pdf_url: string | null
          period_end: string
          period_start: string
          rejected_at: string | null
          rejected_by: string | null
          sent_at: string | null
          service_adjustment_amount: number | null
          service_adjustment_reason: string | null
          status: string
          submitted_at: string | null
          total_amount: number
          total_amount_gbp: number | null
          total_override_amount: number | null
          total_override_reason: string | null
          total_override_set_at: string | null
          total_override_set_by: string | null
          user_id: string
        }
        Insert: {
          adjustments?: Json
          approved_at?: string | null
          approved_by?: string | null
          base_amount?: number | null
          changes_requested_at?: string | null
          changes_requested_by?: string | null
          created_at?: string
          currency?: string
          drive_file_id?: string | null
          drive_file_url?: string | null
          drive_filing_error?: string | null
          extras?: Json
          filed_to_drive_at?: string | null
          founder_decision_reason?: string | null
          founder_internal_notes?: string | null
          fx_rate_date?: string | null
          fx_rate_source?: string | null
          fx_rate_to_gbp?: number | null
          hourly_rate?: number | null
          hours_worked?: number | null
          id?: string
          invoice_number: string
          invoice_type?: string
          legacy_pre_approval_flow?: boolean
          line_items?: Json
          notes?: string | null
          paid_at?: string | null
          pdf_url?: string | null
          period_end: string
          period_start: string
          rejected_at?: string | null
          rejected_by?: string | null
          sent_at?: string | null
          service_adjustment_amount?: number | null
          service_adjustment_reason?: string | null
          status?: string
          submitted_at?: string | null
          total_amount: number
          total_amount_gbp?: number | null
          total_override_amount?: number | null
          total_override_reason?: string | null
          total_override_set_at?: string | null
          total_override_set_by?: string | null
          user_id: string
        }
        Update: {
          adjustments?: Json
          approved_at?: string | null
          approved_by?: string | null
          base_amount?: number | null
          changes_requested_at?: string | null
          changes_requested_by?: string | null
          created_at?: string
          currency?: string
          drive_file_id?: string | null
          drive_file_url?: string | null
          drive_filing_error?: string | null
          extras?: Json
          filed_to_drive_at?: string | null
          founder_decision_reason?: string | null
          founder_internal_notes?: string | null
          fx_rate_date?: string | null
          fx_rate_source?: string | null
          fx_rate_to_gbp?: number | null
          hourly_rate?: number | null
          hours_worked?: number | null
          id?: string
          invoice_number?: string
          invoice_type?: string
          legacy_pre_approval_flow?: boolean
          line_items?: Json
          notes?: string | null
          paid_at?: string | null
          pdf_url?: string | null
          period_end?: string
          period_start?: string
          rejected_at?: string | null
          rejected_by?: string | null
          sent_at?: string | null
          service_adjustment_amount?: number | null
          service_adjustment_reason?: string | null
          status?: string
          submitted_at?: string | null
          total_amount?: number
          total_amount_gbp?: number | null
          total_override_amount?: number | null
          total_override_reason?: string | null
          total_override_set_at?: string | null
          total_override_set_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_changes_requested_by_fkey"
            columns: ["changes_requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_rejected_by_fkey"
            columns: ["rejected_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_total_override_set_by_fkey"
            columns: ["total_override_set_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_balances: {
        Row: {
          created_at: string
          id: string
          total_days: number
          used_days: number
          user_id: string
          year: number
        }
        Insert: {
          created_at?: string
          id?: string
          total_days?: number
          used_days?: number
          user_id: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          total_days?: number
          used_days?: number
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "leave_balances_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_requests: {
        Row: {
          am_approver_id: string | null
          created_at: string
          days_count: number
          end_date: string
          founder_approver_id: string | null
          id: string
          reason: string | null
          rejection_reason: string | null
          start_date: string
          status: string
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          am_approver_id?: string | null
          created_at?: string
          days_count: number
          end_date: string
          founder_approver_id?: string | null
          id?: string
          reason?: string | null
          rejection_reason?: string | null
          start_date: string
          status?: string
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          am_approver_id?: string | null
          created_at?: string
          days_count?: number
          end_date?: string
          founder_approver_id?: string | null
          id?: string
          reason?: string | null
          rejection_reason?: string | null
          start_date?: string
          status?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_am_approver_id_fkey"
            columns: ["am_approver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_founder_approver_id_fkey"
            columns: ["founder_approver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_actions: {
        Row: {
          assignee_id: string | null
          created_at: string
          due_date: string | null
          id: string
          meeting_id: string
          status: string
          title: string
        }
        Insert: {
          assignee_id?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          meeting_id: string
          status?: string
          title: string
        }
        Update: {
          assignee_id?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          meeting_id?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_actions_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_actions_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_type_form_fields: {
        Row: {
          field_type: string
          host_user_id: string | null
          id: string
          key: string | null
          label: string
          meeting_type_id: string
          options: Json | null
          ord: number
          placeholder: string | null
          required: boolean
          show_if: Json | null
        }
        Insert: {
          field_type: string
          host_user_id?: string | null
          id?: string
          key?: string | null
          label: string
          meeting_type_id: string
          options?: Json | null
          ord: number
          placeholder?: string | null
          required?: boolean
          show_if?: Json | null
        }
        Update: {
          field_type?: string
          host_user_id?: string | null
          id?: string
          key?: string | null
          label?: string
          meeting_type_id?: string
          options?: Json | null
          ord?: number
          placeholder?: string | null
          required?: boolean
          show_if?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "meeting_type_form_fields_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meeting_type_form_fields_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_type_host_roles: {
        Row: {
          created_at: string
          host_user_ids: string[]
          meeting_type_id: string
          role: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          host_user_ids?: string[]
          meeting_type_id: string
          role: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          host_user_ids?: string[]
          meeting_type_id?: string
          role?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_type_host_roles_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
        ]
      }
      meeting_types: {
        Row: {
          allow_anonymous: boolean
          archived_at: string | null
          brand: string
          buffer_after_min: number
          buffer_before_min: number
          created_at: string
          default_description_md: string | null
          default_event_description_md: string | null
          duration_minutes: number
          exclude_from_personal_page: boolean
          id: string
          internal_bookable_by_roles: string[]
          is_internal_bookable: boolean
          is_public_facing: boolean
          max_horizon_days: number
          min_notice_minutes: number
          name: string
          require_intake_form: boolean
          restricted_to_host_user_ids: string[]
          short_label: string | null
          slug: string
          updated_at: string
        }
        Insert: {
          allow_anonymous?: boolean
          archived_at?: string | null
          brand?: string
          buffer_after_min?: number
          buffer_before_min?: number
          created_at?: string
          default_description_md?: string | null
          default_event_description_md?: string | null
          duration_minutes: number
          exclude_from_personal_page?: boolean
          id?: string
          internal_bookable_by_roles?: string[]
          is_internal_bookable?: boolean
          is_public_facing?: boolean
          max_horizon_days?: number
          min_notice_minutes?: number
          name: string
          require_intake_form?: boolean
          restricted_to_host_user_ids?: string[]
          short_label?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          allow_anonymous?: boolean
          archived_at?: string | null
          brand?: string
          buffer_after_min?: number
          buffer_before_min?: number
          created_at?: string
          default_description_md?: string | null
          default_event_description_md?: string | null
          duration_minutes?: number
          exclude_from_personal_page?: boolean
          id?: string
          internal_bookable_by_roles?: string[]
          is_internal_bookable?: boolean
          is_public_facing?: boolean
          max_horizon_days?: number
          min_notice_minutes?: number
          name?: string
          require_intake_form?: boolean
          restricted_to_host_user_ids?: string[]
          short_label?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      meetings: {
        Row: {
          ai_summary: Json | null
          ai_venue_attributed_at: string | null
          ai_venue_attribution: Json | null
          attendee_ids: string[]
          created_at: string
          created_by: string
          fathom_recording_id: string | null
          followup_email_draft: string | null
          followup_email_generated_at: string | null
          google_event_id: string | null
          ical_uid: string | null
          id: string
          is_internal: boolean
          meeting_date: string | null
          meeting_type: string
          prep_notes: string | null
          recording_url: string | null
          shared_with: string[]
          status: string
          sync_notes: string | null
          sync_source: string | null
          title: string
          transcript: string | null
          twm_call_classification: Json | null
          updated_at: string
          venue_id: string | null
        }
        Insert: {
          ai_summary?: Json | null
          ai_venue_attributed_at?: string | null
          ai_venue_attribution?: Json | null
          attendee_ids?: string[]
          created_at?: string
          created_by: string
          fathom_recording_id?: string | null
          followup_email_draft?: string | null
          followup_email_generated_at?: string | null
          google_event_id?: string | null
          ical_uid?: string | null
          id?: string
          is_internal?: boolean
          meeting_date?: string | null
          meeting_type?: string
          prep_notes?: string | null
          recording_url?: string | null
          shared_with?: string[]
          status?: string
          sync_notes?: string | null
          sync_source?: string | null
          title: string
          transcript?: string | null
          twm_call_classification?: Json | null
          updated_at?: string
          venue_id?: string | null
        }
        Update: {
          ai_summary?: Json | null
          ai_venue_attributed_at?: string | null
          ai_venue_attribution?: Json | null
          attendee_ids?: string[]
          created_at?: string
          created_by?: string
          fathom_recording_id?: string | null
          followup_email_draft?: string | null
          followup_email_generated_at?: string | null
          google_event_id?: string | null
          ical_uid?: string | null
          id?: string
          is_internal?: boolean
          meeting_date?: string | null
          meeting_type?: string
          prep_notes?: string | null
          recording_url?: string | null
          shared_with?: string[]
          status?: string
          sync_notes?: string | null
          sync_source?: string | null
          title?: string
          transcript?: string | null
          twm_call_classification?: Json | null
          updated_at?: string
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meetings_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meetings_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      notice_board: {
        Row: {
          archived: boolean | null
          archived_at: string | null
          color_index: number | null
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          pinned: boolean | null
          target_roles: string[] | null
          updated_at: string | null
        }
        Insert: {
          archived?: boolean | null
          archived_at?: string | null
          color_index?: number | null
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          pinned?: boolean | null
          target_roles?: string[] | null
          updated_at?: string | null
        }
        Update: {
          archived?: boolean | null
          archived_at?: string | null
          color_index?: number | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          pinned?: boolean | null
          target_roles?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notice_board_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notice_board_reactions: {
        Row: {
          created_at: string | null
          emoji: string
          id: string
          notice_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          emoji: string
          id?: string
          notice_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          emoji?: string
          id?: string
          notice_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notice_board_reactions_notice_id_fkey"
            columns: ["notice_id"]
            isOneToOne: false
            referencedRelation: "notice_board"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notice_board_reactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_email_attempts: {
        Row: {
          attempts: number
          created_at: string
          id: string
          last_attempted_at: string | null
          last_error: string | null
          last_response_code: number | null
          notification_id: string
          resend_id: string | null
          service: string | null
          skipped_reason: string | null
          status: string
          updated_at: string
        }
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          last_attempted_at?: string | null
          last_error?: string | null
          last_response_code?: number | null
          notification_id: string
          resend_id?: string | null
          service?: string | null
          skipped_reason?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          last_attempted_at?: string | null
          last_error?: string | null
          last_response_code?: number | null
          notification_id?: string
          resend_id?: string | null
          service?: string | null
          skipped_reason?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_email_attempts_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_role_defaults: {
        Row: {
          enabled: boolean
          id: string
          notification_type: string
          role: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          enabled?: boolean
          id?: string
          notification_type: string
          role: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          enabled?: boolean
          id?: string
          notification_type?: string
          role?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_role_defaults_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          is_read: boolean
          link: string | null
          metadata: Json | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          metadata?: Json | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          link?: string | null
          metadata?: Json | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_deliverable_templates: {
        Row: {
          conditions: Json
          created_at: string
          created_by: string | null
          deliverable_type: string
          enabled: boolean
          id: string
          key: string
          label: string
          owner_fallback_role: string | null
          owner_role: string | null
          owner_type: string
          owner_user_id: string | null
          priority: string
          sort_order: number
          stage: string
          title_custom: string | null
          title_period: string | null
          title_variant: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          conditions?: Json
          created_at?: string
          created_by?: string | null
          deliverable_type: string
          enabled?: boolean
          id?: string
          key: string
          label: string
          owner_fallback_role?: string | null
          owner_role?: string | null
          owner_type?: string
          owner_user_id?: string | null
          priority?: string
          sort_order?: number
          stage?: string
          title_custom?: string | null
          title_period?: string | null
          title_variant?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          conditions?: Json
          created_at?: string
          created_by?: string | null
          deliverable_type?: string
          enabled?: boolean
          id?: string
          key?: string
          label?: string
          owner_fallback_role?: string | null
          owner_role?: string | null
          owner_type?: string
          owner_user_id?: string | null
          priority?: string
          sort_order?: number
          stage?: string
          title_custom?: string | null
          title_period?: string | null
          title_variant?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_deliverable_templates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_deliverable_templates_owner_user_id_fkey"
            columns: ["owner_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_deliverable_templates_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_submissions: {
        Row: {
          account_manager_id: string | null
          ad_platforms: string[]
          ads_specialist_id: string | null
          avg_wedding_cost: number | null
          best_fit_couples: string | null
          biggest_challenge: string | null
          brand_primary_colour: string | null
          brand_primary_font: string | null
          brand_secondary_colour: string | null
          brand_secondary_font: string | null
          brochure_folder_url: string | null
          call_booked_at: string | null
          contact_email: string | null
          contact_phone: string | null
          content_uploaded_at: string | null
          country: string | null
          county: string | null
          created_at: string
          creative_strategist_id: string | null
          crm_name: string | null
          daily_ad_spend_budget: number | null
          directory_listings: string[]
          draft_token: string | null
          duration: Database["public"]["Enums"]["venue_duration"] | null
          email_brief_completed_at: string | null
          email_brief_generated_at: string | null
          email_brief_text: string | null
          enquiries_per_month: number | null
          expiry_date: string | null
          facebook_url: string | null
          first_name: string | null
          google_drive_folder_url: string | null
          google_maps_url: string | null
          has_crm: boolean | null
          has_logo_brand_kit: boolean | null
          has_meta_access: string | null
          has_no_social_media: boolean | null
          has_wedding_brochure: boolean | null
          has_whatsapp_business: boolean | null
          hero_images_folder_url: string | null
          id: string
          instagram_password: string | null
          instagram_url: string | null
          job_title: string | null
          journey_completed_at: string | null
          journey_stage: string | null
          last_name: string | null
          last_reminder_sent_at: string | null
          lowest_wedding_cost: number | null
          max_viewings_per_day: number | null
          meta_access_completed_at: string | null
          needs_ads: boolean | null
          needs_brand_kit: boolean | null
          needs_brochure: boolean | null
          needs_email_newsletter: boolean
          needs_landing_page: boolean
          needs_social_media_management: boolean | null
          needs_social_media_setup: boolean | null
          needs_venue_specialist: boolean | null
          needs_venueflow_build: boolean | null
          needs_website_build: boolean | null
          operations_constraints: Json
          other_marketing: string | null
          packages: Json
          portal_link_sent_at: string | null
          postcode: string | null
          preferred_viewing_days: string | null
          programme: Database["public"]["Enums"]["venue_programme"] | null
          reminder_count: number | null
          reviewed_at: string | null
          reviewed_by: string | null
          running_paid_ads: boolean | null
          solve_one_problem: string | null
          status: Database["public"]["Enums"]["submission_status"]
          street_address: string | null
          submitted_at: string | null
          target_weddings_per_year: number | null
          town_city: string | null
          updated_at: string
          venue_description: string | null
          venue_features: string[]
          venue_id: string | null
          venue_logo_url: string | null
          venue_name: string | null
          venue_specialist_id: string | null
          venue_story: string | null
          venue_style: string[] | null
          venue_tier: string | null
          venue_type: string[]
          venue_usps: string | null
          venueflow_expert_id: string | null
          viewing_advance_weeks: number | null
          viewing_availability: string | null
          viewing_buffer_minutes: number | null
          viewing_duration: number | null
          viewing_min_notice_hours: number | null
          website_url: string | null
          wedding_review_1: string | null
          wedding_review_2: string | null
          wedding_review_3: string | null
          wedding_reviews_count: string | null
          weddings_booked_next_year: number | null
          whatsapp_number: string | null
        }
        Insert: {
          account_manager_id?: string | null
          ad_platforms?: string[]
          ads_specialist_id?: string | null
          avg_wedding_cost?: number | null
          best_fit_couples?: string | null
          biggest_challenge?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          brochure_folder_url?: string | null
          call_booked_at?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_uploaded_at?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          creative_strategist_id?: string | null
          crm_name?: string | null
          daily_ad_spend_budget?: number | null
          directory_listings?: string[]
          draft_token?: string | null
          duration?: Database["public"]["Enums"]["venue_duration"] | null
          email_brief_completed_at?: string | null
          email_brief_generated_at?: string | null
          email_brief_text?: string | null
          enquiries_per_month?: number | null
          expiry_date?: string | null
          facebook_url?: string | null
          first_name?: string | null
          google_drive_folder_url?: string | null
          google_maps_url?: string | null
          has_crm?: boolean | null
          has_logo_brand_kit?: boolean | null
          has_meta_access?: string | null
          has_no_social_media?: boolean | null
          has_wedding_brochure?: boolean | null
          has_whatsapp_business?: boolean | null
          hero_images_folder_url?: string | null
          id?: string
          instagram_password?: string | null
          instagram_url?: string | null
          job_title?: string | null
          journey_completed_at?: string | null
          journey_stage?: string | null
          last_name?: string | null
          last_reminder_sent_at?: string | null
          lowest_wedding_cost?: number | null
          max_viewings_per_day?: number | null
          meta_access_completed_at?: string | null
          needs_ads?: boolean | null
          needs_brand_kit?: boolean | null
          needs_brochure?: boolean | null
          needs_email_newsletter?: boolean
          needs_landing_page?: boolean
          needs_social_media_management?: boolean | null
          needs_social_media_setup?: boolean | null
          needs_venue_specialist?: boolean | null
          needs_venueflow_build?: boolean | null
          needs_website_build?: boolean | null
          operations_constraints?: Json
          other_marketing?: string | null
          packages?: Json
          portal_link_sent_at?: string | null
          postcode?: string | null
          preferred_viewing_days?: string | null
          programme?: Database["public"]["Enums"]["venue_programme"] | null
          reminder_count?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          running_paid_ads?: boolean | null
          solve_one_problem?: string | null
          status?: Database["public"]["Enums"]["submission_status"]
          street_address?: string | null
          submitted_at?: string | null
          target_weddings_per_year?: number | null
          town_city?: string | null
          updated_at?: string
          venue_description?: string | null
          venue_features?: string[]
          venue_id?: string | null
          venue_logo_url?: string | null
          venue_name?: string | null
          venue_specialist_id?: string | null
          venue_story?: string | null
          venue_style?: string[] | null
          venue_tier?: string | null
          venue_type?: string[]
          venue_usps?: string | null
          venueflow_expert_id?: string | null
          viewing_advance_weeks?: number | null
          viewing_availability?: string | null
          viewing_buffer_minutes?: number | null
          viewing_duration?: number | null
          viewing_min_notice_hours?: number | null
          website_url?: string | null
          wedding_review_1?: string | null
          wedding_review_2?: string | null
          wedding_review_3?: string | null
          wedding_reviews_count?: string | null
          weddings_booked_next_year?: number | null
          whatsapp_number?: string | null
        }
        Update: {
          account_manager_id?: string | null
          ad_platforms?: string[]
          ads_specialist_id?: string | null
          avg_wedding_cost?: number | null
          best_fit_couples?: string | null
          biggest_challenge?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          brochure_folder_url?: string | null
          call_booked_at?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_uploaded_at?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          creative_strategist_id?: string | null
          crm_name?: string | null
          daily_ad_spend_budget?: number | null
          directory_listings?: string[]
          draft_token?: string | null
          duration?: Database["public"]["Enums"]["venue_duration"] | null
          email_brief_completed_at?: string | null
          email_brief_generated_at?: string | null
          email_brief_text?: string | null
          enquiries_per_month?: number | null
          expiry_date?: string | null
          facebook_url?: string | null
          first_name?: string | null
          google_drive_folder_url?: string | null
          google_maps_url?: string | null
          has_crm?: boolean | null
          has_logo_brand_kit?: boolean | null
          has_meta_access?: string | null
          has_no_social_media?: boolean | null
          has_wedding_brochure?: boolean | null
          has_whatsapp_business?: boolean | null
          hero_images_folder_url?: string | null
          id?: string
          instagram_password?: string | null
          instagram_url?: string | null
          job_title?: string | null
          journey_completed_at?: string | null
          journey_stage?: string | null
          last_name?: string | null
          last_reminder_sent_at?: string | null
          lowest_wedding_cost?: number | null
          max_viewings_per_day?: number | null
          meta_access_completed_at?: string | null
          needs_ads?: boolean | null
          needs_brand_kit?: boolean | null
          needs_brochure?: boolean | null
          needs_email_newsletter?: boolean
          needs_landing_page?: boolean
          needs_social_media_management?: boolean | null
          needs_social_media_setup?: boolean | null
          needs_venue_specialist?: boolean | null
          needs_venueflow_build?: boolean | null
          needs_website_build?: boolean | null
          operations_constraints?: Json
          other_marketing?: string | null
          packages?: Json
          portal_link_sent_at?: string | null
          postcode?: string | null
          preferred_viewing_days?: string | null
          programme?: Database["public"]["Enums"]["venue_programme"] | null
          reminder_count?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          running_paid_ads?: boolean | null
          solve_one_problem?: string | null
          status?: Database["public"]["Enums"]["submission_status"]
          street_address?: string | null
          submitted_at?: string | null
          target_weddings_per_year?: number | null
          town_city?: string | null
          updated_at?: string
          venue_description?: string | null
          venue_features?: string[]
          venue_id?: string | null
          venue_logo_url?: string | null
          venue_name?: string | null
          venue_specialist_id?: string | null
          venue_story?: string | null
          venue_style?: string[] | null
          venue_tier?: string | null
          venue_type?: string[]
          venue_usps?: string | null
          venueflow_expert_id?: string | null
          viewing_advance_weeks?: number | null
          viewing_availability?: string | null
          viewing_buffer_minutes?: number | null
          viewing_duration?: number | null
          viewing_min_notice_hours?: number | null
          website_url?: string | null
          wedding_review_1?: string | null
          wedding_review_2?: string | null
          wedding_review_3?: string | null
          wedding_reviews_count?: string | null
          weddings_booked_next_year?: number | null
          whatsapp_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_submissions_account_manager_id_fkey"
            columns: ["account_manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_submissions_ads_specialist_id_fkey"
            columns: ["ads_specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_submissions_creative_strategist_id_fkey"
            columns: ["creative_strategist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_submissions_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_submissions_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_submissions_venue_specialist_id_fkey"
            columns: ["venue_specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_submissions_venueflow_expert_id_fkey"
            columns: ["venueflow_expert_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_task_templates: {
        Row: {
          assignee_role: string | null
          assignee_type: string
          assignee_user_id: string | null
          blocked_note: string | null
          blocked_when: Json | null
          chat_notify_message: string | null
          chat_notify_slugs: string[] | null
          conditions: Json
          created_at: string
          created_by: string | null
          default_status: string
          description: string | null
          enabled: boolean
          id: string
          key: string
          offboarding_due_source: string | null
          priority: string
          sort_order: number
          stage: string
          subtasks: Json
          title: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          assignee_role?: string | null
          assignee_type?: string
          assignee_user_id?: string | null
          blocked_note?: string | null
          blocked_when?: Json | null
          chat_notify_message?: string | null
          chat_notify_slugs?: string[] | null
          conditions?: Json
          created_at?: string
          created_by?: string | null
          default_status?: string
          description?: string | null
          enabled?: boolean
          id?: string
          key: string
          offboarding_due_source?: string | null
          priority?: string
          sort_order?: number
          stage?: string
          subtasks?: Json
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          assignee_role?: string | null
          assignee_type?: string
          assignee_user_id?: string | null
          blocked_note?: string | null
          blocked_when?: Json | null
          chat_notify_message?: string | null
          chat_notify_slugs?: string[] | null
          conditions?: Json
          created_at?: string
          created_by?: string | null
          default_status?: string
          description?: string | null
          enabled?: boolean
          id?: string
          key?: string
          offboarding_due_source?: string | null
          priority?: string
          sort_order?: number
          stage?: string
          subtasks?: Json
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_task_templates_assignee_user_id_fkey"
            columns: ["assignee_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_task_templates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "onboarding_task_templates_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      policies: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          body_md: string
          category: string
          created_at: string
          created_by: string | null
          current_version: number
          doc_type: string
          id: string
          next_review_date: string | null
          published_at: string | null
          requires_acknowledgement: boolean
          slug: string
          sort_order: number
          status: string
          target_employment_status: string[] | null
          target_roles: string[] | null
          target_service_categories: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          body_md?: string
          category: string
          created_at?: string
          created_by?: string | null
          current_version?: number
          doc_type?: string
          id?: string
          next_review_date?: string | null
          published_at?: string | null
          requires_acknowledgement?: boolean
          slug: string
          sort_order?: number
          status?: string
          target_employment_status?: string[] | null
          target_roles?: string[] | null
          target_service_categories?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          body_md?: string
          category?: string
          created_at?: string
          created_by?: string | null
          current_version?: number
          doc_type?: string
          id?: string
          next_review_date?: string | null
          published_at?: string | null
          requires_acknowledgement?: boolean
          slug?: string
          sort_order?: number
          status?: string
          target_employment_status?: string[] | null
          target_roles?: string[] | null
          target_service_categories?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "policies_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "policies_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      policy_acknowledgements: {
        Row: {
          acknowledged_at: string
          acknowledged_via: string | null
          body_hash: string | null
          id: string
          policy_id: string
          policy_slug_at_sign: string | null
          policy_snapshot_id: string | null
          policy_title_at_sign: string | null
          policy_version: number
          signature_ip: string | null
          signature_name: string | null
          signature_user_agent: string | null
          user_id: string
          user_name_at_sign: string | null
        }
        Insert: {
          acknowledged_at?: string
          acknowledged_via?: string | null
          body_hash?: string | null
          id?: string
          policy_id: string
          policy_slug_at_sign?: string | null
          policy_snapshot_id?: string | null
          policy_title_at_sign?: string | null
          policy_version: number
          signature_ip?: string | null
          signature_name?: string | null
          signature_user_agent?: string | null
          user_id: string
          user_name_at_sign?: string | null
        }
        Update: {
          acknowledged_at?: string
          acknowledged_via?: string | null
          body_hash?: string | null
          id?: string
          policy_id?: string
          policy_slug_at_sign?: string | null
          policy_snapshot_id?: string | null
          policy_title_at_sign?: string | null
          policy_version?: number
          signature_ip?: string | null
          signature_name?: string | null
          signature_user_agent?: string | null
          user_id?: string
          user_name_at_sign?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "policy_acknowledgements_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "policy_acknowledgements_policy_snapshot_id_fkey"
            columns: ["policy_snapshot_id"]
            isOneToOne: false
            referencedRelation: "policy_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "policy_acknowledgements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      policy_versions: {
        Row: {
          change_summary: string | null
          created_at: string
          edited_by: string | null
          id: string
          policy_id: string
          snapshot: Json
          version: number
        }
        Insert: {
          change_summary?: string | null
          created_at?: string
          edited_by?: string | null
          id?: string
          policy_id: string
          snapshot: Json
          version: number
        }
        Update: {
          change_summary?: string | null
          created_at?: string
          edited_by?: string | null
          id?: string
          policy_id?: string
          snapshot?: Json
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "policy_versions_edited_by_fkey"
            columns: ["edited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "policy_versions_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policies"
            referencedColumns: ["id"]
          },
        ]
      }
      policy_views: {
        Row: {
          first_viewed_at: string
          id: string
          last_viewed_at: string
          policy_id: string
          user_id: string
          view_count: number
        }
        Insert: {
          first_viewed_at?: string
          id?: string
          last_viewed_at?: string
          policy_id: string
          user_id: string
          view_count?: number
        }
        Update: {
          first_viewed_at?: string
          id?: string
          last_viewed_at?: string
          policy_id?: string
          user_id?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "policy_views_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "policy_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_sensitive_details: {
        Row: {
          bank_details: Json | null
          created_at: string
          dpa_url: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          home_address: string | null
          id: string
          idta_url: string | null
          national_insurance_number: string | null
          p45_status: string | null
          payment_business_address: string | null
          payment_business_name: string | null
          payment_currency: string | null
          pension_contribution_percent: number | null
          pension_provider: string | null
          professional_indemnity_insurance_url: string | null
          right_to_work_evidence_url: string | null
          security_undertaking_url: string | null
          tax_code: string | null
          transition_notes: string | null
          updated_at: string
          vat_number: string | null
        }
        Insert: {
          bank_details?: Json | null
          created_at?: string
          dpa_url?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          home_address?: string | null
          id: string
          idta_url?: string | null
          national_insurance_number?: string | null
          p45_status?: string | null
          payment_business_address?: string | null
          payment_business_name?: string | null
          payment_currency?: string | null
          pension_contribution_percent?: number | null
          pension_provider?: string | null
          professional_indemnity_insurance_url?: string | null
          right_to_work_evidence_url?: string | null
          security_undertaking_url?: string | null
          tax_code?: string | null
          transition_notes?: string | null
          updated_at?: string
          vat_number?: string | null
        }
        Update: {
          bank_details?: Json | null
          created_at?: string
          dpa_url?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          home_address?: string | null
          id?: string
          idta_url?: string | null
          national_insurance_number?: string | null
          p45_status?: string | null
          payment_business_address?: string | null
          payment_business_name?: string | null
          payment_currency?: string | null
          pension_contribution_percent?: number | null
          pension_provider?: string | null
          professional_indemnity_insurance_url?: string | null
          right_to_work_evidence_url?: string | null
          security_undertaking_url?: string | null
          tax_code?: string | null
          transition_notes?: string | null
          updated_at?: string
          vat_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_sensitive_details_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_initials: string
          avatar_url: string | null
          bank_details: Json | null
          booking_page_intro_md: string | null
          booking_slug: string | null
          bookings_paused: boolean
          can_submit_invoices: boolean
          can_view_salaries: boolean
          contract_url: string | null
          created_at: string
          current_contract_id: string | null
          date_of_birth: string | null
          date_started: string | null
          department: Database["public"]["Enums"]["app_department"]
          dpa_signed_at: string | null
          dpa_url: string | null
          email_notifications_enabled: boolean
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          employment_status: Database["public"]["Enums"]["employment_status"]
          exclude_from_reviews: boolean
          expects_monthly_invoice: boolean
          first_login_at: string | null
          first_week_plan_md: string | null
          freelancer_country: string | null
          goals_30: string | null
          goals_60: string | null
          goals_90: string | null
          handbook_last_viewed_at: string | null
          home_address: string | null
          hourly_rate: number | null
          id: string
          idta_required: boolean | null
          idta_signed_at: string | null
          idta_url: string | null
          idta_version: string | null
          insurance_required: boolean | null
          is_active: boolean
          is_manager: boolean
          is_onboarding_manager: boolean
          is_vf2_team: boolean
          job_title: string | null
          last_seen_at: string | null
          location_label: string | null
          location_lat: number | null
          location_lng: number | null
          manager_id: string | null
          name: string
          national_insurance_number: string | null
          nickname: string | null
          notice_board_last_viewed_at: string | null
          onboarded_at: string | null
          onboarding_setup_completed_at: string | null
          onboarding_status: string | null
          p45_status: string | null
          password_set_at: string | null
          payment_business_address: string | null
          payment_business_name: string | null
          payment_currency: string | null
          pension_assessed_at: string | null
          pension_contribution_percent: number | null
          pension_provider: string | null
          pension_status: string | null
          previous_engagement_status: string | null
          primary_work_country: string | null
          probation_end_date: string | null
          professional_indemnity_insurance_expires_at: string | null
          professional_indemnity_insurance_url: string | null
          recognitions_last_viewed_at: string | null
          right_to_work_evidence_url: string | null
          right_to_work_required: boolean | null
          right_to_work_verified_at: string | null
          role: Database["public"]["Enums"]["app_role"]
          salary_amount: number | null
          salary_currency: string | null
          scheduler_capacity_config: Json
          scheduling_enabled: boolean
          security_undertaking_signed_at: string | null
          security_undertaking_url: string | null
          sees_all_venues: boolean
          service_category:
            | Database["public"]["Enums"]["service_category"]
            | null
          services_agreement_signed_at: string | null
          substitution_process_acknowledged_at: string | null
          tax_code: string | null
          tax_residence_country: string | null
          team_onboarding_submission_id: string | null
          timezone: string
          transition_notes: string | null
          updated_at: string
          vat_number: string | null
          vat_registered: boolean | null
          weekly_hours: number | null
          welcome_completed_at: string | null
          welcome_step: number
          welcome_token: string | null
        }
        Insert: {
          avatar_initials?: string
          avatar_url?: string | null
          bank_details?: Json | null
          booking_page_intro_md?: string | null
          booking_slug?: string | null
          bookings_paused?: boolean
          can_submit_invoices?: boolean
          can_view_salaries?: boolean
          contract_url?: string | null
          created_at?: string
          current_contract_id?: string | null
          date_of_birth?: string | null
          date_started?: string | null
          department?: Database["public"]["Enums"]["app_department"]
          dpa_signed_at?: string | null
          dpa_url?: string | null
          email_notifications_enabled?: boolean
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          employment_status?: Database["public"]["Enums"]["employment_status"]
          exclude_from_reviews?: boolean
          expects_monthly_invoice?: boolean
          first_login_at?: string | null
          first_week_plan_md?: string | null
          freelancer_country?: string | null
          goals_30?: string | null
          goals_60?: string | null
          goals_90?: string | null
          handbook_last_viewed_at?: string | null
          home_address?: string | null
          hourly_rate?: number | null
          id: string
          idta_required?: boolean | null
          idta_signed_at?: string | null
          idta_url?: string | null
          idta_version?: string | null
          insurance_required?: boolean | null
          is_active?: boolean
          is_manager?: boolean
          is_onboarding_manager?: boolean
          is_vf2_team?: boolean
          job_title?: string | null
          last_seen_at?: string | null
          location_label?: string | null
          location_lat?: number | null
          location_lng?: number | null
          manager_id?: string | null
          name: string
          national_insurance_number?: string | null
          nickname?: string | null
          notice_board_last_viewed_at?: string | null
          onboarded_at?: string | null
          onboarding_setup_completed_at?: string | null
          onboarding_status?: string | null
          p45_status?: string | null
          password_set_at?: string | null
          payment_business_address?: string | null
          payment_business_name?: string | null
          payment_currency?: string | null
          pension_assessed_at?: string | null
          pension_contribution_percent?: number | null
          pension_provider?: string | null
          pension_status?: string | null
          previous_engagement_status?: string | null
          primary_work_country?: string | null
          probation_end_date?: string | null
          professional_indemnity_insurance_expires_at?: string | null
          professional_indemnity_insurance_url?: string | null
          recognitions_last_viewed_at?: string | null
          right_to_work_evidence_url?: string | null
          right_to_work_required?: boolean | null
          right_to_work_verified_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          salary_amount?: number | null
          salary_currency?: string | null
          scheduler_capacity_config?: Json
          scheduling_enabled?: boolean
          security_undertaking_signed_at?: string | null
          security_undertaking_url?: string | null
          sees_all_venues?: boolean
          service_category?:
            | Database["public"]["Enums"]["service_category"]
            | null
          services_agreement_signed_at?: string | null
          substitution_process_acknowledged_at?: string | null
          tax_code?: string | null
          tax_residence_country?: string | null
          team_onboarding_submission_id?: string | null
          timezone?: string
          transition_notes?: string | null
          updated_at?: string
          vat_number?: string | null
          vat_registered?: boolean | null
          weekly_hours?: number | null
          welcome_completed_at?: string | null
          welcome_step?: number
          welcome_token?: string | null
        }
        Update: {
          avatar_initials?: string
          avatar_url?: string | null
          bank_details?: Json | null
          booking_page_intro_md?: string | null
          booking_slug?: string | null
          bookings_paused?: boolean
          can_submit_invoices?: boolean
          can_view_salaries?: boolean
          contract_url?: string | null
          created_at?: string
          current_contract_id?: string | null
          date_of_birth?: string | null
          date_started?: string | null
          department?: Database["public"]["Enums"]["app_department"]
          dpa_signed_at?: string | null
          dpa_url?: string | null
          email_notifications_enabled?: boolean
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          employment_status?: Database["public"]["Enums"]["employment_status"]
          exclude_from_reviews?: boolean
          expects_monthly_invoice?: boolean
          first_login_at?: string | null
          first_week_plan_md?: string | null
          freelancer_country?: string | null
          goals_30?: string | null
          goals_60?: string | null
          goals_90?: string | null
          handbook_last_viewed_at?: string | null
          home_address?: string | null
          hourly_rate?: number | null
          id?: string
          idta_required?: boolean | null
          idta_signed_at?: string | null
          idta_url?: string | null
          idta_version?: string | null
          insurance_required?: boolean | null
          is_active?: boolean
          is_manager?: boolean
          is_onboarding_manager?: boolean
          is_vf2_team?: boolean
          job_title?: string | null
          last_seen_at?: string | null
          location_label?: string | null
          location_lat?: number | null
          location_lng?: number | null
          manager_id?: string | null
          name?: string
          national_insurance_number?: string | null
          nickname?: string | null
          notice_board_last_viewed_at?: string | null
          onboarded_at?: string | null
          onboarding_setup_completed_at?: string | null
          onboarding_status?: string | null
          p45_status?: string | null
          password_set_at?: string | null
          payment_business_address?: string | null
          payment_business_name?: string | null
          payment_currency?: string | null
          pension_assessed_at?: string | null
          pension_contribution_percent?: number | null
          pension_provider?: string | null
          pension_status?: string | null
          previous_engagement_status?: string | null
          primary_work_country?: string | null
          probation_end_date?: string | null
          professional_indemnity_insurance_expires_at?: string | null
          professional_indemnity_insurance_url?: string | null
          recognitions_last_viewed_at?: string | null
          right_to_work_evidence_url?: string | null
          right_to_work_required?: boolean | null
          right_to_work_verified_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          salary_amount?: number | null
          salary_currency?: string | null
          scheduler_capacity_config?: Json
          scheduling_enabled?: boolean
          security_undertaking_signed_at?: string | null
          security_undertaking_url?: string | null
          sees_all_venues?: boolean
          service_category?:
            | Database["public"]["Enums"]["service_category"]
            | null
          services_agreement_signed_at?: string | null
          substitution_process_acknowledged_at?: string | null
          tax_code?: string | null
          tax_residence_country?: string | null
          team_onboarding_submission_id?: string | null
          timezone?: string
          transition_notes?: string | null
          updated_at?: string
          vat_number?: string | null
          vat_registered?: boolean | null
          weekly_hours?: number | null
          welcome_completed_at?: string | null
          welcome_step?: number
          welcome_token?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_current_contract_id_fkey"
            columns: ["current_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_team_onboarding_submission_id_fkey"
            columns: ["team_onboarding_submission_id"]
            isOneToOne: false
            referencedRelation: "team_onboarding_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limit_buckets: {
        Row: {
          count: number
          key: string
          updated_at: string
          window_start: string
        }
        Insert: {
          count?: number
          key: string
          updated_at?: string
          window_start?: string
        }
        Update: {
          count?: number
          key?: string
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      review_assignments: {
        Row: {
          id: string
          reviewee_id: string
          reviewer_id: string
        }
        Insert: {
          id?: string
          reviewee_id: string
          reviewer_id: string
        }
        Update: {
          id?: string
          reviewee_id?: string
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "review_assignments_reviewee_id_fkey"
            columns: ["reviewee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "review_assignments_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      review_cycles: {
        Row: {
          created_at: string
          due_date: string
          end_date: string
          id: string
          name: string
          start_date: string
          status: string
        }
        Insert: {
          created_at?: string
          due_date: string
          end_date: string
          id: string
          name: string
          start_date: string
          status?: string
        }
        Update: {
          created_at?: string
          due_date?: string
          end_date?: string
          id?: string
          name?: string
          start_date?: string
          status?: string
        }
        Relationships: []
      }
      review_dismissals: {
        Row: {
          created_at: string
          created_by: string | null
          cycle_id: string
          employee_id: string
          id: string
          reason: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          cycle_id: string
          employee_id: string
          id?: string
          reason?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          cycle_id?: string
          employee_id?: string
          id?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "review_dismissals_cycle_id_fkey"
            columns: ["cycle_id"]
            isOneToOne: false
            referencedRelation: "review_cycles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "review_dismissals_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "review_dismissals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      review_submissions: {
        Row: {
          biggest_strength: string
          category_scores: Json
          created_at: string
          cycle_id: string
          employee_id: string
          examples: string
          general_comments: string
          id: string
          is_repeated_issue: boolean | null
          main_focus_area: string
          reviewer_id: string
          severity_level: string | null
          standout_work: string
          status: string
          support_needed: string
          tags: string[]
          type: string
          updated_at: string
        }
        Insert: {
          biggest_strength?: string
          category_scores?: Json
          created_at?: string
          cycle_id: string
          employee_id: string
          examples?: string
          general_comments?: string
          id: string
          is_repeated_issue?: boolean | null
          main_focus_area?: string
          reviewer_id: string
          severity_level?: string | null
          standout_work?: string
          status?: string
          support_needed?: string
          tags?: string[]
          type: string
          updated_at?: string
        }
        Update: {
          biggest_strength?: string
          category_scores?: Json
          created_at?: string
          cycle_id?: string
          employee_id?: string
          examples?: string
          general_comments?: string
          id?: string
          is_repeated_issue?: boolean | null
          main_focus_area?: string
          reviewer_id?: string
          severity_level?: string | null
          standout_work?: string
          status?: string
          support_needed?: string
          tags?: string[]
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      roadmap_workspace_notes: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          id: string
          is_internal: boolean
          kind: Database["public"]["Enums"]["roadmap_note_kind"]
          section_key: Database["public"]["Enums"]["roadmap_section_key"] | null
          task_id: string | null
          workspace_id: string
        }
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          id?: string
          is_internal?: boolean
          kind?: Database["public"]["Enums"]["roadmap_note_kind"]
          section_key?:
            | Database["public"]["Enums"]["roadmap_section_key"]
            | null
          task_id?: string | null
          workspace_id: string
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          id?: string
          is_internal?: boolean
          kind?: Database["public"]["Enums"]["roadmap_note_kind"]
          section_key?:
            | Database["public"]["Enums"]["roadmap_section_key"]
            | null
          task_id?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_workspace_notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspace_notes_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "venue_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspace_notes_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "roadmap_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_workspace_promise_links: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note_id: string | null
          rationale: string | null
          section_key: Database["public"]["Enums"]["roadmap_section_key"] | null
          status: string
          surface_publicly: boolean
          update_id: string
          updated_at: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note_id?: string | null
          rationale?: string | null
          section_key?:
            | Database["public"]["Enums"]["roadmap_section_key"]
            | null
          status?: string
          surface_publicly?: boolean
          update_id: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note_id?: string | null
          rationale?: string | null
          section_key?:
            | Database["public"]["Enums"]["roadmap_section_key"]
            | null
          status?: string
          surface_publicly?: boolean
          update_id?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_workspace_promise_links_note_id_fkey"
            columns: ["note_id"]
            isOneToOne: false
            referencedRelation: "roadmap_workspace_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspace_promise_links_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "roadmap_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_workspace_sections: {
        Row: {
          confirmed_at: string | null
          confirmed_by: string | null
          content: Json
          created_at: string
          data_status: Database["public"]["Enums"]["roadmap_section_data_status"]
          id: string
          order_index: number
          prefill_source: Json
          prep_notes: string | null
          prep_prompts: Json
          section_key: Database["public"]["Enums"]["roadmap_section_key"]
          updated_at: string
          updated_by: string | null
          visibility: Database["public"]["Enums"]["roadmap_section_visibility"]
          workspace_id: string
        }
        Insert: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          content?: Json
          created_at?: string
          data_status?: Database["public"]["Enums"]["roadmap_section_data_status"]
          id?: string
          order_index: number
          prefill_source?: Json
          prep_notes?: string | null
          prep_prompts?: Json
          section_key: Database["public"]["Enums"]["roadmap_section_key"]
          updated_at?: string
          updated_by?: string | null
          visibility?: Database["public"]["Enums"]["roadmap_section_visibility"]
          workspace_id: string
        }
        Update: {
          confirmed_at?: string | null
          confirmed_by?: string | null
          content?: Json
          created_at?: string
          data_status?: Database["public"]["Enums"]["roadmap_section_data_status"]
          id?: string
          order_index?: number
          prefill_source?: Json
          prep_notes?: string | null
          prep_prompts?: Json
          section_key?: Database["public"]["Enums"]["roadmap_section_key"]
          updated_at?: string
          updated_by?: string | null
          visibility?: Database["public"]["Enums"]["roadmap_section_visibility"]
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_workspace_sections_confirmed_by_fkey"
            columns: ["confirmed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspace_sections_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspace_sections_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "roadmap_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_workspaces: {
        Row: {
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          id: string
          lock_version: number
          meeting_id: string | null
          public_token: string | null
          published_at: string | null
          published_by: string | null
          revoked_at: string | null
          revoked_by: string | null
          share_status: Database["public"]["Enums"]["roadmap_share_status"]
          source_forecast_id: string | null
          source_submission_id: string | null
          status: Database["public"]["Enums"]["roadmap_workspace_status"]
          summary: string | null
          title: string | null
          updated_at: string
          venue_id: string
        }
        Insert: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          lock_version?: number
          meeting_id?: string | null
          public_token?: string | null
          published_at?: string | null
          published_by?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          share_status?: Database["public"]["Enums"]["roadmap_share_status"]
          source_forecast_id?: string | null
          source_submission_id?: string | null
          status?: Database["public"]["Enums"]["roadmap_workspace_status"]
          summary?: string | null
          title?: string | null
          updated_at?: string
          venue_id: string
        }
        Update: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          lock_version?: number
          meeting_id?: string | null
          public_token?: string | null
          published_at?: string | null
          published_by?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          share_status?: Database["public"]["Enums"]["roadmap_share_status"]
          source_forecast_id?: string | null
          source_submission_id?: string | null
          status?: Database["public"]["Enums"]["roadmap_workspace_status"]
          summary?: string | null
          title?: string | null
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_workspaces_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspaces_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspaces_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspaces_published_by_fkey"
            columns: ["published_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspaces_revoked_by_fkey"
            columns: ["revoked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspaces_source_submission_id_fkey"
            columns: ["source_submission_id"]
            isOneToOne: false
            referencedRelation: "onboarding_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roadmap_workspaces_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      role_onboarding_config: {
        Row: {
          created_at: string
          notes: string | null
          role: string
          services_description_md: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          notes?: string | null
          role: string
          services_description_md?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          notes?: string | null
          role?: string
          services_description_md?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "role_onboarding_config_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      shout_out_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          shoutout_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          emoji?: string
          id?: string
          shoutout_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          shoutout_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shout_out_reactions_shoutout_id_fkey"
            columns: ["shoutout_id"]
            isOneToOne: false
            referencedRelation: "shoutouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shout_out_reactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      shoutouts: {
        Row: {
          content_plan_id: string | null
          content_plan_post_id: string | null
          created_at: string
          emoji: string
          example_file_name: string | null
          example_file_url: string | null
          example_url: string | null
          from_client_email: string | null
          from_client_name: string | null
          from_user_id: string | null
          id: string
          message: string
          source: string
          to_user_id: string
          venue_id: string | null
        }
        Insert: {
          content_plan_id?: string | null
          content_plan_post_id?: string | null
          created_at?: string
          emoji?: string
          example_file_name?: string | null
          example_file_url?: string | null
          example_url?: string | null
          from_client_email?: string | null
          from_client_name?: string | null
          from_user_id?: string | null
          id?: string
          message: string
          source?: string
          to_user_id: string
          venue_id?: string | null
        }
        Update: {
          content_plan_id?: string | null
          content_plan_post_id?: string | null
          created_at?: string
          emoji?: string
          example_file_name?: string | null
          example_file_url?: string | null
          example_url?: string | null
          from_client_email?: string | null
          from_client_name?: string | null
          from_user_id?: string | null
          id?: string
          message?: string
          source?: string
          to_user_id?: string
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shoutouts_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plan_metrics"
            referencedColumns: ["plan_id"]
          },
          {
            foreignKeyName: "shoutouts_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "content_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoutouts_content_plan_id_fkey"
            columns: ["content_plan_id"]
            isOneToOne: false
            referencedRelation: "internal_rejection_label_events"
            referencedColumns: ["content_plan_id"]
          },
          {
            foreignKeyName: "shoutouts_content_plan_post_id_fkey"
            columns: ["content_plan_post_id"]
            isOneToOne: false
            referencedRelation: "content_plan_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoutouts_from_user_id_fkey"
            columns: ["from_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoutouts_to_user_id_fkey"
            columns: ["to_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoutouts_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      slot_holds: {
        Row: {
          created_at: string
          expires_at: string
          hold_token: string
          host_user_id: string
          id: string
          meeting_type_id: string
          slot_end: string
          slot_start: string
        }
        Insert: {
          created_at?: string
          expires_at: string
          hold_token: string
          host_user_id: string
          id?: string
          meeting_type_id: string
          slot_end: string
          slot_start: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          hold_token?: string
          host_user_id?: string
          id?: string
          meeting_type_id?: string
          slot_end?: string
          slot_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "slot_holds_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "slot_holds_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
        ]
      }
      support_digest_runs: {
        Row: {
          delivered_to: string[]
          delivery_error: string | null
          id: string
          kind: string
          payload: Json
          period_end: string | null
          period_start: string | null
          ran_at: string
        }
        Insert: {
          delivered_to?: string[]
          delivery_error?: string | null
          id?: string
          kind: string
          payload: Json
          period_end?: string | null
          period_start?: string | null
          ran_at?: string
        }
        Update: {
          delivered_to?: string[]
          delivery_error?: string | null
          id?: string
          kind?: string
          payload?: Json
          period_end?: string | null
          period_start?: string | null
          ran_at?: string
        }
        Relationships: []
      }
      support_escalations: {
        Row: {
          closed_at: string | null
          closed_by: string | null
          created_at: string
          created_by: string | null
          deliverable_id: string | null
          escalated_to: string | null
          id: string
          kind: string
          reason: string | null
          resolution_note: string | null
          status: string
          task_id: string | null
          ticket_id: string | null
          venue_id: string | null
        }
        Insert: {
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          created_by?: string | null
          deliverable_id?: string | null
          escalated_to?: string | null
          id?: string
          kind: string
          reason?: string | null
          resolution_note?: string | null
          status?: string
          task_id?: string | null
          ticket_id?: string | null
          venue_id?: string | null
        }
        Update: {
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string
          created_by?: string | null
          deliverable_id?: string | null
          escalated_to?: string | null
          id?: string
          kind?: string
          reason?: string | null
          resolution_note?: string | null
          status?: string
          task_id?: string | null
          ticket_id?: string | null
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_escalations_closed_by_fkey"
            columns: ["closed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_escalations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_escalations_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_escalations_escalated_to_fkey"
            columns: ["escalated_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_escalations_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "venue_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_escalations_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_escalations_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      support_ticket_tag_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          tag_id: string
          ticket_id: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          tag_id: string
          ticket_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          tag_id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_tag_assignments_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "support_ticket_tags"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_ticket_tag_assignments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_ticket_tags: {
        Row: {
          archived_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          name: string
          slug: string
        }
        Insert: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          slug: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          assigned_at: string | null
          auto_close_at: string | null
          awaiting_customer_response: boolean
          category: string | null
          closed_at: string | null
          closed_reason: string | null
          component: string | null
          created_at: string
          current_owner_id: string | null
          description: string
          escalation_flag: boolean
          escalation_target_id: string | null
          feedback_requested_at: string | null
          feedback_score: number | null
          feedback_token: string | null
          first_response_at: string | null
          gmail_thread_id: string | null
          id: string
          last_agent_reply_at: string | null
          last_assigned_by: string | null
          last_customer_reply_at: string | null
          last_outbound_rfc_message_id: string | null
          lead_name: string | null
          manually_matched_by: string | null
          priority: string
          queue: string
          reopened_count: number
          request_subcategory: string | null
          request_type: string
          requester_email: string
          requester_name: string
          resolution_fix_applied: string | null
          resolution_prior_ticket_id: string | null
          resolution_recurrence: string | null
          resolution_root_cause: string | null
          resolution_self_serve: boolean | null
          resolution_severity: string | null
          resolution_sop_gap: boolean | null
          resolved_by: string | null
          solved_at: string | null
          status: string
          summary: string
          ticket_ref: number
          updated_at: string
          venue_id: string | null
          venue_match_status: string
          venue_name_submitted: string
        }
        Insert: {
          assigned_at?: string | null
          auto_close_at?: string | null
          awaiting_customer_response?: boolean
          category?: string | null
          closed_at?: string | null
          closed_reason?: string | null
          component?: string | null
          created_at?: string
          current_owner_id?: string | null
          description: string
          escalation_flag?: boolean
          escalation_target_id?: string | null
          feedback_requested_at?: string | null
          feedback_score?: number | null
          feedback_token?: string | null
          first_response_at?: string | null
          gmail_thread_id?: string | null
          id?: string
          last_agent_reply_at?: string | null
          last_assigned_by?: string | null
          last_customer_reply_at?: string | null
          last_outbound_rfc_message_id?: string | null
          lead_name?: string | null
          manually_matched_by?: string | null
          priority?: string
          queue?: string
          reopened_count?: number
          request_subcategory?: string | null
          request_type: string
          requester_email: string
          requester_name: string
          resolution_fix_applied?: string | null
          resolution_prior_ticket_id?: string | null
          resolution_recurrence?: string | null
          resolution_root_cause?: string | null
          resolution_self_serve?: boolean | null
          resolution_severity?: string | null
          resolution_sop_gap?: boolean | null
          resolved_by?: string | null
          solved_at?: string | null
          status?: string
          summary: string
          ticket_ref?: number
          updated_at?: string
          venue_id?: string | null
          venue_match_status?: string
          venue_name_submitted: string
        }
        Update: {
          assigned_at?: string | null
          auto_close_at?: string | null
          awaiting_customer_response?: boolean
          category?: string | null
          closed_at?: string | null
          closed_reason?: string | null
          component?: string | null
          created_at?: string
          current_owner_id?: string | null
          description?: string
          escalation_flag?: boolean
          escalation_target_id?: string | null
          feedback_requested_at?: string | null
          feedback_score?: number | null
          feedback_token?: string | null
          first_response_at?: string | null
          gmail_thread_id?: string | null
          id?: string
          last_agent_reply_at?: string | null
          last_assigned_by?: string | null
          last_customer_reply_at?: string | null
          last_outbound_rfc_message_id?: string | null
          lead_name?: string | null
          manually_matched_by?: string | null
          priority?: string
          queue?: string
          reopened_count?: number
          request_subcategory?: string | null
          request_type?: string
          requester_email?: string
          requester_name?: string
          resolution_fix_applied?: string | null
          resolution_prior_ticket_id?: string | null
          resolution_recurrence?: string | null
          resolution_root_cause?: string | null
          resolution_self_serve?: boolean | null
          resolution_severity?: string | null
          resolution_sop_gap?: boolean | null
          resolved_by?: string | null
          solved_at?: string | null
          status?: string
          summary?: string
          ticket_ref?: number
          updated_at?: string
          venue_id?: string | null
          venue_match_status?: string
          venue_name_submitted?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_current_owner_id_fkey"
            columns: ["current_owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_escalation_target_id_fkey"
            columns: ["escalation_target_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_manually_matched_by_fkey"
            columns: ["manually_matched_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_resolution_prior_ticket_id_fkey"
            columns: ["resolution_prior_ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          key: string
          updated_at: string | null
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string | null
          value?: Json
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: Json
        }
        Relationships: []
      }
      task_comment_views: {
        Row: {
          last_viewed_at: string
          task_id: string
          user_id: string
        }
        Insert: {
          last_viewed_at?: string
          task_id: string
          user_id: string
        }
        Update: {
          last_viewed_at?: string
          task_id?: string
          user_id?: string
        }
        Relationships: []
      }
      task_template_attachments: {
        Row: {
          caption: string | null
          created_at: string
          deleted_at: string | null
          deliverable_template_id: string | null
          file_name: string
          file_path: string
          file_size: number
          file_url: string
          id: string
          is_required: boolean
          mime_type: string
          sort_order: number
          task_template_id: string | null
          title: string | null
          updated_at: string
          uploaded_by: string | null
          visibility: string
        }
        Insert: {
          caption?: string | null
          created_at?: string
          deleted_at?: string | null
          deliverable_template_id?: string | null
          file_name: string
          file_path: string
          file_size?: number
          file_url: string
          id?: string
          is_required?: boolean
          mime_type?: string
          sort_order?: number
          task_template_id?: string | null
          title?: string | null
          updated_at?: string
          uploaded_by?: string | null
          visibility?: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          deleted_at?: string | null
          deliverable_template_id?: string | null
          file_name?: string
          file_path?: string
          file_size?: number
          file_url?: string
          id?: string
          is_required?: boolean
          mime_type?: string
          sort_order?: number
          task_template_id?: string | null
          title?: string | null
          updated_at?: string
          uploaded_by?: string | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_template_attachments_deliverable_template_id_fkey"
            columns: ["deliverable_template_id"]
            isOneToOne: false
            referencedRelation: "onboarding_deliverable_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_template_attachments_task_template_id_fkey"
            columns: ["task_template_id"]
            isOneToOne: false
            referencedRelation: "onboarding_task_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_template_attachments_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_documents: {
        Row: {
          created_at: string
          doc_type: string
          expires_at: string | null
          file_mime: string | null
          file_name: string
          file_path: string
          file_size_bytes: number | null
          id: string
          issued_at: string | null
          notes: string | null
          profile_id: string
          title: string
          updated_at: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          doc_type: string
          expires_at?: string | null
          file_mime?: string | null
          file_name: string
          file_path: string
          file_size_bytes?: number | null
          id?: string
          issued_at?: string | null
          notes?: string | null
          profile_id: string
          title: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          doc_type?: string
          expires_at?: string | null
          file_mime?: string | null
          file_name?: string
          file_path?: string
          file_size_bytes?: number | null
          id?: string
          issued_at?: string | null
          notes?: string | null
          profile_id?: string
          title?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_documents_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_meeting_finder_searches: {
        Row: {
          created_at: string
          created_booking_id: string | null
          date_range_end: string
          date_range_start: string
          duration_minutes: number
          id: string
          initiator_user_id: string
          participant_user_ids: string[]
          selected_slot_start: string | null
        }
        Insert: {
          created_at?: string
          created_booking_id?: string | null
          date_range_end: string
          date_range_start: string
          duration_minutes: number
          id?: string
          initiator_user_id: string
          participant_user_ids: string[]
          selected_slot_start?: string | null
        }
        Update: {
          created_at?: string
          created_booking_id?: string | null
          date_range_end?: string
          date_range_start?: string
          duration_minutes?: number
          id?: string
          initiator_user_id?: string
          participant_user_ids?: string[]
          selected_slot_start?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_meeting_finder_searches_created_booking_id_fkey"
            columns: ["created_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_meeting_finder_searches_created_booking_id_fkey"
            columns: ["created_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_bookings_for_me"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_meeting_finder_searches_created_booking_id_fkey"
            columns: ["created_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_my_upcoming_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_meeting_finder_searches_initiator_user_id_fkey"
            columns: ["initiator_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_messages: {
        Row: {
          body: string
          context_id: string | null
          context_label: string | null
          context_type: string | null
          created_at: string
          id: string
          recipient_ids: string[]
          sender_id: string
        }
        Insert: {
          body: string
          context_id?: string | null
          context_label?: string | null
          context_type?: string | null
          created_at?: string
          id?: string
          recipient_ids: string[]
          sender_id: string
        }
        Update: {
          body?: string
          context_id?: string | null
          context_label?: string | null
          context_type?: string | null
          created_at?: string
          id?: string
          recipient_ids?: string[]
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_onboarding_submissions: {
        Row: {
          activated_at: string | null
          base_rate_amount: number | null
          base_rate_currency: string | null
          base_rate_period: string | null
          bonus_paragraph_md: string | null
          client_signatory_name: string
          client_signatory_title: string
          contract_draft_md: string | null
          contract_id: string | null
          contract_template_id: string | null
          contract_template_version: number | null
          created_at: string
          created_by: string | null
          department: string | null
          employment_type: string
          hire_country: string | null
          hire_email: string
          hire_name: string
          hire_timezone: string | null
          hourly_rate: number | null
          id: string
          is_resign: boolean
          manager_id: string | null
          notes: string | null
          notice_period_days: number | null
          probation_end_date: string | null
          profile_id: string | null
          reviewer_id: string | null
          role: string
          sent_at: string | null
          services_description_md: string | null
          signed_at: string | null
          start_date: string | null
          status: string
          supersedes_contract_id: string | null
          updated_at: string
          weekly_hours: number | null
          welcome_token: string
          welcome_token_expires_at: string | null
          withdrawn_at: string | null
        }
        Insert: {
          activated_at?: string | null
          base_rate_amount?: number | null
          base_rate_currency?: string | null
          base_rate_period?: string | null
          bonus_paragraph_md?: string | null
          client_signatory_name?: string
          client_signatory_title?: string
          contract_draft_md?: string | null
          contract_id?: string | null
          contract_template_id?: string | null
          contract_template_version?: number | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          employment_type?: string
          hire_country?: string | null
          hire_email: string
          hire_name: string
          hire_timezone?: string | null
          hourly_rate?: number | null
          id?: string
          is_resign?: boolean
          manager_id?: string | null
          notes?: string | null
          notice_period_days?: number | null
          probation_end_date?: string | null
          profile_id?: string | null
          reviewer_id?: string | null
          role: string
          sent_at?: string | null
          services_description_md?: string | null
          signed_at?: string | null
          start_date?: string | null
          status?: string
          supersedes_contract_id?: string | null
          updated_at?: string
          weekly_hours?: number | null
          welcome_token?: string
          welcome_token_expires_at?: string | null
          withdrawn_at?: string | null
        }
        Update: {
          activated_at?: string | null
          base_rate_amount?: number | null
          base_rate_currency?: string | null
          base_rate_period?: string | null
          bonus_paragraph_md?: string | null
          client_signatory_name?: string
          client_signatory_title?: string
          contract_draft_md?: string | null
          contract_id?: string | null
          contract_template_id?: string | null
          contract_template_version?: number | null
          created_at?: string
          created_by?: string | null
          department?: string | null
          employment_type?: string
          hire_country?: string | null
          hire_email?: string
          hire_name?: string
          hire_timezone?: string | null
          hourly_rate?: number | null
          id?: string
          is_resign?: boolean
          manager_id?: string | null
          notes?: string | null
          notice_period_days?: number | null
          probation_end_date?: string | null
          profile_id?: string | null
          reviewer_id?: string | null
          role?: string
          sent_at?: string | null
          services_description_md?: string | null
          signed_at?: string | null
          start_date?: string | null
          status?: string
          supersedes_contract_id?: string | null
          updated_at?: string
          weekly_hours?: number | null
          welcome_token?: string
          welcome_token_expires_at?: string | null
          withdrawn_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_onboarding_submissions_contract_template_id_fkey"
            columns: ["contract_template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_onboarding_submissions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_onboarding_submissions_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_onboarding_submissions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_onboarding_submissions_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_onboarding_submissions_supersedes_contract_id_fkey"
            columns: ["supersedes_contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tos_contract_fk"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_assignees: {
        Row: {
          assigned_at: string
          id: string
          ticket_id: string
          user_id: string
        }
        Insert: {
          assigned_at?: string
          id?: string
          ticket_id: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          id?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_assignees_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_assignees_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          message_id: string | null
          ticket_id: string
          uploaded_by_id: string | null
          uploaded_by_name: string | null
        }
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          message_id?: string | null
          ticket_id: string
          uploaded_by_id?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          message_id?: string | null
          ticket_id?: string
          uploaded_by_id?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "ticket_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_attachments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_attachments_uploaded_by_id_fkey"
            columns: ["uploaded_by_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_feedback: {
        Row: {
          client_email: string | null
          comment: string | null
          feedback_token: string
          id: string
          score: number
          submitted_at: string | null
          ticket_id: string | null
        }
        Insert: {
          client_email?: string | null
          comment?: string | null
          feedback_token: string
          id?: string
          score: number
          submitted_at?: string | null
          ticket_id?: string | null
        }
        Update: {
          client_email?: string | null
          comment?: string | null
          feedback_token?: string
          id?: string
          score?: number
          submitted_at?: string | null
          ticket_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ticket_feedback_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_messages: {
        Row: {
          author_id: string | null
          author_name: string | null
          content: string | null
          created_at: string
          id: string
          is_internal: boolean
          mentioned_user_ids: string[] | null
          message_type: string
          metadata: Json | null
          ticket_id: string
        }
        Insert: {
          author_id?: string | null
          author_name?: string | null
          content?: string | null
          created_at?: string
          id?: string
          is_internal?: boolean
          mentioned_user_ids?: string[] | null
          message_type: string
          metadata?: Json | null
          ticket_id: string
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          content?: string | null
          created_at?: string
          id?: string
          is_internal?: boolean
          mentioned_user_ids?: string[] | null
          message_type?: string
          metadata?: Json | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      time_sessions: {
        Row: {
          check_date: string
          clock_in_at: string
          clock_out_at: string | null
          created_at: string
          id: string
          is_overtime: boolean
          notes: string | null
          user_id: string
        }
        Insert: {
          check_date: string
          clock_in_at: string
          clock_out_at?: string | null
          created_at?: string
          id?: string
          is_overtime?: boolean
          notes?: string | null
          user_id: string
        }
        Update: {
          check_date?: string
          clock_in_at?: string
          clock_out_at?: string | null
          created_at?: string
          id?: string
          is_overtime?: boolean
          notes?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_email_preferences: {
        Row: {
          enabled: boolean
          id: string
          notification_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          enabled?: boolean
          id?: string
          notification_type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          enabled?: boolean
          id?: string
          notification_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_email_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_preferences: {
        Row: {
          enabled: boolean
          id: string
          notification_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          enabled?: boolean
          id?: string
          notification_type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          enabled?: boolean
          id?: string
          notification_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_notification_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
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
      venue_activity_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: string | null
          id: string
          metadata: Json | null
          venue_id: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          metadata?: Json | null
          venue_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          metadata?: Json | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_activity_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_activity_logs_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_documents: {
        Row: {
          created_at: string
          description: string | null
          file_name: string
          id: string
          mime_type: string
          size_bytes: number
          storage_path: string
          tags: string[]
          updated_at: string
          uploaded_by: string | null
          venue_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          file_name: string
          id?: string
          mime_type: string
          size_bytes: number
          storage_path: string
          tags?: string[]
          updated_at?: string
          uploaded_by?: string | null
          venue_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          file_name?: string
          id?: string
          mime_type?: string
          size_bytes?: number
          storage_path?: string
          tags?: string[]
          updated_at?: string
          uploaded_by?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_documents_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_assignment_history: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          removed_at: string | null
          role: string
          user_id: string
          venue_id: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          removed_at?: string | null
          role: string
          user_id: string
          venue_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          removed_at?: string | null
          role?: string
          user_id?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_assignment_history_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_assignment_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_assignment_history_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_best_times: {
        Row: {
          day_of_week: number
          fetched_at: string
          hour_of_day: number
          id: string
          platform: string
          source: string
          value: number
          venue_id: string
        }
        Insert: {
          day_of_week: number
          fetched_at?: string
          hour_of_day: number
          id?: string
          platform: string
          source?: string
          value: number
          venue_id: string
        }
        Update: {
          day_of_week?: number
          fetched_at?: string
          hour_of_day?: number
          id?: string
          platform?: string
          source?: string
          value?: number
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_best_times_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_best_times_sync_state: {
        Row: {
          data_source: string | null
          last_error: string | null
          last_synced_at: string | null
          platform: string
          venue_id: string
        }
        Insert: {
          data_source?: string | null
          last_error?: string | null
          last_synced_at?: string | null
          platform: string
          venue_id: string
        }
        Update: {
          data_source?: string | null
          last_error?: string | null
          last_synced_at?: string | null
          platform?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_best_times_sync_state_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_brand_profiles: {
        Row: {
          accent_color: string | null
          approved_hashtags: string[] | null
          brand_guidelines_url: string | null
          created_at: string | null
          facebook_handle: string | null
          highlights: string | null
          id: string
          instagram_handle: string | null
          key_differentiators: string | null
          logo_url: string | null
          photography_style: string | null
          pinterest_handle: string | null
          primary_color: string | null
          primary_font: string | null
          secondary_color: string | null
          secondary_font: string | null
          tagline: string | null
          target_audience: string | null
          tertiary_color: string | null
          tiktok_handle: string | null
          tone_of_voice: string | null
          updated_at: string | null
          venue_id: string
        }
        Insert: {
          accent_color?: string | null
          approved_hashtags?: string[] | null
          brand_guidelines_url?: string | null
          created_at?: string | null
          facebook_handle?: string | null
          highlights?: string | null
          id?: string
          instagram_handle?: string | null
          key_differentiators?: string | null
          logo_url?: string | null
          photography_style?: string | null
          pinterest_handle?: string | null
          primary_color?: string | null
          primary_font?: string | null
          secondary_color?: string | null
          secondary_font?: string | null
          tagline?: string | null
          target_audience?: string | null
          tertiary_color?: string | null
          tiktok_handle?: string | null
          tone_of_voice?: string | null
          updated_at?: string | null
          venue_id: string
        }
        Update: {
          accent_color?: string | null
          approved_hashtags?: string[] | null
          brand_guidelines_url?: string | null
          created_at?: string | null
          facebook_handle?: string | null
          highlights?: string | null
          id?: string
          instagram_handle?: string | null
          key_differentiators?: string | null
          logo_url?: string | null
          photography_style?: string | null
          pinterest_handle?: string | null
          primary_color?: string | null
          primary_font?: string | null
          secondary_color?: string | null
          secondary_font?: string | null
          tagline?: string | null
          target_audience?: string | null
          tertiary_color?: string | null
          tiktok_handle?: string | null
          tone_of_voice?: string | null
          updated_at?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_brand_profiles_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: true
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_brochures: {
        Row: {
          brand_primary_font: string | null
          brand_secondary_colour: string | null
          created_at: string
          created_by: string | null
          cta_buttons: Json
          download_count: number
          id: string
          lead_capture_fields: string[]
          lead_capture_heading: string | null
          logo_url: string | null
          name: string
          page_count: number | null
          pdf_path: string
          primary_color: string | null
          require_lead_capture: boolean
          slug: string
          status: string
          venue_id: string
          venue_name: string | null
          view_count: number
        }
        Insert: {
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          created_at?: string
          created_by?: string | null
          cta_buttons?: Json
          download_count?: number
          id?: string
          lead_capture_fields?: string[]
          lead_capture_heading?: string | null
          logo_url?: string | null
          name: string
          page_count?: number | null
          pdf_path: string
          primary_color?: string | null
          require_lead_capture?: boolean
          slug: string
          status?: string
          venue_id: string
          venue_name?: string | null
          view_count?: number
        }
        Update: {
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          created_at?: string
          created_by?: string | null
          cta_buttons?: Json
          download_count?: number
          id?: string
          lead_capture_fields?: string[]
          lead_capture_heading?: string | null
          logo_url?: string | null
          name?: string
          page_count?: number | null
          pdf_path?: string
          primary_color?: string | null
          require_lead_capture?: boolean
          slug?: string
          status?: string
          venue_id?: string
          venue_name?: string | null
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "venue_brochures_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_brochures_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_contacts: {
        Row: {
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          role: string | null
          venue_id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          role?: string | null
          venue_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          role?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_contacts_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_content_learnings: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          category: string
          confidence: number | null
          created_at: string
          id: string
          reviewer_role: string
          source_comment: string | null
          source_post_id: string | null
          status: string
          strength: string
          text: string
          type: string
          venue_id: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          category?: string
          confidence?: number | null
          created_at?: string
          id?: string
          reviewer_role?: string
          source_comment?: string | null
          source_post_id?: string | null
          status?: string
          strength?: string
          text: string
          type: string
          venue_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          category?: string
          confidence?: number | null
          created_at?: string
          id?: string
          reviewer_role?: string
          source_comment?: string | null
          source_post_id?: string | null
          status?: string
          strength?: string
          text?: string
          type?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_content_learnings_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_content_learnings_source_post_id_fkey"
            columns: ["source_post_id"]
            isOneToOne: false
            referencedRelation: "content_plan_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_content_learnings_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_content_stats: {
        Row: {
          content_folder_id: string | null
          document_count: number | null
          error_message: string | null
          file_count: number
          flags: string[] | null
          has_content_folder: boolean
          id: string
          image_count: number | null
          last_content_modified: string | null
          other_count: number | null
          scan_id: string
          scanned_at: string
          venue_folder_id: string
          venue_name: string
          video_count: number | null
        }
        Insert: {
          content_folder_id?: string | null
          document_count?: number | null
          error_message?: string | null
          file_count?: number
          flags?: string[] | null
          has_content_folder?: boolean
          id?: string
          image_count?: number | null
          last_content_modified?: string | null
          other_count?: number | null
          scan_id: string
          scanned_at?: string
          venue_folder_id: string
          venue_name: string
          video_count?: number | null
        }
        Update: {
          content_folder_id?: string | null
          document_count?: number | null
          error_message?: string | null
          file_count?: number
          flags?: string[] | null
          has_content_folder?: boolean
          id?: string
          image_count?: number | null
          last_content_modified?: string | null
          other_count?: number | null
          scan_id?: string
          scanned_at?: string
          venue_folder_id?: string
          venue_name?: string
          video_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "venue_content_stats_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "content_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_email_template_configs: {
        Row: {
          arrival_details: string | null
          completed_at: string | null
          created_at: string | null
          highlights: string | null
          id: string
          offers: string | null
          personalised_videos: boolean | null
          recipient_name: string | null
          submission_id: string | null
          tone_of_voice: string | null
          use_emojis: boolean | null
          venue_id: string | null
        }
        Insert: {
          arrival_details?: string | null
          completed_at?: string | null
          created_at?: string | null
          highlights?: string | null
          id?: string
          offers?: string | null
          personalised_videos?: boolean | null
          recipient_name?: string | null
          submission_id?: string | null
          tone_of_voice?: string | null
          use_emojis?: boolean | null
          venue_id?: string | null
        }
        Update: {
          arrival_details?: string | null
          completed_at?: string | null
          created_at?: string | null
          highlights?: string | null
          id?: string
          offers?: string | null
          personalised_videos?: boolean | null
          recipient_name?: string | null
          submission_id?: string | null
          tone_of_voice?: string | null
          use_emojis?: boolean | null
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "venue_email_template_configs_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "onboarding_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_email_template_configs_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_extra_charges: {
        Row: {
          amount: number
          charge_date: string | null
          created_at: string | null
          created_by: string | null
          description: string
          id: string
          notes: string | null
          paid: boolean | null
          venue_id: string
        }
        Insert: {
          amount: number
          charge_date?: string | null
          created_at?: string | null
          created_by?: string | null
          description: string
          id?: string
          notes?: string | null
          paid?: boolean | null
          venue_id: string
        }
        Update: {
          amount?: number
          charge_date?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string
          id?: string
          notes?: string | null
          paid?: boolean | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_extra_charges_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_extra_charges_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_feedback: {
        Row: {
          assign_creative_strategist: boolean | null
          case_study_results: string | null
          category: string
          created_at: string
          created_by: string
          creative_strategist_id: string | null
          escalated_to: string | null
          has_case_study: boolean | null
          id: string
          message: string
          resolved_at: string | null
          status: string
          type: string
          updated_at: string
          venue_id: string
        }
        Insert: {
          assign_creative_strategist?: boolean | null
          case_study_results?: string | null
          category: string
          created_at?: string
          created_by: string
          creative_strategist_id?: string | null
          escalated_to?: string | null
          has_case_study?: boolean | null
          id?: string
          message: string
          resolved_at?: string | null
          status?: string
          type: string
          updated_at?: string
          venue_id: string
        }
        Update: {
          assign_creative_strategist?: boolean | null
          case_study_results?: string | null
          category?: string
          created_at?: string
          created_by?: string
          creative_strategist_id?: string | null
          escalated_to?: string | null
          has_case_study?: boolean | null
          id?: string
          message?: string
          resolved_at?: string | null
          status?: string
          type?: string
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_feedback_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_feedback_creative_strategist_id_fkey"
            columns: ["creative_strategist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_feedback_escalated_to_fkey"
            columns: ["escalated_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_feedback_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_performance: {
        Row: {
          ai_summary: string | null
          blocker_note: string | null
          blocker_type: string | null
          data_period_end: string | null
          data_period_start: string | null
          entry_source: string
          flag_note: string | null
          id: string
          is_flagged: boolean
          is_priority: boolean
          last_best_creative_url: string | null
          last_clicks: number | null
          last_cpl: number | null
          last_enquiries: number | null
          last_impressions: number | null
          last_leads: number | null
          last_viewings: number | null
          prior_best_creative_url: string | null
          prior_clicks: number | null
          prior_cpl: number | null
          prior_enquiries: number | null
          prior_impressions: number | null
          prior_leads: number | null
          prior_viewings: number | null
          spend_per_day: number | null
          submitted_at: string | null
          upload_batch_id: string | null
          uploaded_at: string
          uploaded_by: string | null
          uploader_name: string | null
          venue_id: string
          wedding_ads_status: string | null
          week_label: string | null
          whatsapp_or_sms: string | null
          worst_creative_url: string | null
        }
        Insert: {
          ai_summary?: string | null
          blocker_note?: string | null
          blocker_type?: string | null
          data_period_end?: string | null
          data_period_start?: string | null
          entry_source?: string
          flag_note?: string | null
          id?: string
          is_flagged?: boolean
          is_priority?: boolean
          last_best_creative_url?: string | null
          last_clicks?: number | null
          last_cpl?: number | null
          last_enquiries?: number | null
          last_impressions?: number | null
          last_leads?: number | null
          last_viewings?: number | null
          prior_best_creative_url?: string | null
          prior_clicks?: number | null
          prior_cpl?: number | null
          prior_enquiries?: number | null
          prior_impressions?: number | null
          prior_leads?: number | null
          prior_viewings?: number | null
          spend_per_day?: number | null
          submitted_at?: string | null
          upload_batch_id?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
          uploader_name?: string | null
          venue_id: string
          wedding_ads_status?: string | null
          week_label?: string | null
          whatsapp_or_sms?: string | null
          worst_creative_url?: string | null
        }
        Update: {
          ai_summary?: string | null
          blocker_note?: string | null
          blocker_type?: string | null
          data_period_end?: string | null
          data_period_start?: string | null
          entry_source?: string
          flag_note?: string | null
          id?: string
          is_flagged?: boolean
          is_priority?: boolean
          last_best_creative_url?: string | null
          last_clicks?: number | null
          last_cpl?: number | null
          last_enquiries?: number | null
          last_impressions?: number | null
          last_leads?: number | null
          last_viewings?: number | null
          prior_best_creative_url?: string | null
          prior_clicks?: number | null
          prior_cpl?: number | null
          prior_enquiries?: number | null
          prior_impressions?: number | null
          prior_leads?: number | null
          prior_viewings?: number | null
          spend_per_day?: number | null
          submitted_at?: string | null
          upload_batch_id?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
          uploader_name?: string | null
          venue_id?: string
          wedding_ads_status?: string | null
          week_label?: string | null
          whatsapp_or_sms?: string | null
          worst_creative_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "venue_performance_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_performance_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_social_insights: {
        Row: {
          blog_id: string
          external_id: string | null
          fetched_at: string
          id: string
          metric_kind: string
          metrics: Json
          period_end: string | null
          period_start: string | null
          platform: string
          source_response_id: string | null
          venue_id: string
        }
        Insert: {
          blog_id: string
          external_id?: string | null
          fetched_at?: string
          id?: string
          metric_kind: string
          metrics?: Json
          period_end?: string | null
          period_start?: string | null
          platform: string
          source_response_id?: string | null
          venue_id: string
        }
        Update: {
          blog_id?: string
          external_id?: string | null
          fetched_at?: string
          id?: string
          metric_kind?: string
          metrics?: Json
          period_end?: string | null
          period_start?: string | null
          platform?: string
          source_response_id?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_social_insights_source_response_id_fkey"
            columns: ["source_response_id"]
            isOneToOne: false
            referencedRelation: "venue_social_insights_raw"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_social_insights_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_social_insights_raw: {
        Row: {
          blog_id: string
          endpoint_path: string
          error_message: string | null
          fetched_at: string
          id: string
          params: Json | null
          response: Json | null
          status_code: number | null
          venue_id: string
        }
        Insert: {
          blog_id: string
          endpoint_path: string
          error_message?: string | null
          fetched_at?: string
          id?: string
          params?: Json | null
          response?: Json | null
          status_code?: number | null
          venue_id: string
        }
        Update: {
          blog_id?: string
          endpoint_path?: string
          error_message?: string | null
          fetched_at?: string
          id?: string
          params?: Json | null
          response?: Json | null
          status_code?: number | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_social_insights_raw_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_social_post_metrics: {
        Row: {
          average_watch_time: number | null
          blog_id: string
          caption: string | null
          comments: number | null
          duration_seconds: number | null
          engagement: number | null
          external_id: string
          fetched_at: string
          id: string
          impressions: number | null
          impressions_organic: number | null
          impressions_paid: number | null
          likes: number | null
          media_url: string | null
          metric_kind: string
          permalink_url: string | null
          platform: string
          published_at: string | null
          raw: Json
          reach: number | null
          saves: number | null
          shares: number | null
          source_response_id: string | null
          spend: number | null
          thumbnail_url: string | null
          venue_id: string
          video_view_total: number | null
          views: number | null
        }
        Insert: {
          average_watch_time?: number | null
          blog_id: string
          caption?: string | null
          comments?: number | null
          duration_seconds?: number | null
          engagement?: number | null
          external_id: string
          fetched_at?: string
          id?: string
          impressions?: number | null
          impressions_organic?: number | null
          impressions_paid?: number | null
          likes?: number | null
          media_url?: string | null
          metric_kind: string
          permalink_url?: string | null
          platform: string
          published_at?: string | null
          raw?: Json
          reach?: number | null
          saves?: number | null
          shares?: number | null
          source_response_id?: string | null
          spend?: number | null
          thumbnail_url?: string | null
          venue_id: string
          video_view_total?: number | null
          views?: number | null
        }
        Update: {
          average_watch_time?: number | null
          blog_id?: string
          caption?: string | null
          comments?: number | null
          duration_seconds?: number | null
          engagement?: number | null
          external_id?: string
          fetched_at?: string
          id?: string
          impressions?: number | null
          impressions_organic?: number | null
          impressions_paid?: number | null
          likes?: number | null
          media_url?: string | null
          metric_kind?: string
          permalink_url?: string | null
          platform?: string
          published_at?: string | null
          raw?: Json
          reach?: number | null
          saves?: number | null
          shares?: number | null
          source_response_id?: string | null
          spend?: number | null
          thumbnail_url?: string | null
          venue_id?: string
          video_view_total?: number | null
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "venue_social_post_metrics_source_response_id_fkey"
            columns: ["source_response_id"]
            isOneToOne: false
            referencedRelation: "venue_social_insights_raw"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_social_post_metrics_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_social_sync_state: {
        Row: {
          consecutive_failure_count: number
          is_paused: boolean
          last_error: string | null
          last_synced_at: string | null
          next_sync_after: string | null
          platform: string
          venue_id: string
        }
        Insert: {
          consecutive_failure_count?: number
          is_paused?: boolean
          last_error?: string | null
          last_synced_at?: string | null
          next_sync_after?: string | null
          platform: string
          venue_id: string
        }
        Update: {
          consecutive_failure_count?: number
          is_paused?: boolean
          last_error?: string | null
          last_synced_at?: string | null
          next_sync_after?: string | null
          platform?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_social_sync_state_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_social_timeline_metrics: {
        Row: {
          blog_id: string
          data_date: string
          fetched_at: string
          id: string
          metric: string
          platform: string
          raw: Json
          value: number | null
          venue_id: string
        }
        Insert: {
          blog_id: string
          data_date: string
          fetched_at?: string
          id?: string
          metric: string
          platform: string
          raw?: Json
          value?: number | null
          venue_id: string
        }
        Update: {
          blog_id?: string
          data_date?: string
          fetched_at?: string
          id?: string
          metric?: string
          platform?: string
          raw?: Json
          value?: number | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_social_timeline_metrics_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_subscriptions: {
        Row: {
          ad_rebill_amount: number | null
          ad_rebill_notes: string | null
          already_invoiced: boolean | null
          auto_renew: boolean | null
          billing_frequency: string | null
          contract_end_date: string | null
          contract_start_date: string | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          discount_applied: string | null
          id: string
          invoiced: boolean | null
          monthly_rate: number | null
          notes: string | null
          on_go_cardless: boolean | null
          payment_method: string | null
          payment_status: string | null
          programme: string | null
          referral_source: string | null
          renewal_date: string | null
          renewal_notes: string | null
          renewal_status: string | null
          setup_fee: number | null
          term_type: string | null
          total_contract_value: number | null
          twm_pays_ads: boolean | null
          updated_at: string | null
          venue_id: string
        }
        Insert: {
          ad_rebill_amount?: number | null
          ad_rebill_notes?: string | null
          already_invoiced?: boolean | null
          auto_renew?: boolean | null
          billing_frequency?: string | null
          contract_end_date?: string | null
          contract_start_date?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          discount_applied?: string | null
          id?: string
          invoiced?: boolean | null
          monthly_rate?: number | null
          notes?: string | null
          on_go_cardless?: boolean | null
          payment_method?: string | null
          payment_status?: string | null
          programme?: string | null
          referral_source?: string | null
          renewal_date?: string | null
          renewal_notes?: string | null
          renewal_status?: string | null
          setup_fee?: number | null
          term_type?: string | null
          total_contract_value?: number | null
          twm_pays_ads?: boolean | null
          updated_at?: string | null
          venue_id: string
        }
        Update: {
          ad_rebill_amount?: number | null
          ad_rebill_notes?: string | null
          already_invoiced?: boolean | null
          auto_renew?: boolean | null
          billing_frequency?: string | null
          contract_end_date?: string | null
          contract_start_date?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          discount_applied?: string | null
          id?: string
          invoiced?: boolean | null
          monthly_rate?: number | null
          notes?: string | null
          on_go_cardless?: boolean | null
          payment_method?: string | null
          payment_status?: string | null
          programme?: string | null
          referral_source?: string | null
          renewal_date?: string | null
          renewal_notes?: string | null
          renewal_status?: string | null
          setup_fee?: number | null
          term_type?: string | null
          total_contract_value?: number | null
          twm_pays_ads?: boolean | null
          updated_at?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_subscriptions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_subscriptions_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: true
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_task_assignees: {
        Row: {
          added_at: string
          added_by: string | null
          task_id: string
          user_id: string
        }
        Insert: {
          added_at?: string
          added_by?: string | null
          task_id: string
          user_id: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_task_assignees_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_task_assignees_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "venue_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_task_assignees_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_task_attachments: {
        Row: {
          caption: string | null
          created_at: string
          downloaded_by: string[]
          file_name: string
          file_path: string
          file_size: number
          file_url: string
          id: string
          is_required: boolean
          last_viewed_at: string | null
          mime_type: string
          sort_order: number
          source_attachment_id: string | null
          title: string | null
          venue_task_id: string
          visibility: string
        }
        Insert: {
          caption?: string | null
          created_at?: string
          downloaded_by?: string[]
          file_name: string
          file_path: string
          file_size?: number
          file_url: string
          id?: string
          is_required?: boolean
          last_viewed_at?: string | null
          mime_type?: string
          sort_order?: number
          source_attachment_id?: string | null
          title?: string | null
          venue_task_id: string
          visibility?: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          downloaded_by?: string[]
          file_name?: string
          file_path?: string
          file_size?: number
          file_url?: string
          id?: string
          is_required?: boolean
          last_viewed_at?: string | null
          mime_type?: string
          sort_order?: number
          source_attachment_id?: string | null
          title?: string | null
          venue_task_id?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_task_attachments_source_attachment_id_fkey"
            columns: ["source_attachment_id"]
            isOneToOne: false
            referencedRelation: "task_template_attachments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_task_attachments_venue_task_id_fkey"
            columns: ["venue_task_id"]
            isOneToOne: false
            referencedRelation: "venue_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      venue_tasks: {
        Row: {
          agenda_order: number | null
          agenda_reordered_at: string | null
          agenda_reordered_by: string | null
          assignee_id: string | null
          category: string | null
          chat_notified_at: string | null
          chat_notify_message: string | null
          chat_notify_slugs: string[] | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          escalated: boolean | null
          escalated_at: string | null
          escalated_by: string | null
          escalated_reason: string | null
          escalated_to: string | null
          id: string
          is_internal: boolean | null
          notes: string | null
          priority: Database["public"]["Enums"]["task_priority"]
          source: Database["public"]["Enums"]["task_source"]
          source_id: string | null
          status: Database["public"]["Enums"]["task_status"]
          subtasks: Json
          title: string
          updated_at: string
          venue_id: string | null
        }
        Insert: {
          agenda_order?: number | null
          agenda_reordered_at?: string | null
          agenda_reordered_by?: string | null
          assignee_id?: string | null
          category?: string | null
          chat_notified_at?: string | null
          chat_notify_message?: string | null
          chat_notify_slugs?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          escalated?: boolean | null
          escalated_at?: string | null
          escalated_by?: string | null
          escalated_reason?: string | null
          escalated_to?: string | null
          id?: string
          is_internal?: boolean | null
          notes?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          source?: Database["public"]["Enums"]["task_source"]
          source_id?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          subtasks?: Json
          title: string
          updated_at?: string
          venue_id?: string | null
        }
        Update: {
          agenda_order?: number | null
          agenda_reordered_at?: string | null
          agenda_reordered_by?: string | null
          assignee_id?: string | null
          category?: string | null
          chat_notified_at?: string | null
          chat_notify_message?: string | null
          chat_notify_slugs?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          escalated?: boolean | null
          escalated_at?: string | null
          escalated_by?: string | null
          escalated_reason?: string | null
          escalated_to?: string | null
          id?: string
          is_internal?: boolean | null
          notes?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          source?: Database["public"]["Enums"]["task_source"]
          source_id?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          subtasks?: Json
          title?: string
          updated_at?: string
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "venue_tasks_agenda_reordered_by_fkey"
            columns: ["agenda_reordered_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_tasks_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_tasks_escalated_by_fkey"
            columns: ["escalated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_tasks_escalated_to_fkey"
            columns: ["escalated_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venue_tasks_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venueflow_portal_state: {
        Row: {
          onboarding_completed_at: string | null
          onboarding_completed_by: string | null
          step_progress: Json
          updated_at: string
          venue_id: string
        }
        Insert: {
          onboarding_completed_at?: string | null
          onboarding_completed_by?: string | null
          step_progress?: Json
          updated_at?: string
          venue_id: string
        }
        Update: {
          onboarding_completed_at?: string | null
          onboarding_completed_by?: string | null
          step_progress?: Json
          updated_at?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venueflow_portal_state_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: true
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          account_manager_id: string | null
          ad_campaign_context_toggles: Json | null
          ad_campaign_intro: string | null
          ad_campaign_prompt: string | null
          ad_campaign_prompt_updated_at: string | null
          ad_campaign_prompt_updated_by: string | null
          ads_specialist_id: string | null
          archive_date: string | null
          archived: boolean
          avg_wedding_cost: number | null
          best_fit_couples: string | null
          biggest_challenge: string | null
          brand_logo_url: string | null
          brand_primary_colour: string | null
          brand_primary_font: string | null
          brand_secondary_colour: string | null
          brand_secondary_font: string | null
          brochure_download_form_url: string | null
          brochure_flipbook_url: string | null
          brochure_folder_url: string | null
          brochure_link: string | null
          calendar_link_url: string | null
          churned_at: string | null
          client_start_date: string | null
          company_registration_number: string | null
          contact_first_name: string | null
          contact_last_name: string | null
          content_plan_client_sensitivities: string | null
          content_plan_context_toggles: Json
          content_plan_examples: Json
          content_plan_intro: string | null
          content_plan_prompt: string | null
          content_plan_prompt_updated_at: string | null
          content_plan_prompt_updated_by: string | null
          content_plan_recurring_ctas: string | null
          content_plan_roadmap_notes: string | null
          content_plan_words_to_avoid: string | null
          content_plan_words_to_use: string | null
          country: string | null
          county: string | null
          created_at: string
          created_by: string | null
          creative_strategist_id: string | null
          daily_ad_spend_budget: number | null
          date_submitted: string | null
          directory_listings: string | null
          duration: Database["public"]["Enums"]["venue_duration"] | null
          expiry_date: string | null
          facebook_url: string | null
          ghl_location_id: string | null
          ghl_pit: string | null
          ghl_sync_status: string | null
          ghl_synced_at: string | null
          google_drive_folder_id: string | null
          google_drive_folder_url: string | null
          google_drive_link: string | null
          google_maps_url: string | null
          has_no_social_media: boolean
          hero_images_folder_url: string | null
          highest_wedding_cost: number | null
          id: string
          instagram_url: string | null
          last_drive_activity_at: string | null
          last_drive_notification_sent_at: string | null
          latitude: number | null
          longitude: number | null
          lowest_wedding_cost: number | null
          main_contact_email: string | null
          main_contact_name: string | null
          main_contact_phone: string | null
          max_viewings_per_day: number | null
          meta_access_status: string | null
          meta_ad_account_link: string | null
          metricool_blog_id: string | null
          metricool_link: string | null
          midway_checkin_completed_at: string | null
          midway_checkin_due_date: string | null
          midway_checkin_meeting_id: string | null
          name: string
          needs_ads: boolean
          needs_brand_kit: boolean
          needs_brochure: boolean
          needs_email_newsletter: boolean
          needs_landing_page: boolean
          needs_social_media_management: boolean
          needs_social_media_setup: boolean
          needs_venue_specialist: boolean
          needs_venueflow_build: boolean
          needs_website_audit: boolean
          needs_website_build: boolean
          offboarded_at: string | null
          offboarded_by: string | null
          offboarding_ads_not_applicable: boolean
          offboarding_ads_paused_date: string | null
          offboarding_client_email_cc: string[] | null
          offboarding_client_email_confirmed_at: string | null
          offboarding_client_email_html: string | null
          offboarding_client_email_message_id: string | null
          offboarding_client_email_recipient: string | null
          offboarding_client_email_sent_at: string | null
          offboarding_client_email_subject: string | null
          offboarding_last_social_date: string | null
          offboarding_reason: string | null
          offboarding_venueflow_off_date: string | null
          onboarding_stage: string | null
          performance_dashboard_link: string | null
          portal_auth_user_id: string | null
          portal_password_source: string | null
          postcode: string | null
          programme: Database["public"]["Enums"]["venue_programme"] | null
          renewal_owner_id: string | null
          secondary_venue_specialist_id: string | null
          services_included: string[]
          social_brochure_form_url: string | null
          social_insights_enabled: boolean
          status: Database["public"]["Enums"]["venue_status"]
          street_address: string | null
          systems_folder_id: string | null
          systems_folder_url: string | null
          template_doc_link: string | null
          thank_you_page_url: string | null
          town: string | null
          updated_at: string
          venue_description: string | null
          venue_features: string[] | null
          venue_logo_url: string | null
          venue_owner_names: string | null
          venue_specialist_id: string | null
          venue_story: string | null
          venue_style: string[] | null
          venue_tier: string | null
          venue_type: string[] | null
          venue_usps: string | null
          venueflow_expert_id: string | null
          venueflow_link: string | null
          venueflow_ready_email_sent_at: string | null
          viewing_advance_weeks: number | null
          viewing_availability: string | null
          viewing_buffer_minutes: number | null
          viewing_calendar_url: string | null
          viewing_duration: number | null
          viewing_min_notice_hours: number | null
          website_audit_link: string | null
          website_link: string | null
          wedding_review_1: string | null
          wedding_review_2: string | null
          wedding_review_3: string | null
          whatsapp_number: string | null
        }
        Insert: {
          account_manager_id?: string | null
          ad_campaign_context_toggles?: Json | null
          ad_campaign_intro?: string | null
          ad_campaign_prompt?: string | null
          ad_campaign_prompt_updated_at?: string | null
          ad_campaign_prompt_updated_by?: string | null
          ads_specialist_id?: string | null
          archive_date?: string | null
          archived?: boolean
          avg_wedding_cost?: number | null
          best_fit_couples?: string | null
          biggest_challenge?: string | null
          brand_logo_url?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          brochure_download_form_url?: string | null
          brochure_flipbook_url?: string | null
          brochure_folder_url?: string | null
          brochure_link?: string | null
          calendar_link_url?: string | null
          churned_at?: string | null
          client_start_date?: string | null
          company_registration_number?: string | null
          contact_first_name?: string | null
          contact_last_name?: string | null
          content_plan_client_sensitivities?: string | null
          content_plan_context_toggles?: Json
          content_plan_examples?: Json
          content_plan_intro?: string | null
          content_plan_prompt?: string | null
          content_plan_prompt_updated_at?: string | null
          content_plan_prompt_updated_by?: string | null
          content_plan_recurring_ctas?: string | null
          content_plan_roadmap_notes?: string | null
          content_plan_words_to_avoid?: string | null
          content_plan_words_to_use?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          created_by?: string | null
          creative_strategist_id?: string | null
          daily_ad_spend_budget?: number | null
          date_submitted?: string | null
          directory_listings?: string | null
          duration?: Database["public"]["Enums"]["venue_duration"] | null
          expiry_date?: string | null
          facebook_url?: string | null
          ghl_location_id?: string | null
          ghl_pit?: string | null
          ghl_sync_status?: string | null
          ghl_synced_at?: string | null
          google_drive_folder_id?: string | null
          google_drive_folder_url?: string | null
          google_drive_link?: string | null
          google_maps_url?: string | null
          has_no_social_media?: boolean
          hero_images_folder_url?: string | null
          highest_wedding_cost?: number | null
          id?: string
          instagram_url?: string | null
          last_drive_activity_at?: string | null
          last_drive_notification_sent_at?: string | null
          latitude?: number | null
          longitude?: number | null
          lowest_wedding_cost?: number | null
          main_contact_email?: string | null
          main_contact_name?: string | null
          main_contact_phone?: string | null
          max_viewings_per_day?: number | null
          meta_access_status?: string | null
          meta_ad_account_link?: string | null
          metricool_blog_id?: string | null
          metricool_link?: string | null
          midway_checkin_completed_at?: string | null
          midway_checkin_due_date?: string | null
          midway_checkin_meeting_id?: string | null
          name: string
          needs_ads?: boolean
          needs_brand_kit?: boolean
          needs_brochure?: boolean
          needs_email_newsletter?: boolean
          needs_landing_page?: boolean
          needs_social_media_management?: boolean
          needs_social_media_setup?: boolean
          needs_venue_specialist?: boolean
          needs_venueflow_build?: boolean
          needs_website_audit?: boolean
          needs_website_build?: boolean
          offboarded_at?: string | null
          offboarded_by?: string | null
          offboarding_ads_not_applicable?: boolean
          offboarding_ads_paused_date?: string | null
          offboarding_client_email_cc?: string[] | null
          offboarding_client_email_confirmed_at?: string | null
          offboarding_client_email_html?: string | null
          offboarding_client_email_message_id?: string | null
          offboarding_client_email_recipient?: string | null
          offboarding_client_email_sent_at?: string | null
          offboarding_client_email_subject?: string | null
          offboarding_last_social_date?: string | null
          offboarding_reason?: string | null
          offboarding_venueflow_off_date?: string | null
          onboarding_stage?: string | null
          performance_dashboard_link?: string | null
          portal_auth_user_id?: string | null
          portal_password_source?: string | null
          postcode?: string | null
          programme?: Database["public"]["Enums"]["venue_programme"] | null
          renewal_owner_id?: string | null
          secondary_venue_specialist_id?: string | null
          services_included?: string[]
          social_brochure_form_url?: string | null
          social_insights_enabled?: boolean
          status?: Database["public"]["Enums"]["venue_status"]
          street_address?: string | null
          systems_folder_id?: string | null
          systems_folder_url?: string | null
          template_doc_link?: string | null
          thank_you_page_url?: string | null
          town?: string | null
          updated_at?: string
          venue_description?: string | null
          venue_features?: string[] | null
          venue_logo_url?: string | null
          venue_owner_names?: string | null
          venue_specialist_id?: string | null
          venue_story?: string | null
          venue_style?: string[] | null
          venue_tier?: string | null
          venue_type?: string[] | null
          venue_usps?: string | null
          venueflow_expert_id?: string | null
          venueflow_link?: string | null
          venueflow_ready_email_sent_at?: string | null
          viewing_advance_weeks?: number | null
          viewing_availability?: string | null
          viewing_buffer_minutes?: number | null
          viewing_calendar_url?: string | null
          viewing_duration?: number | null
          viewing_min_notice_hours?: number | null
          website_audit_link?: string | null
          website_link?: string | null
          wedding_review_1?: string | null
          wedding_review_2?: string | null
          wedding_review_3?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          account_manager_id?: string | null
          ad_campaign_context_toggles?: Json | null
          ad_campaign_intro?: string | null
          ad_campaign_prompt?: string | null
          ad_campaign_prompt_updated_at?: string | null
          ad_campaign_prompt_updated_by?: string | null
          ads_specialist_id?: string | null
          archive_date?: string | null
          archived?: boolean
          avg_wedding_cost?: number | null
          best_fit_couples?: string | null
          biggest_challenge?: string | null
          brand_logo_url?: string | null
          brand_primary_colour?: string | null
          brand_primary_font?: string | null
          brand_secondary_colour?: string | null
          brand_secondary_font?: string | null
          brochure_download_form_url?: string | null
          brochure_flipbook_url?: string | null
          brochure_folder_url?: string | null
          brochure_link?: string | null
          calendar_link_url?: string | null
          churned_at?: string | null
          client_start_date?: string | null
          company_registration_number?: string | null
          contact_first_name?: string | null
          contact_last_name?: string | null
          content_plan_client_sensitivities?: string | null
          content_plan_context_toggles?: Json
          content_plan_examples?: Json
          content_plan_intro?: string | null
          content_plan_prompt?: string | null
          content_plan_prompt_updated_at?: string | null
          content_plan_prompt_updated_by?: string | null
          content_plan_recurring_ctas?: string | null
          content_plan_roadmap_notes?: string | null
          content_plan_words_to_avoid?: string | null
          content_plan_words_to_use?: string | null
          country?: string | null
          county?: string | null
          created_at?: string
          created_by?: string | null
          creative_strategist_id?: string | null
          daily_ad_spend_budget?: number | null
          date_submitted?: string | null
          directory_listings?: string | null
          duration?: Database["public"]["Enums"]["venue_duration"] | null
          expiry_date?: string | null
          facebook_url?: string | null
          ghl_location_id?: string | null
          ghl_pit?: string | null
          ghl_sync_status?: string | null
          ghl_synced_at?: string | null
          google_drive_folder_id?: string | null
          google_drive_folder_url?: string | null
          google_drive_link?: string | null
          google_maps_url?: string | null
          has_no_social_media?: boolean
          hero_images_folder_url?: string | null
          highest_wedding_cost?: number | null
          id?: string
          instagram_url?: string | null
          last_drive_activity_at?: string | null
          last_drive_notification_sent_at?: string | null
          latitude?: number | null
          longitude?: number | null
          lowest_wedding_cost?: number | null
          main_contact_email?: string | null
          main_contact_name?: string | null
          main_contact_phone?: string | null
          max_viewings_per_day?: number | null
          meta_access_status?: string | null
          meta_ad_account_link?: string | null
          metricool_blog_id?: string | null
          metricool_link?: string | null
          midway_checkin_completed_at?: string | null
          midway_checkin_due_date?: string | null
          midway_checkin_meeting_id?: string | null
          name?: string
          needs_ads?: boolean
          needs_brand_kit?: boolean
          needs_brochure?: boolean
          needs_email_newsletter?: boolean
          needs_landing_page?: boolean
          needs_social_media_management?: boolean
          needs_social_media_setup?: boolean
          needs_venue_specialist?: boolean
          needs_venueflow_build?: boolean
          needs_website_audit?: boolean
          needs_website_build?: boolean
          offboarded_at?: string | null
          offboarded_by?: string | null
          offboarding_ads_not_applicable?: boolean
          offboarding_ads_paused_date?: string | null
          offboarding_client_email_cc?: string[] | null
          offboarding_client_email_confirmed_at?: string | null
          offboarding_client_email_html?: string | null
          offboarding_client_email_message_id?: string | null
          offboarding_client_email_recipient?: string | null
          offboarding_client_email_sent_at?: string | null
          offboarding_client_email_subject?: string | null
          offboarding_last_social_date?: string | null
          offboarding_reason?: string | null
          offboarding_venueflow_off_date?: string | null
          onboarding_stage?: string | null
          performance_dashboard_link?: string | null
          portal_auth_user_id?: string | null
          portal_password_source?: string | null
          postcode?: string | null
          programme?: Database["public"]["Enums"]["venue_programme"] | null
          renewal_owner_id?: string | null
          secondary_venue_specialist_id?: string | null
          services_included?: string[]
          social_brochure_form_url?: string | null
          social_insights_enabled?: boolean
          status?: Database["public"]["Enums"]["venue_status"]
          street_address?: string | null
          systems_folder_id?: string | null
          systems_folder_url?: string | null
          template_doc_link?: string | null
          thank_you_page_url?: string | null
          town?: string | null
          updated_at?: string
          venue_description?: string | null
          venue_features?: string[] | null
          venue_logo_url?: string | null
          venue_owner_names?: string | null
          venue_specialist_id?: string | null
          venue_story?: string | null
          venue_style?: string[] | null
          venue_tier?: string | null
          venue_type?: string[] | null
          venue_usps?: string | null
          venueflow_expert_id?: string | null
          venueflow_link?: string | null
          venueflow_ready_email_sent_at?: string | null
          viewing_advance_weeks?: number | null
          viewing_availability?: string | null
          viewing_buffer_minutes?: number | null
          viewing_calendar_url?: string | null
          viewing_duration?: number | null
          viewing_min_notice_hours?: number | null
          website_audit_link?: string | null
          website_link?: string | null
          wedding_review_1?: string | null
          wedding_review_2?: string | null
          wedding_review_3?: string | null
          whatsapp_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "venues_account_manager_id_fkey"
            columns: ["account_manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_ad_campaign_prompt_updated_by_fkey"
            columns: ["ad_campaign_prompt_updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_ads_specialist_id_fkey"
            columns: ["ads_specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_content_plan_prompt_updated_by_fkey"
            columns: ["content_plan_prompt_updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_creative_strategist_id_fkey"
            columns: ["creative_strategist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_midway_checkin_meeting_id_fkey"
            columns: ["midway_checkin_meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_offboarded_by_fkey"
            columns: ["offboarded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_renewal_owner_id_fkey"
            columns: ["renewal_owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_secondary_venue_specialist_id_fkey"
            columns: ["secondary_venue_specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_venue_specialist_id_fkey"
            columns: ["venue_specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_venueflow_expert_id_fkey"
            columns: ["venueflow_expert_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      visitor_accounts: {
        Row: {
          created_at: string
          display_name: string | null
          email: string
          id: string
          last_login_at: string | null
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          email: string
          id?: string
          last_login_at?: string | null
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string
          id?: string
          last_login_at?: string | null
        }
        Relationships: []
      }
      visitor_magic_links: {
        Row: {
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          token: string
          visitor_account_id: string
        }
        Insert: {
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          token: string
          visitor_account_id: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          token?: string
          visitor_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitor_magic_links_visitor_account_id_fkey"
            columns: ["visitor_account_id"]
            isOneToOne: false
            referencedRelation: "visitor_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      war_room_snapshots: {
        Row: {
          created_at: string | null
          health_score: number
          id: string
          signals: Json | null
          snapshot_date: string
          venue_id: string
        }
        Insert: {
          created_at?: string | null
          health_score: number
          id?: string
          signals?: Json | null
          snapshot_date?: string
          venue_id: string
        }
        Update: {
          created_at?: string | null
          health_score?: number
          id?: string
          signals?: Json | null
          snapshot_date?: string
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "war_room_snapshots_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      wedding_shows: {
        Row: {
          account_manager_id: string | null
          ad_budget_per_day: number | null
          ad_creative_drive_url: string | null
          ad_creative_file_url: string | null
          ad_creative_preference: string | null
          ad_end_date: string | null
          ad_start_date: string | null
          assignee_id: string | null
          calendar_link_1: string | null
          calendar_link_2: string | null
          content_assignee_id: string | null
          created_at: string
          event_date: string
          event_end_date: string | null
          event_title: string
          event_type: string | null
          event_type_other: string | null
          id: string
          match_confidence: number | null
          needs_ad_campaign: boolean
          needs_content_update: boolean
          needs_fb_event: boolean
          needs_marketing: boolean
          needs_newsletter: boolean
          needs_other_support: boolean
          needs_social_organic: boolean
          needs_tech: boolean
          needs_venueflow_calendar: boolean
          needs_venueflow_funnel: boolean
          notes: string | null
          nurturing_drive_url: string | null
          nurturing_file_url: string | null
          other_support_details: string | null
          pre_booking_slots: string | null
          registration_type: string[] | null
          status: string
          submitted_by_email: string | null
          submitted_by_name: string | null
          support_notes: Json
          updated_at: string
          venue_id: string | null
          venue_name_submitted: string | null
          vf_assignee_id: string | null
        }
        Insert: {
          account_manager_id?: string | null
          ad_budget_per_day?: number | null
          ad_creative_drive_url?: string | null
          ad_creative_file_url?: string | null
          ad_creative_preference?: string | null
          ad_end_date?: string | null
          ad_start_date?: string | null
          assignee_id?: string | null
          calendar_link_1?: string | null
          calendar_link_2?: string | null
          content_assignee_id?: string | null
          created_at?: string
          event_date: string
          event_end_date?: string | null
          event_title: string
          event_type?: string | null
          event_type_other?: string | null
          id?: string
          match_confidence?: number | null
          needs_ad_campaign?: boolean
          needs_content_update?: boolean
          needs_fb_event?: boolean
          needs_marketing?: boolean
          needs_newsletter?: boolean
          needs_other_support?: boolean
          needs_social_organic?: boolean
          needs_tech?: boolean
          needs_venueflow_calendar?: boolean
          needs_venueflow_funnel?: boolean
          notes?: string | null
          nurturing_drive_url?: string | null
          nurturing_file_url?: string | null
          other_support_details?: string | null
          pre_booking_slots?: string | null
          registration_type?: string[] | null
          status?: string
          submitted_by_email?: string | null
          submitted_by_name?: string | null
          support_notes?: Json
          updated_at?: string
          venue_id?: string | null
          venue_name_submitted?: string | null
          vf_assignee_id?: string | null
        }
        Update: {
          account_manager_id?: string | null
          ad_budget_per_day?: number | null
          ad_creative_drive_url?: string | null
          ad_creative_file_url?: string | null
          ad_creative_preference?: string | null
          ad_end_date?: string | null
          ad_start_date?: string | null
          assignee_id?: string | null
          calendar_link_1?: string | null
          calendar_link_2?: string | null
          content_assignee_id?: string | null
          created_at?: string
          event_date?: string
          event_end_date?: string | null
          event_title?: string
          event_type?: string | null
          event_type_other?: string | null
          id?: string
          match_confidence?: number | null
          needs_ad_campaign?: boolean
          needs_content_update?: boolean
          needs_fb_event?: boolean
          needs_marketing?: boolean
          needs_newsletter?: boolean
          needs_other_support?: boolean
          needs_social_organic?: boolean
          needs_tech?: boolean
          needs_venueflow_calendar?: boolean
          needs_venueflow_funnel?: boolean
          notes?: string | null
          nurturing_drive_url?: string | null
          nurturing_file_url?: string | null
          other_support_details?: string | null
          pre_booking_slots?: string | null
          registration_type?: string[] | null
          status?: string
          submitted_by_email?: string | null
          submitted_by_name?: string | null
          support_notes?: Json
          updated_at?: string
          venue_id?: string | null
          venue_name_submitted?: string | null
          vf_assignee_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wedding_shows_account_manager_id_fkey"
            columns: ["account_manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wedding_shows_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wedding_shows_content_assignee_id_fkey"
            columns: ["content_assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wedding_shows_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wedding_shows_vf_assignee_id_fkey"
            columns: ["vf_assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      welcome_first_week_items: {
        Row: {
          body: string
          created_at: string
          icon_slug: string
          id: string
          is_active: boolean
          slug: string
          sort_order: number
          target_roles: string[]
          title: string
          updated_at: string
          when_label: string
        }
        Insert: {
          body?: string
          created_at?: string
          icon_slug?: string
          id?: string
          is_active?: boolean
          slug: string
          sort_order?: number
          target_roles?: string[]
          title: string
          updated_at?: string
          when_label: string
        }
        Update: {
          body?: string
          created_at?: string
          icon_slug?: string
          id?: string
          is_active?: boolean
          slug?: string
          sort_order?: number
          target_roles?: string[]
          title?: string
          updated_at?: string
          when_label?: string
        }
        Relationships: []
      }
      welcome_tool_catalog: {
        Row: {
          created_at: string
          default_for_roles: string[]
          description: string
          id: string
          is_active: boolean
          label: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          default_for_roles?: string[]
          description?: string
          id?: string
          is_active?: boolean
          label: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_for_roles?: string[]
          description?: string
          id?: string
          is_active?: boolean
          label?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      welcome_tool_requests: {
        Row: {
          created_at: string
          granted_at: string | null
          granted_by: string | null
          id: string
          notes: string | null
          profile_id: string
          requested_at: string
          status: string
          tool_label: string
          tool_slug: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          notes?: string | null
          profile_id: string
          requested_at?: string
          status?: string
          tool_label: string
          tool_slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          notes?: string | null
          profile_id?: string
          requested_at?: string
          status?: string
          tool_label?: string
          tool_slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "welcome_tool_requests_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "welcome_tool_requests_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      whats_new_views: {
        Row: {
          audience: string
          audience_render_id: string
          first_seen_at: string
          last_seen_at: string
          update_id: string
          user_id: string
          view_count: number
        }
        Insert: {
          audience: string
          audience_render_id: string
          first_seen_at?: string
          last_seen_at?: string
          update_id: string
          user_id: string
          view_count?: number
        }
        Update: {
          audience?: string
          audience_render_id?: string
          first_seen_at?: string
          last_seen_at?: string
          update_id?: string
          user_id?: string
          view_count?: number
        }
        Relationships: []
      }
      xero_connection: {
        Row: {
          access_token: string
          connected_at: string
          connected_by: string | null
          expires_at: string
          id: boolean
          last_refreshed_at: string | null
          refresh_token: string
          scopes: string | null
          tenant_id: string
          tenant_name: string | null
        }
        Insert: {
          access_token: string
          connected_at?: string
          connected_by?: string | null
          expires_at: string
          id?: boolean
          last_refreshed_at?: string | null
          refresh_token: string
          scopes?: string | null
          tenant_id: string
          tenant_name?: string | null
        }
        Update: {
          access_token?: string
          connected_at?: string
          connected_by?: string | null
          expires_at?: string
          id?: boolean
          last_refreshed_at?: string | null
          refresh_token?: string
          scopes?: string | null
          tenant_id?: string
          tenant_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "xero_connection_connected_by_fkey"
            columns: ["connected_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      xero_invoice_packages: {
        Row: {
          archived: boolean
          created_at: string
          created_by: string | null
          currency: string
          custom_vat_rate: number | null
          description: string
          id: string
          name: string
          unit_price: number
          updated_at: string
          vat_kind: string
        }
        Insert: {
          archived?: boolean
          created_at?: string
          created_by?: string | null
          currency?: string
          custom_vat_rate?: number | null
          description: string
          id?: string
          name: string
          unit_price: number
          updated_at?: string
          vat_kind?: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          created_by?: string | null
          currency?: string
          custom_vat_rate?: number | null
          description?: string
          id?: string
          name?: string
          unit_price?: number
          updated_at?: string
          vat_kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "xero_invoice_packages_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      xero_invoices: {
        Row: {
          contact_email: string
          contact_id: string
          created_at: string
          created_by: string
          currency: string
          due_date: string | null
          email_body: string | null
          email_delivered_at: string | null
          email_greeting: string | null
          email_opened_at: string | null
          email_sign_off: string | null
          email_subject: string | null
          gocardless_payment_link_id: string | null
          id: string
          last_synced_at: string
          line_items: Json
          online_invoice_url: string | null
          payment_method: string
          prospect_name: string | null
          reference: string | null
          resend_email_id: string | null
          sent_at: string | null
          status: string
          subtotal: number
          test_mode: boolean
          total_amount: number
          total_tax: number
          venue_id: string | null
          xero_invoice_id: string
          xero_invoice_number: string | null
        }
        Insert: {
          contact_email: string
          contact_id: string
          created_at?: string
          created_by: string
          currency?: string
          due_date?: string | null
          email_body?: string | null
          email_delivered_at?: string | null
          email_greeting?: string | null
          email_opened_at?: string | null
          email_sign_off?: string | null
          email_subject?: string | null
          gocardless_payment_link_id?: string | null
          id?: string
          last_synced_at?: string
          line_items?: Json
          online_invoice_url?: string | null
          payment_method?: string
          prospect_name?: string | null
          reference?: string | null
          resend_email_id?: string | null
          sent_at?: string | null
          status: string
          subtotal: number
          test_mode?: boolean
          total_amount: number
          total_tax: number
          venue_id?: string | null
          xero_invoice_id: string
          xero_invoice_number?: string | null
        }
        Update: {
          contact_email?: string
          contact_id?: string
          created_at?: string
          created_by?: string
          currency?: string
          due_date?: string | null
          email_body?: string | null
          email_delivered_at?: string | null
          email_greeting?: string | null
          email_opened_at?: string | null
          email_sign_off?: string | null
          email_subject?: string | null
          gocardless_payment_link_id?: string | null
          id?: string
          last_synced_at?: string
          line_items?: Json
          online_invoice_url?: string | null
          payment_method?: string
          prospect_name?: string | null
          reference?: string | null
          resend_email_id?: string | null
          sent_at?: string | null
          status?: string
          subtotal?: number
          test_mode?: boolean
          total_amount?: number
          total_tax?: number
          venue_id?: string | null
          xero_invoice_id?: string
          xero_invoice_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "xero_invoices_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "xero_invoices_gocardless_payment_link_id_fkey"
            columns: ["gocardless_payment_link_id"]
            isOneToOne: false
            referencedRelation: "gocardless_payment_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "xero_invoices_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      client_deliverables_feed: {
        Row: {
          action_required: boolean | null
          completed_at: string | null
          created_at: string | null
          id: string | null
          kind: string | null
          preview_thumb_url: string | null
          revision: number | null
          status: string | null
          title: string | null
          updated_at: string | null
          venue_id: string | null
        }
        Relationships: []
      }
      content_plan_metrics: {
        Row: {
          approved_at: string | null
          approved_count: number | null
          deliverable_id: string | null
          drafted_at: string | null
          drafter_user_id: string | null
          hours_to_approval: number | null
          loves_count: number | null
          plan_id: string | null
          post_count: number | null
          rejected_count: number | null
          revision: number | null
          solved_by_client_count: number | null
          status: string | null
          venue_id: string | null
          was_approved: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "content_plans_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plans_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_venue_specialist_id_fkey"
            columns: ["drafter_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      forge_active_signoffs: {
        Row: {
          domain: Database["public"]["Enums"]["forge_signoff_domain"] | null
          id: string | null
          note: string | null
          signed_at: string | null
          signer_id: string | null
          spec_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "forge_signoffs_signer_id_fkey"
            columns: ["signer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forge_signoffs_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "forge_specs"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_rejection_label_events: {
        Row: {
          category: string | null
          content_plan_id: string | null
          deliverable_id: string | null
          event_id: string | null
          is_consistent: boolean | null
          label: string | null
          plan_revision: number | null
          post_id: string | null
          rejected_at: string | null
          reviewer_account_manager_id: string | null
          reviewer_account_manager_name: string | null
          secondary_venue_specialist_id: string | null
          venue_account_manager_id: string | null
          venue_id: string | null
          venue_name: string | null
          venue_specialist_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_plan_post_activity_actor_user_id_fkey"
            columns: ["reviewer_account_manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_activity_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "content_plan_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plan_post_activity_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_plans_deliverable_id_fkey"
            columns: ["deliverable_id"]
            isOneToOne: false
            referencedRelation: "deliverables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_account_manager_id_fkey"
            columns: ["venue_account_manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_secondary_venue_specialist_id_fkey"
            columns: ["secondary_venue_specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venues_venue_specialist_id_fkey"
            columns: ["venue_specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduler_bookings_for_me: {
        Row: {
          additional_attendee_user_ids: string[] | null
          cancellation_reason: string | null
          cancellation_token: string | null
          client_venue_id: string | null
          created_at: string | null
          duration_minutes: number | null
          external_attendee_emails: string[] | null
          external_attendee_names: string[] | null
          gcal_calendar_id: string | null
          gcal_event_id: string | null
          gcal_meet_link: string | null
          host_avatar_url: string | null
          host_name: string | null
          host_user_id: string | null
          ics_uid: string | null
          id: string | null
          intake_answers: Json | null
          meeting_type_id: string | null
          meeting_type_name: string | null
          no_show_marked_at: string | null
          parent_booking_id: string | null
          reminder_sent_at: string | null
          reschedule_token: string | null
          scheduled_end: string | null
          scheduled_start: string | null
          status: string | null
          surface_id: string | null
          updated_at: string | null
          visitor_email: string | null
          visitor_name: string | null
          visitor_phone: string | null
          visitor_timezone: string | null
          visitor_user_id: string | null
          visitor_venue_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_client_venue_id_fkey"
            columns: ["client_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_bookings_for_me"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_my_upcoming_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_surface_id_fkey"
            columns: ["surface_id"]
            isOneToOne: false
            referencedRelation: "booking_surfaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_visitor_user_id_fkey"
            columns: ["visitor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_visitor_venue_id_fkey"
            columns: ["visitor_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduler_my_upcoming_bookings: {
        Row: {
          additional_attendee_user_ids: string[] | null
          cancellation_reason: string | null
          cancellation_token: string | null
          client_venue_id: string | null
          created_at: string | null
          duration_minutes: number | null
          external_attendee_emails: string[] | null
          external_attendee_names: string[] | null
          gcal_calendar_id: string | null
          gcal_event_id: string | null
          gcal_meet_link: string | null
          host_user_id: string | null
          ics_uid: string | null
          id: string | null
          intake_answers: Json | null
          meeting_type_id: string | null
          meeting_type_name: string | null
          no_show_marked_at: string | null
          parent_booking_id: string | null
          reminder_sent_at: string | null
          reschedule_token: string | null
          scheduled_end: string | null
          scheduled_start: string | null
          status: string | null
          surface_id: string | null
          updated_at: string | null
          visitor_avatar_url: string | null
          visitor_display_name: string | null
          visitor_email: string | null
          visitor_name: string | null
          visitor_phone: string | null
          visitor_timezone: string | null
          visitor_user_id: string | null
          visitor_venue_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_client_venue_id_fkey"
            columns: ["client_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_host_user_id_fkey"
            columns: ["host_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_meeting_type_id_fkey"
            columns: ["meeting_type_id"]
            isOneToOne: false
            referencedRelation: "meeting_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_bookings_for_me"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_parent_booking_id_fkey"
            columns: ["parent_booking_id"]
            isOneToOne: false
            referencedRelation: "scheduler_my_upcoming_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_surface_id_fkey"
            columns: ["surface_id"]
            isOneToOne: false
            referencedRelation: "booking_surfaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_visitor_user_id_fkey"
            columns: ["visitor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_visitor_venue_id_fkey"
            columns: ["visitor_venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      team_legal_audit_events: {
        Row: {
          event_id: string | null
          event_kind: string | null
          event_subtype: string | null
          happened_at: string | null
          payload: Json | null
          profile_id: string | null
        }
        Relationships: []
      }
      venue_specialist_content_metrics: {
        Row: {
          avg_hours_to_approval: number | null
          avg_revisions_to_approval: number | null
          drafter_user_id: string | null
          last_drafted_at: string | null
          plans_approved: number | null
          plans_drafted: number | null
          rejection_rate_pct: number | null
          total_loves: number | null
          total_posts_drafted: number | null
          total_posts_rejected: number | null
          total_posts_solved_by_client: number | null
        }
        Relationships: [
          {
            foreignKeyName: "venues_venue_specialist_id_fkey"
            columns: ["drafter_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      grant_venue_extension: {
        Args: {
          p_venue_id: string
          p_new_expiry: string
          p_length_label: string
          p_reason: string
          p_notes: string
        }
        Returns: {
          created_at: string
          granted_by: string | null
          id: string
          length_label: string | null
          new_expiry: string
          notes: string | null
          previous_expiry: string | null
          reason: string | null
          venue_id: string
        }
      }
      admin_delete_user: {
        Args: { reassign_to: string; target_user_id: string }
        Returns: undefined
      }
      admin_get_storage_stats: { Args: never; Returns: Json }
      archive_meeting_type: {
        Args: { p_meeting_type_id: string }
        Returns: undefined
      }
      auto_draft_salaried_invoices:
        | { Args: never; Returns: Json }
        | { Args: { p_period_start: string }; Returns: Json }
      call_dispatch_scheduled_bulk_emails: { Args: never; Returns: number }
      call_scheduler_starting_soon: { Args: never; Returns: number }
      call_support_weekly_digest: { Args: never; Returns: number }
      call_sync_edge_function: { Args: { fn_slug: string }; Returns: number }
      can_manage_venue_ad_campaign: {
        Args: { _venue_id: string }
        Returns: boolean
      }
      can_manage_venue_content_plan: {
        Args: { _venue_id: string }
        Returns: boolean
      }
      can_read_comment: {
        Args: {
          p_entity_id: string
          p_entity_type: Database["public"]["Enums"]["comment_entity_type"]
        }
        Returns: boolean
      }
      can_view_confidential_feedback: {
        Args: { _uid: string }
        Returns: boolean
      }
      cleanup_old_activity_logs: {
        Args: never
        Returns: {
          deleted_count: number
        }[]
      }
      cleanup_old_notifications: {
        Args: never
        Returns: {
          deleted_count: number
        }[]
      }
      complete_welcome_workspace: { Args: never; Returns: undefined }
      create_agenda_review_request: {
        Args: { p_manager_id: string; p_note?: string; p_requested_by: string }
        Returns: string
      }
      create_personal_meeting_type: {
        Args: {
          p_brand?: string
          p_buffer_after_min?: number
          p_buffer_before_min?: number
          p_default_description_md?: string
          p_default_event_description_md?: string
          p_duration_minutes: number
          p_max_horizon_days?: number
          p_min_notice_minutes?: number
          p_name: string
          p_slug: string
        }
        Returns: {
          id: string
          slug: string
        }[]
      }
      dearmor: { Args: { "": string }; Returns: string }
      dismiss_agenda_review: {
        Args: { p_request_id: string; p_reviewer_id: string }
        Returns: undefined
      }
      ensure_current_cycle: { Args: never; Returns: undefined }
      fix_mojibake: { Args: { t: string }; Returns: string }
      gen_random_uuid: { Args: never; Returns: string }
      gen_salt: { Args: { "": string }; Returns: string }
      get_follower_growth_window: {
        Args: {
          cur_end: string
          cur_start: string
          prv_end: string
          prv_start: string
        }
        Returns: {
          cur_value: number
          platform: string
          prv_value: number
          venue_id: string
        }[]
      }
      get_follower_snapshots: {
        Args: { cur_end: string; prv_end: string }
        Returns: {
          cur_value: number
          platform: string
          prv_value: number
          venue_id: string
        }[]
      }
      get_pending_agenda_reviews: {
        Args: { p_role?: string; p_user_id: string }
        Returns: {
          created_at: string
          id: string
          manager_id: string
          note: string | null
          requested_by: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }[]
        SetofOptions: {
          from: "*"
          to: "agenda_review_requests"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_public_holiday_banner: {
        Args: never
        Returns: {
          active: boolean
          message: string
        }[]
      }
      get_public_roadmap: { Args: { p_token: string }; Returns: Json }
      get_team_last_seen: {
        Args: never
        Returns: {
          last_seen_at: string
          user_id: string
        }[]
      }
      get_unread_task_comments: {
        Args: { _task_ids: string[] }
        Returns: {
          task_id: string
          unread_count: number
        }[]
      }
      get_venue_ghl_pit: { Args: { p_venue_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_venue_ghl_pit: { Args: { p_venue_id: string }; Returns: boolean }
      is_full_admin: { Args: { _user_id: string }; Returns: boolean }
      is_holiday_mode_active: { Args: never; Returns: boolean }
      is_invoice_recipient: { Args: { _user_id: string }; Returns: boolean }
      is_onboarding_manager: { Args: { _user_id: string }; Returns: boolean }
      is_operational_admin: { Args: { _user_id: string }; Returns: boolean }
      is_support_admin: { Args: { _user_id: string }; Returns: boolean }
      is_ticket_assignee: {
        Args: { _ticket_id: string; _user_id: string }
        Returns: boolean
      }
      is_ticket_owner: {
        Args: { _ticket_id: string; _user_id: string }
        Returns: boolean
      }
      is_venue_portal_member: { Args: { _venue_id: string }; Returns: boolean }
      is_vf2_team: { Args: { _user_id: string }; Returns: boolean }
      lookup_booking_by_reschedule_token: {
        Args: { p_token: string }
        Returns: Json
      }
      notify_inactive_vs: { Args: never; Returns: undefined }
      notify_overdue_reviews: { Args: never; Returns: undefined }
      notify_stale_onboarding_tasks: { Args: never; Returns: undefined }
      notify_task_overdue_admin_digest: { Args: never; Returns: undefined }
      notify_unbooked_calls: { Args: never; Returns: undefined }
      pgp_armor_headers: {
        Args: { "": string }
        Returns: Record<string, unknown>[]
      }
      policy_visible_to_viewer: {
        Args: {
          _target_employment_status: string[]
          _target_roles: string[]
          _target_service_categories: string[]
          _viewer_id: string
        }
        Returns: boolean
      }
      profile_completion_flags: { Args: { _user_id: string }; Returns: Json }
      recompute_bug_impact: { Args: { p_bug_id: string }; Returns: undefined }
      record_policy_view: { Args: { p_policy_id: string }; Returns: undefined }
      record_whats_new_view: {
        Args: { p_audience_render_id: string }
        Returns: {
          audience: string
          audience_render_id: string
          first_seen_at: string
          last_seen_at: string
          update_id: string
          user_id: string
          view_count: number
        }
        SetofOptions: {
          from: "*"
          to: "whats_new_views"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      resolve_host_by_slug:
        | { Args: { p_slug: string }; Returns: Json }
        | {
            Args: { p_meeting_type_slug?: string; p_slug: string }
            Returns: Json
          }
      rollup_content_plan_status: {
        Args: { p_plan_id: string }
        Returns: undefined
      }
      run_nightly_data_retention: { Args: never; Returns: undefined }
      set_meeting_type_host_role: {
        Args: {
          p_enabled: boolean
          p_host_user_ids: string[]
          p_meeting_type_id: string
          p_role: string
        }
        Returns: undefined
      }
      set_meeting_type_visibility: {
        Args: {
          p_internal_bookable_by_roles: string[]
          p_is_internal_bookable: boolean
          p_is_public_facing: boolean
          p_meeting_type_id: string
        }
        Returns: undefined
      }
      set_venue_ghl_pit: {
        Args: { p_pit: string; p_venue_id: string }
        Returns: undefined
      }
      update_ad_variant_composition: {
        Args: {
          aspect: string
          composed_url?: string
          error_text?: string
          new_status: string
          variant_id: string
        }
        Returns: undefined
      }
      update_last_seen: { Args: never; Returns: undefined }
    }
    Enums: {
      app_department:
        | "founders"
        | "account_managers"
        | "venue_specialists"
        | "ads_specialists"
        | "venueflow_experts"
        | "creative_strategist"
        | "technical"
        | "sales"
        | "technical_assistants"
        | "research_and_development"
      app_role:
        | "admin"
        | "account_manager"
        | "venue_specialist"
        | "ads_specialist"
        | "venueflow_expert"
        | "creative_strategist"
        | "technical_assistant"
        | "sales"
        | "support_admin"
        | "lead_strategist"
        | "creative_designer"
        | "senior_venueflow_expert"
        | "senior_account_manager"
        | "venueflow_developer"
      comment_entity_type:
        | "deliverable"
        | "wedding_show"
        | "task"
        | "venue_performance"
        | "discussion_note"
        | "focus_item"
        | "venue_feedback"
        | "brain_resource"
        | "brain_playbook"
        | "brain_sop"
        | "leave_request"
        | "notice"
        | "intake_review"
        | "support_escalation"
        | "support_ticket"
        | "call_note"
        | "buddy_coffee"
        | "venue"
        | "expense"
        | "content_plan_post"
        | "invoice"
        | "issue_report"
        | "careers_applicant"
      deliverable_status:
        | "not_started"
        | "in_progress"
        | "ready_for_am_review"
        | "rejected_by_am"
        | "ready_for_client_review"
        | "rejected_by_client"
        | "signed_off"
        | "complete"
        | "archived"
        | "waiting_on_client"
        | "blocked"
        | "on_hold"
        | "ready_for_internal_sign_off"
        | "ready_for_client_sign_off"
        | "rejected"
        | "approved"
        | "delivered"
        | "waiting_for_client_approval"
      deliverable_type:
        | "email_newsletter"
        | "email_template"
        | "whatsapp_template"
        | "content_plan"
        | "ad_creative"
        | "design_asset"
        | "performance_report"
        | "ad_hoc"
        | "ad_creative_only"
        | "ad_copy_only"
        | "case_study"
        | "brochure"
        | "brand_kit"
        | "website"
        | "landing_page"
        | "thank_you_page"
      employment_status:
        | "full_time"
        | "freelance"
        | "probation"
        | "part_time"
        | "contractor"
        | "intern"
      forge_bug_severity: "low" | "medium" | "high" | "critical"
      forge_bug_status:
        | "open"
        | "triaged"
        | "in_progress"
        | "fixed"
        | "wont_fix"
        | "duplicate"
      forge_priority: "low" | "medium" | "high" | "urgent"
      forge_signoff_domain: "product" | "feature" | "security"
      forge_spec_phase: "discovery" | "design" | "build" | "test" | "ship"
      forge_spec_status:
        | "idea"
        | "scoped"
        | "triaged"
        | "approved"
        | "in_build"
        | "in_test"
        | "shipped"
        | "parked"
        | "rejected"
      roadmap_note_kind: "note" | "decision" | "action"
      roadmap_section_data_status:
        | "missing"
        | "prefilled"
        | "edited"
        | "confirmed"
      roadmap_section_key:
        | "overview"
        | "venue_story"
        | "current_situation"
        | "goals_targets"
        | "ideal_couple"
        | "positioning_usp"
        | "packages_pricing"
        | "website"
        | "brochure"
        | "content_social_assets"
        | "ads_funnel"
        | "crm_systems"
        | "enquiry_viewing_process"
        | "infrastructure_constraints"
        | "decisions"
        | "actions_next_steps"
        | "internal_notes"
      roadmap_section_visibility:
        | "internal_only"
        | "live_and_public"
        | "prep_only"
        | "live_only"
      roadmap_share_status: "internal" | "published" | "revoked"
      roadmap_workspace_status:
        | "pending_generation"
        | "generating"
        | "ready"
        | "in_progress"
        | "complete"
      service_category:
        | "retained_associate_contractor"
        | "hourly_support_contractor"
        | "independent_project_consultant"
      submission_status:
        | "draft"
        | "submitted"
        | "reviewing"
        | "approved"
        | "rejected"
      task_priority: "low" | "medium" | "high" | "urgent"
      task_source:
        | "onboarding"
        | "wedding_show"
        | "meeting"
        | "manual"
        | "offboarding"
        | "roadmap_workspace"
      task_status:
        | "todo"
        | "in_progress"
        | "done"
        | "blocked"
        | "waiting_on_client"
      venue_duration: "12_weeks" | "6_months" | "12_months" | "monthly_rolling"
      venue_programme: "venue_in_a_box" | "venue_maximiser"
      venue_status:
        | "onboarding"
        | "held"
        | "active"
        | "paused"
        | "offboarding"
        | "churned"
        | "archived"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_department: [
        "founders",
        "account_managers",
        "venue_specialists",
        "ads_specialists",
        "venueflow_experts",
        "creative_strategist",
        "technical",
        "sales",
        "technical_assistants",
        "research_and_development",
      ],
      app_role: [
        "admin",
        "account_manager",
        "venue_specialist",
        "ads_specialist",
        "venueflow_expert",
        "creative_strategist",
        "technical_assistant",
        "sales",
        "support_admin",
        "lead_strategist",
        "creative_designer",
        "senior_venueflow_expert",
        "senior_account_manager",
        "venueflow_developer",
      ],
      comment_entity_type: [
        "deliverable",
        "wedding_show",
        "task",
        "venue_performance",
        "discussion_note",
        "focus_item",
        "venue_feedback",
        "brain_resource",
        "brain_playbook",
        "brain_sop",
        "leave_request",
        "notice",
        "intake_review",
        "support_escalation",
        "support_ticket",
        "call_note",
        "buddy_coffee",
        "venue",
        "expense",
        "content_plan_post",
        "invoice",
        "issue_report",
        "careers_applicant",
      ],
      deliverable_status: [
        "not_started",
        "in_progress",
        "ready_for_am_review",
        "rejected_by_am",
        "ready_for_client_review",
        "rejected_by_client",
        "signed_off",
        "complete",
        "archived",
        "waiting_on_client",
        "blocked",
        "on_hold",
        "ready_for_internal_sign_off",
        "ready_for_client_sign_off",
        "rejected",
        "approved",
        "delivered",
        "waiting_for_client_approval",
      ],
      deliverable_type: [
        "email_newsletter",
        "email_template",
        "whatsapp_template",
        "content_plan",
        "ad_creative",
        "design_asset",
        "performance_report",
        "ad_hoc",
        "ad_creative_only",
        "ad_copy_only",
        "case_study",
        "brochure",
        "brand_kit",
        "website",
        "landing_page",
        "thank_you_page",
      ],
      employment_status: [
        "full_time",
        "freelance",
        "probation",
        "part_time",
        "contractor",
        "intern",
      ],
      forge_bug_severity: ["low", "medium", "high", "critical"],
      forge_bug_status: [
        "open",
        "triaged",
        "in_progress",
        "fixed",
        "wont_fix",
        "duplicate",
      ],
      forge_priority: ["low", "medium", "high", "urgent"],
      forge_signoff_domain: ["product", "feature", "security"],
      forge_spec_phase: ["discovery", "design", "build", "test", "ship"],
      forge_spec_status: [
        "idea",
        "scoped",
        "triaged",
        "approved",
        "in_build",
        "in_test",
        "shipped",
        "parked",
        "rejected",
      ],
      roadmap_note_kind: ["note", "decision", "action"],
      roadmap_section_data_status: [
        "missing",
        "prefilled",
        "edited",
        "confirmed",
      ],
      roadmap_section_key: [
        "overview",
        "venue_story",
        "current_situation",
        "goals_targets",
        "ideal_couple",
        "positioning_usp",
        "packages_pricing",
        "website",
        "brochure",
        "content_social_assets",
        "ads_funnel",
        "crm_systems",
        "enquiry_viewing_process",
        "infrastructure_constraints",
        "decisions",
        "actions_next_steps",
        "internal_notes",
      ],
      roadmap_section_visibility: [
        "internal_only",
        "live_and_public",
        "prep_only",
        "live_only",
      ],
      roadmap_share_status: ["internal", "published", "revoked"],
      roadmap_workspace_status: [
        "pending_generation",
        "generating",
        "ready",
        "in_progress",
        "complete",
      ],
      service_category: [
        "retained_associate_contractor",
        "hourly_support_contractor",
        "independent_project_consultant",
      ],
      submission_status: [
        "draft",
        "submitted",
        "reviewing",
        "approved",
        "rejected",
      ],
      task_priority: ["low", "medium", "high", "urgent"],
      task_source: [
        "onboarding",
        "wedding_show",
        "meeting",
        "manual",
        "offboarding",
        "roadmap_workspace",
      ],
      task_status: [
        "todo",
        "in_progress",
        "done",
        "blocked",
        "waiting_on_client",
      ],
      venue_duration: ["12_weeks", "6_months", "12_months", "monthly_rolling"],
      venue_programme: ["venue_in_a_box", "venue_maximiser"],
      venue_status: [
        "onboarding",
        "held",
        "active",
        "paused",
        "offboarding",
        "churned",
        "archived",
      ],
    },
  },
} as const
