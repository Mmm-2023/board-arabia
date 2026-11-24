import type { StoredAvatarStyle } from './avatarStyle.ts'

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      applications: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          full_name: string | null
          email: string | null
          phone: string | null
          turnover: string
          fo_aum: string | null
          investable_capacity_usd: number | null
          include_in_public_aggregates: boolean
          companies: string
          job_titles: string
          linkedin_url: string | null
          calendar_slot: string | null
          status: 'pending' | 'verified' | 'declined' | 'accepted' | 'rejected' | 'admitted'
          notes: string | null
          invite_event_id: string | null
          invite_sent_at: string | null
          decision_at: string | null
          decision_by: string | null
          founding_seat: 'ksa' | 'intl' | null
          member_user_id: string | null
          admitted_at: string | null
          admitted_by: string | null
          invited_by_member_id: string | null
          invite_token_id: string | null
          invite_reason: string | null
          ft_source: string | null
          ft_medium: string | null
          ft_campaign: string | null
          ft_content: string | null
          ft_term: string | null
          ft_referrer_host: string | null
          ft_landing_path: string | null
          ft_at: string | null
          lt_source: string | null
          lt_medium: string | null
          lt_campaign: string | null
          analytics_id: string | null
          attribution_version: number | null
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name?: string | null
          email?: string | null
          phone?: string | null
          turnover: string
          fo_aum?: string | null
          investable_capacity_usd?: number | null
          include_in_public_aggregates?: boolean
          companies: string
          job_titles: string
          linkedin_url?: string | null
          calendar_slot?: string | null
          status?: 'pending' | 'verified' | 'declined' | 'accepted' | 'rejected' | 'admitted'
          notes?: string | null
          invite_event_id?: string | null
          invite_sent_at?: string | null
          decision_at?: string | null
          decision_by?: string | null
          founding_seat?: 'ksa' | 'intl' | null
          member_user_id?: string | null
          admitted_at?: string | null
          admitted_by?: string | null
          invited_by_member_id?: string | null
          invite_token_id?: string | null
          invite_reason?: string | null
          ft_source?: string | null
          ft_medium?: string | null
          ft_campaign?: string | null
          ft_content?: string | null
          ft_term?: string | null
          ft_referrer_host?: string | null
          ft_landing_path?: string | null
          ft_at?: string | null
          lt_source?: string | null
          lt_medium?: string | null
          lt_campaign?: string | null
          analytics_id?: string | null
          attribution_version?: number | null
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          full_name?: string | null
          email?: string | null
          phone?: string | null
          turnover?: string
          fo_aum?: string | null
          investable_capacity_usd?: number | null
          include_in_public_aggregates?: boolean
          companies?: string
          job_titles?: string
          linkedin_url?: string | null
          calendar_slot?: string | null
          status?: 'pending' | 'verified' | 'declined' | 'accepted' | 'rejected' | 'admitted'
          notes?: string | null
          invite_event_id?: string | null
          invite_sent_at?: string | null
          decision_at?: string | null
          decision_by?: string | null
          founding_seat?: 'ksa' | 'intl' | null
          member_user_id?: string | null
          admitted_at?: string | null
          admitted_by?: string | null
          invited_by_member_id?: string | null
          invite_token_id?: string | null
          invite_reason?: string | null
          ft_source?: string | null
          ft_medium?: string | null
          ft_campaign?: string | null
          ft_content?: string | null
          ft_term?: string | null
          ft_referrer_host?: string | null
          ft_landing_path?: string | null
          ft_at?: string | null
          lt_source?: string | null
          lt_medium?: string | null
          lt_campaign?: string | null
          analytics_id?: string | null
          attribution_version?: number | null
        }
        Relationships: []
      }
      members: {
        Row: {
          user_id: string
          application_id: string | null
          email: string
          seat: 'ksa' | 'intl' | 'sponsor'
          status: 'invited' | 'active' | 'suspended'
          must_set_password: boolean
          invited_at: string
          invited_by: string | null
          invites_granted: number
          invites_remaining: number
          is_demo: boolean
          tier: 'founding' | 'member'
          tiers: string[]
          founding_number: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          application_id?: string | null
          email: string
          seat: 'ksa' | 'intl' | 'sponsor'
          status?: 'invited' | 'active' | 'suspended'
          must_set_password?: boolean
          invited_at?: string
          invited_by?: string | null
          invites_granted?: number
          invites_remaining?: number
          is_demo?: boolean
          tier?: 'founding' | 'member'
          tiers?: string[]
          founding_number?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          application_id?: string | null
          email?: string
          seat?: 'ksa' | 'intl' | 'sponsor'
          status?: 'invited' | 'active' | 'suspended'
          must_set_password?: boolean
          invited_at?: string
          invited_by?: string | null
          invites_granted?: number
          invites_remaining?: number
          is_demo?: boolean
          tier?: 'founding' | 'member'
          tiers?: string[]
          founding_number?: number | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      member_invites: {
        Row: {
          id: string
          token: string
          inviter_member_id: string
          channel: 'email' | 'whatsapp'
          status: 'pending' | 'opened' | 'applied' | 'accepted' | 'rejected' | 'admitted'
          recipient_email: string | null
          recipient_phone: string | null
          recipient_name: string | null
          application_id: string | null
          expires_at: string
          opened_at: string | null
          applied_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          token: string
          inviter_member_id: string
          channel: 'email' | 'whatsapp'
          status?: 'pending' | 'opened' | 'applied' | 'accepted' | 'rejected' | 'admitted'
          recipient_email?: string | null
          recipient_phone?: string | null
          recipient_name?: string | null
          application_id?: string | null
          expires_at: string
          opened_at?: string | null
          applied_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          token?: string
          inviter_member_id?: string
          channel?: 'email' | 'whatsapp'
          status?: 'pending' | 'opened' | 'applied' | 'accepted' | 'rejected' | 'admitted'
          recipient_email?: string | null
          recipient_phone?: string | null
          recipient_name?: string | null
          application_id?: string | null
          expires_at?: string
          opened_at?: string | null
          applied_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          user_id: string
          full_name: string | null
          headline: string | null
          company: string | null
          location: string | null
          city_key: string | null
          linkedin_url: string | null
          bio: string | null
          phone: string | null
          calendar_url: string | null
          investable_capacity_usd: number | null
          fo_aum_usd: number | null
          turnover_usd: number | null
          capacity_currency: string
          include_in_public_aggregates: boolean
          capacity_verified: boolean
          avatar_path: string | null
          avatar_style: StoredAvatarStyle
          availability: 'open' | 'selective' | 'at_capacity' | null
          sector_tags: string[]
          vision_themes: string[]
          can_help_with: string[]
          can_help_line: string | null
          looking_for: string[]
          looking_for_line: string | null
          languages: string[]
          updated_at: string
        }
        Insert: {
          user_id: string
          full_name?: string | null
          headline?: string | null
          company?: string | null
          location?: string | null
          city_key?: string | null
          linkedin_url?: string | null
          bio?: string | null
          phone?: string | null
          calendar_url?: string | null
          investable_capacity_usd?: number | null
          fo_aum_usd?: number | null
          turnover_usd?: number | null
          capacity_currency?: string
          include_in_public_aggregates?: boolean
          capacity_verified?: boolean
          avatar_path?: string | null
          avatar_style?: StoredAvatarStyle
          availability?: 'open' | 'selective' | 'at_capacity' | null
          sector_tags?: string[]
          vision_themes?: string[]
          can_help_with?: string[]
          can_help_line?: string | null
          looking_for?: string[]
          looking_for_line?: string | null
          languages?: string[]
          updated_at?: string
        }
        Update: {
          user_id?: string
          full_name?: string | null
          headline?: string | null
          company?: string | null
          location?: string | null
          city_key?: string | null
          linkedin_url?: string | null
          bio?: string | null
          phone?: string | null
          calendar_url?: string | null
          investable_capacity_usd?: number | null
          fo_aum_usd?: number | null
          turnover_usd?: number | null
          capacity_currency?: string
          include_in_public_aggregates?: boolean
          capacity_verified?: boolean
          avatar_path?: string | null
          avatar_style?: StoredAvatarStyle
          availability?: 'open' | 'selective' | 'at_capacity' | null
          sector_tags?: string[]
          vision_themes?: string[]
          can_help_with?: string[]
          can_help_line?: string | null
          looking_for?: string[]
          looking_for_line?: string | null
          languages?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      platform_stats: {
        Row: {
          id: number
          investment_capability_usd: number | null
          fo_aum_usd: number | null
          turnover_usd: number | null
          founding_admitted_count: number
          founding_ksa_count: number
          founding_intl_count: number
          contributors_investment_n: number
          contributors_fo_n: number
          contributors_turnover_n: number
          updated_at: string
        }
        Insert: {
          id?: number
          investment_capability_usd?: number | null
          fo_aum_usd?: number | null
          turnover_usd?: number | null
          founding_admitted_count?: number
          founding_ksa_count?: number
          founding_intl_count?: number
          contributors_investment_n?: number
          contributors_fo_n?: number
          contributors_turnover_n?: number
          updated_at?: string
        }
        Update: {
          id?: number
          investment_capability_usd?: number | null
          fo_aum_usd?: number | null
          turnover_usd?: number | null
          founding_admitted_count?: number
          founding_ksa_count?: number
          founding_intl_count?: number
          contributors_investment_n?: number
          contributors_fo_n?: number
          contributors_turnover_n?: number
          updated_at?: string
        }
        Relationships: []
      }
      staff_users: {
        Row: {
          user_id: string
          email: string
          role: 'staff' | 'master'
          created_at: string
        }
        Insert: {
          user_id: string
          email: string
          role?: 'staff' | 'master'
          created_at?: string
        }
        Update: {
          user_id?: string
          email?: string
          role?: 'staff' | 'master'
          created_at?: string
        }
        Relationships: []
      }
      email_events: {
        Row: {
          id: string
          created_at: string
          application_id: string | null
          kind: string
          recipient: string
          subject: string
          status: string
          provider: string | null
          provider_id: string | null
          detail: string | null
          payload: Json | null
        }
        Insert: {
          id?: string
          created_at?: string
          application_id?: string | null
          kind: string
          recipient: string
          subject: string
          status?: string
          provider?: string | null
          provider_id?: string | null
          detail?: string | null
          payload?: Json | null
        }
        Update: {
          id?: string
          created_at?: string
          application_id?: string | null
          kind?: string
          recipient?: string
          subject?: string
          status?: string
          provider?: string | null
          provider_id?: string | null
          detail?: string | null
          payload?: Json | null
        }
        Relationships: []
      }
      due_diligence_decks: {
        Row: {
          id: string
          member_id: string
          storage_path: string
          file_name: string
          mime_type: string
          byte_size: number
          company_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          member_id: string
          storage_path: string
          file_name: string
          mime_type: string
          byte_size: number
          company_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          member_id?: string
          storage_path?: string
          file_name?: string
          mime_type?: string
          byte_size?: number
          company_url?: string | null
          created_at?: string
        }
        Relationships: []
      }
      due_diligence_jobs: {
        Row: {
          id: string
          deck_id: string
          member_id: string
          status: 'queued' | 'reading' | 'checking' | 'writing' | 'ready' | 'failed'
          progress: number
          error: string | null
          model_id: string | null
          model_skip_reason: string | null
          pipeline_step: string
          step_claim: string | null
          pipeline: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          deck_id: string
          member_id: string
          status?: 'queued' | 'reading' | 'checking' | 'writing' | 'ready' | 'failed'
          progress?: number
          error?: string | null
          model_id?: string | null
          model_skip_reason?: string | null
          pipeline_step?: string
          step_claim?: string | null
          pipeline?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          deck_id?: string
          member_id?: string
          status?: 'queued' | 'reading' | 'checking' | 'writing' | 'ready' | 'failed'
          progress?: number
          error?: string | null
          model_id?: string | null
          model_skip_reason?: string | null
          pipeline_step?: string
          step_claim?: string | null
          pipeline?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      due_diligence_reports: {
        Row: {
          id: string
          job_id: string
          deck_id: string
          member_id: string
          file_name: string
          company_label: string
          sector_label: string
          ask_label: string
          disclaimer: string
          publicly_consistent_pct: number | null
          not_publicly_verifiable_pct: number | null
          claims: Json
          sources: Json
          next_steps: Json
          analysis: Json | null
          analysis_status: string
          model_id: string | null
          model_skip_reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          job_id: string
          deck_id: string
          member_id: string
          file_name: string
          company_label: string
          sector_label: string
          ask_label: string
          disclaimer: string
          publicly_consistent_pct?: number | null
          not_publicly_verifiable_pct?: number | null
          claims: Json
          sources: Json
          next_steps: Json
          analysis?: Json | null
          analysis_status?: string
          model_id?: string | null
          model_skip_reason?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          deck_id?: string
          member_id?: string
          file_name?: string
          company_label?: string
          sector_label?: string
          ask_label?: string
          disclaimer?: string
          publicly_consistent_pct?: number | null
          not_publicly_verifiable_pct?: number | null
          claims?: Json
          sources?: Json
          next_steps?: Json
          analysis?: Json | null
          analysis_status?: string
          model_id?: string | null
          model_skip_reason?: string | null
          created_at?: string
        }
        Relationships: []
      }
      candidates: {
        Row: {
          user_id: string
          email: string
          full_name: string
          role: 'chairperson' | 'board_member' | 'c_suite' | 'other'
          region: 'ksa_gcc' | 'intl'
          request_state: 'open' | 'submitted' | 'in_review' | 'needs_info' | 'review_call' | 'waitlisted' | 'approved' | 'declined' | 'closed'
          email_verified_at: string | null
          owner: string | null
          submitted_at: string | null
          board_seats: string | null
          company_name: string | null
          job_title: string | null
          company_website: string | null
          linkedin_url: string | null
          scale_kind: 'turnover' | 'aum' | null
          scale_band: string | null
          sector_tags: string[] | null
          vision_tags: string[] | null
          statement: string | null
          cr_number: string | null
          cr_country: string | null
          referral_name: string | null
          invited_by_member_id: string | null
          invite_token_id: string | null
          invite_reason: string | null
          investable_capacity_usd: number | null
          include_in_public_aggregates: boolean | null
          phone: string | null
          ft_source: string | null
          ft_medium: string | null
          ft_campaign: string | null
          ft_content: string | null
          ft_term: string | null
          ft_referrer_host: string | null
          ft_landing_path: string | null
          ft_at: string | null
          lt_source: string | null
          lt_medium: string | null
          lt_campaign: string | null
          analytics_id: string | null
          attribution_version: number | null
          needs_info_items: string[] | null
          needs_info_question: string | null
          needs_info_reply: string | null
          needs_info_at: string | null
          decision_reason: string | null
          decision_note: string | null
          decided_at: string | null
          declined_until: string | null
          waitlist_revisit_at: string | null
          approved_at: string | null
          closed_reason: string | null
          review_seat: 'ksa' | 'intl' | null
          review_tier: 'founding' | 'member' | null
          linkedin_checked: boolean
          cr_checked: boolean
          capacity_verified: boolean
          state_changed_at: string | null
          consent_at: string | null
          checklist_reminded_at: string | null
          free_webmail: boolean
          retention_reminded_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          email: string
          full_name: string
          role: 'chairperson' | 'board_member' | 'c_suite' | 'other'
          region: 'ksa_gcc' | 'intl'
          request_state?: 'open' | 'submitted' | 'in_review' | 'needs_info' | 'review_call' | 'waitlisted' | 'approved' | 'declined' | 'closed'
          invite_reason?: string | null
          ft_source?: string | null
          ft_medium?: string | null
          ft_campaign?: string | null
          ft_content?: string | null
          ft_term?: string | null
          ft_referrer_host?: string | null
          ft_landing_path?: string | null
          ft_at?: string | null
          lt_source?: string | null
          lt_medium?: string | null
          lt_campaign?: string | null
          analytics_id?: string | null
          attribution_version?: number | null
        }
        Update: {
          full_name?: string
          role?: 'chairperson' | 'board_member' | 'c_suite' | 'other'
          region?: 'ksa_gcc' | 'intl'
          email_verified_at?: string | null
          invited_by_member_id?: string | null
          invite_token_id?: string | null
          invite_reason?: string | null
          board_seats?: string | null
          company_name?: string | null
          job_title?: string | null
          company_website?: string | null
          linkedin_url?: string | null
          scale_kind?: 'turnover' | 'aum' | null
          scale_band?: string | null
          sector_tags?: string[] | null
          vision_tags?: string[] | null
          statement?: string | null
          cr_number?: string | null
          cr_country?: string | null
          referral_name?: string | null
          investable_capacity_usd?: number | null
          include_in_public_aggregates?: boolean | null
          phone?: string | null
          linkedin_checked?: boolean
          cr_checked?: boolean
          checklist_reminded_at?: string | null
          waitlist_revisit_at?: string | null
        }
        Relationships: []
      }
      candidate_events: {
        Row: {
          id: string
          candidate_user_id: string
          kind: string
          detail: Json
          actor_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          candidate_user_id: string
          kind: string
          detail?: Json
          actor_id?: string | null
        }
        Update: {
          detail?: Json
        }
        Relationships: []
      }
      candidate_notes: {
        Row: {
          id: string
          candidate_user_id: string
          author_id: string
          body: string
          created_at: string
        }
        Insert: {
          candidate_user_id: string
          author_id: string
          body: string
        }
        Update: {
          body?: string
        }
        Relationships: []
      }
      ai_report_operator: {
        Row: {
          id: number
          entity: string
          cr: string
        }
        Insert: {
          id?: number
          entity: string
          cr: string
        }
        Update: {
          entity?: string
          cr?: string
        }
        Relationships: []
      }
      majlis_rsvps: {
        Row: {
          id: string
          event_id: string
          member_id: string
          status: 'registered' | 'waitlist' | 'cancelled' | 'maybe' | 'declined'
          waitlist_position: number | null
          registered_at: string
          cancelled_at: string | null
        }
        Insert: {
          id?: string
          event_id: string
          member_id: string
          status: 'registered' | 'waitlist' | 'cancelled' | 'maybe' | 'declined'
          waitlist_position?: number | null
          registered_at?: string
          cancelled_at?: string | null
        }
        Update: {
          status?: 'registered' | 'waitlist' | 'cancelled' | 'maybe' | 'declined'
          waitlist_position?: number | null
          cancelled_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      majlis_events_member: {
        Row: {
          id: string
          host_member_id: string | null
          title: string
          description: string
          region: string
          focus_tags: string[]
          starts_at: string
          ends_at: string
          timezone: string
          capacity: number
          venue_name: string
          venue_address: string | null
          venue_visibility: string
          status: 'pending_approval' | 'published' | 'rejected' | 'cancelled' | 'hidden'
          rejection_feedback: string | null
          admin_note: string | null
          approved_at: string | null
          created_at: string
          map_lat: number | null
          map_lng: number | null
          rsvp_opens_at: string | null
          founding_priority_ends_at: string | null
          featured: boolean
          sponsor_label: string | null
          cancelled_at: string | null
          cancel_reason: string | null
          registered_count: number
          waitlist_count: number
          my_rsvp_status: 'registered' | 'waitlist' | 'cancelled' | 'maybe' | 'declined' | null
          my_waitlist_position: number | null
          host_avatar_style: StoredAvatarStyle | null
          host_avatar_path: string | null
          host_full_name: string | null
          maybe_count: number | null
          format: 'in_person' | 'virtual'
          meet_url: string | null
          meet_sync_status: string | null
          meet_sync_detail: string | null
          meet_fallback_url: string | null
        }
        Relationships: []
      }
      majlis_events_sponsor: {
        Row: {
          id: string
          title: string
          description: string
          region: string
          focus_tags: string[]
          starts_at: string
          ends_at: string
          timezone: string
          capacity: number
          venue_name: string
          status: 'published'
          map_lat: number | null
          map_lng: number | null
          rsvp_opens_at: string | null
          founding_priority_ends_at: string | null
          featured: boolean
          sponsor_label: string | null
          registered_count: number
          waitlist_count: number
        }
        Relationships: []
      }
      marketing_campaigns: {
        Row: {
          id: string
          campaign: string
          channel: string
          month: string
          spend_sar: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          campaign: string
          channel: string
          month: string
          spend_sar?: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          campaign?: string
          channel?: string
          month?: string
          spend_sar?: number
          notes?: string | null
          created_at?: string
        }
        Relationships: []
      }
      member_notifications: {
        Row: {
          id: string
          member_id: string
          kind: 'board_seat_match' | 'board_seat_applicant' | 'message' | 'tracker_reminder'
          ref_id: string | null
          title: string
          body: string
          created_at: string
          read_at: string | null
        }
        Insert: {
          id?: string
          member_id: string
          kind: 'board_seat_match' | 'board_seat_applicant' | 'message' | 'tracker_reminder'
          ref_id?: string | null
          title: string
          body?: string
          created_at?: string
          read_at?: string | null
        }
        Update: {
          read_at?: string | null
        }
        Relationships: []
      }
      member_notification_prefs: {
        Row: {
          member_id: string
          board_seat_nudges: boolean
          push_enabled: boolean
        }
        Insert: {
          member_id: string
          board_seat_nudges?: boolean
          push_enabled?: boolean
        }
        Update: {
          board_seat_nudges?: boolean
          push_enabled?: boolean
        }
        Relationships: []
      }
      member_push_tokens: {
        Row: {
          member_id: string
          platform: 'ios' | 'android'
          token: string
          created_at: string
          last_seen_at: string
          revoked_at: string | null
        }
        Insert: {
          member_id: string
          platform: 'ios' | 'android'
          token: string
          created_at?: string
          last_seen_at?: string
          revoked_at?: string | null
        }
        Update: {
          platform?: 'ios' | 'android'
          last_seen_at?: string
          revoked_at?: string | null
        }
        Relationships: []
      }
      majlis_roster: {
        Row: {
          id: string
          event_id: string
          member_id: string
          status: 'registered' | 'waitlist' | 'cancelled'
          waitlist_position: number | null
          registered_at: string
          cancelled_at: string | null
          email: string | null
          full_name: string | null
          avatar_style: StoredAvatarStyle | null
          avatar_path: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      founding_capacity: {
        Args: Record<string, never>
        Returns: Json
      }
      list_account_closure_notices: {
        Args: Record<string, never>
        Returns: Json
      }
      marketing_funnel_counts: {
        Args: {
          p_from: string
          p_to: string
          p_channel?: string
        }
        Returns: Json
      }
      list_staff_directory: {
        Args: Record<string, never>
        Returns: {
          email: string
          role: string
          created_at: string
          user_id: string
          display_name: string | null
        }[]
      }
      staff_set_role: {
        Args: { p_user: string; p_role: string }
        Returns: Json
      }
      staff_remove: {
        Args: { p_user: string }
        Returns: Json
      }
      set_member_tiers: {
        Args: {
          p_user_id: string
          p_tiers: string[]
        }
        Returns: Json
      }
      staff_set_avatar_style: {
        Args: {
          p_user_id: string
          p_style: string
        }
        Returns: undefined
      }
      staff_set_member_capacity: {
        Args: {
          p_user_id: string
          p_investable_capacity_usd: number | null
          p_fo_aum_usd: number | null
          p_turnover_usd: number | null
          p_include_in_public_aggregates: boolean
          p_capacity_verified: boolean
        }
        Returns: undefined
      }
      lookup_member_invite: {
        Args: { p_token: string }
        Returns: Json
      }
      majlis_consume_apply_slot: {
        Args: { p_member: string }
        Returns: undefined
      }
      due_diligence_consume_run: {
        Args: { p_member: string }
        Returns: undefined
      }
      delete_own_due_diligence_report: {
        Args: { p_report_id: string }
        Returns: Json
      }
      list_directory: {
        Args: Record<string, never>
        Returns: Json
      }
      list_member_mandates: {
        Args: Record<string, never>
        Returns: Json
      }
      request_mandate_intro: {
        Args: { p_mandate_id: string }
        Returns: Json
      }
      request_member_intro: {
        Args: { p_target_id: string; p_reason: string; p_ask_desk?: boolean }
        Returns: Json
      }
      respond_member_intro: {
        Args: { p_intro_id: string; p_decision: string }
        Returns: Json
      }
      list_accepted_intro_contacts: {
        Args: Record<string, never>
        Returns: Json
      }
      my_intro_quota: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_list_desk_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_mark_desk_intro_sent: {
        Args: { p_intro_id: string; p_note?: string }
        Returns: Json
      }
      staff_get_intro_monthly_limit: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_set_intro_monthly_limit: {
        Args: { p_limit: number }
        Returns: Json
      }
      staff_intro_funnel: {
        Args: { p_from: string; p_to: string }
        Returns: Json
      }
      staff_list_intro_deals: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_set_intro_deal: {
        Args: { p_intro_id: string; p_started: boolean }
        Returns: Json
      }
      list_my_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      list_my_intro_suggestions: {
        Args: Record<string, never>
        Returns: Json
      }
      record_intro_meet: {
        Args: { p_intro_id: string; p_outcome: string }
        Returns: Json
      }
      staff_list_all_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      list_member_rooms: {
        Args: Record<string, never>
        Returns: Json
      }
      list_my_deal_rooms: {
        Args: Record<string, never>
        Returns: Json
      }
      search_deal_room_directory: {
        Args: { p_query: string }
        Returns: Json
      }
      list_member_home_activity: {
        Args: Record<string, never>
        Returns: Json
      }
      list_trusted_partners: {
        Args: Record<string, never>
        Returns: Json
      }
      list_partner_categories: {
        Args: Record<string, never>
        Returns: Json
      }
      submit_partner_interest: {
        Args: { p_name: string; p_firm: string; p_category: string; p_note: string }
        Returns: Json
      }
      staff_list_trusted_partners: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_save_trusted_partner: {
        Args: {
          p_id: string | null
          p_name: string
          p_blurb: string
          p_monogram: string
          p_is_demo: boolean
          p_category_slug: string | null
          p_offer: string | null
          p_sponsor_user_id: string | null
        }
        Returns: Json
      }
      staff_set_trusted_partner_published: {
        Args: { p_id: string; p_published: boolean }
        Returns: Json
      }
      staff_reorder_trusted_partners: {
        Args: { p_ids: string[] }
        Returns: Json
      }
      staff_set_trusted_partner_logo: {
        Args: { p_id: string; p_logo_path: string | null }
        Returns: Json
      }
      staff_list_sponsor_options: {
        Args: Record<string, never>
        Returns: Json
      }
      list_sponsor_showcase: {
        Args: Record<string, never>
        Returns: Json
      }
      my_majlis_applications: {
        Args: Record<string, never>
        Returns: Json
      }
      majlis_join_for_me: {
        Args: { p_event: string }
        Returns: Json
      }
      submit_own_majlis_application: {
        Args: { p_event: string; p_snapshot: Json; p_consent: string }
        Returns: Json
      }
      list_public_majlis: {
        Args: Record<string, never>
        Returns: Json
      }
      review_majlis_application: {
        Args: { p_id: string; p_decision: string }
        Returns: Json
      }
      staff_list_majlis_requests: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_majlis_request_drafts: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_save_majlis_request_draft: {
        Args: { p_kind: string; p_subject: string; p_body: string }
        Returns: Json
      }
      request_sponsor_intro: {
        Args: { p_partner_id: string }
        Returns: Json
      }
      sponsor_intro_counts: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_list_sponsor_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_decide_sponsor_intro: {
        Args: { p_intro_id: string; p_decision: string }
        Returns: Json
      }
      staff_list_partner_interest: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_mark_partner_interest_seen: {
        Args: { p_id: string }
        Returns: Json
      }
      list_landing_preview_deals: {
        Args: Record<string, never>
        Returns: Json
      }
      landing_platform_totals: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_list_mandate_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_list_mandates: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_list_profiles: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_create_mandate: {
        Args: {
          p_sector: string
          p_deal_type: string
          p_ticket_band: string
          p_geography: string
          p_stage: string
          p_one_liner: string
          p_company_name: string
          p_exact_amount: string
          p_terms: string
          p_contact_name: string
          p_contact_email: string
          p_contact_phone: string
          p_deck_url: string | null
          p_narrative: string
          p_sector_tags: string[]
          p_vision_themes: string[]
        }
        Returns: Json
      }
      staff_list_mandate_matches: {
        Args: { p_mandate_id: string }
        Returns: Json
      }
      staff_decide_mandate_intro: {
        Args: { p_intro_id: string; p_decision: string }
        Returns: Json
      }
      list_re_opportunities: {
        Args: Record<string, never>
        Returns: Json
      }
      list_re_partners: {
        Args: Record<string, never>
        Returns: Json
      }
      get_my_re_appetite: {
        Args: Record<string, never>
        Returns: Json
      }
      save_my_re_appetite: {
        Args: {
          p_ticket_band: string
          p_cities: string[]
          p_asset_classes: string[]
          p_capital_roles: string[]
        }
        Returns: Json
      }
      staff_list_re_appetites: {
        Args: Record<string, never>
        Returns: Json
      }
      request_re_opportunity_intro: {
        Args: { p_opportunity_id: string }
        Returns: Json
      }
      express_re_club_interest: {
        Args: { p_opportunity_id: string }
        Returns: Json
      }
      my_re_club_interest: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_list_re_club_interest: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_open_re_club_room: {
        Args: { p_opportunity_id: string }
        Returns: Json
      }
      staff_link_re_club_room: {
        Args: { p_opportunity_id: string; p_room_id: string }
        Returns: Json
      }
      staff_list_re_opportunity_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_decide_re_opportunity_intro: {
        Args: { p_intro_id: string; p_decision: string }
        Returns: Json
      }
      staff_save_re_opportunity: {
        Args: {
          p_id: string | null
          p_published: boolean
          p_sector: string
          p_city: string
          p_asset_class: string
          p_capital_role: string
          p_ticket_band: string
          p_one_liner: string
          p_sponsor_member_id: string | null
          p_counterparty_name: string
          p_terms: string
          p_contact_name: string
          p_contact_email: string
          p_contact_phone: string
          p_narrative: string
          p_foreign_ownership_path: string
          p_escrow_off_plan: string
          p_title_clarity: string
          p_white_land_exposure: string
          p_sort_order: number
        }
        Returns: Json
      }
      staff_set_re_opportunity_readiness: {
        Args: {
          p_id: string
          p_foreign_ownership_path: string
          p_escrow_off_plan: string
          p_title_clarity: string
          p_white_land_exposure: string
        }
        Returns: Json
      }
      request_re_partner_intro: {
        Args: { p_partner_id: string }
        Returns: Json
      }
      list_re_board_roles: {
        Args: Record<string, never>
        Returns: Json
      }
      request_re_board_role_intro: {
        Args: { p_role_id: string }
        Returns: Json
      }
      staff_list_re_board_role_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_decide_re_board_role_intro: {
        Args: { p_intro_id: string; p_decision: string }
        Returns: Json
      }
      staff_list_re_partner_intros: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_decide_re_partner_intro: {
        Args: { p_intro_id: string; p_decision: string }
        Returns: Json
      }
      staff_save_re_partner: {
        Args: {
          p_id: string | null
          p_published: boolean
          p_name: string
          p_kind: string
          p_city: string
          p_blurb: string
          p_contact_name: string
          p_contact_email: string
          p_contact_phone: string
          p_sort_order: number
        }
        Returns: Json
      }
      staff_assign_sponsor_category: {
        Args: { p_member_id: string; p_category_slug: string }
        Returns: Json
      }
      sponsor_desk: {
        Args: Record<string, never>
        Returns: Json
      }
      own_sponsor_welcome: {
        Args: Record<string, never>
        Returns: Json
      }
      dismiss_sponsor_welcome: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_sponsor_handovers: {
        Args: Record<string, never>
        Returns: Json
      }
      mark_sponsor_handed_over: {
        Args: { p_member_id: string; p_handed: boolean }
        Returns: Json
      }
      staff_list_sponsor_catalog: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_save_sponsor_package: {
        Args: {
          p_slug: string
          p_name: string
          p_price_label: string
          p_majlis_slots: number
          p_intro_credits: number
          p_room_credits: number
          p_active: boolean
          p_is_placeholder: boolean
        }
        Returns: Json
      }
      staff_assign_sponsor_package: {
        Args: { p_member_id: string; p_package_slug: string }
        Returns: Json
      }
      staff_set_majlis_presented_by: {
        Args: { p_event_id: string; p_member_id: string | null; p_label: string }
        Returns: Json
      }
      read_ai_tool_frame: {
        Args: Record<string, never>
        Returns: Json
      }
      set_ai_tool_retention: {
        Args: { p_days: number }
        Returns: Json
      }
      set_ai_tool_flag: {
        Args: { p_tool: string; p_enabled: boolean }
        Returns: Json
      }
      record_ai_tool_consent: {
        Args: { p_tool: string; p_job_id: string; p_copy_version: string }
        Returns: Json
      }
      list_own_ai_tool_jobs: {
        Args: { p_tool: string }
        Returns: Json
      }
      delete_own_ai_tool_job: {
        Args: { p_job_id: string }
        Returns: Json
      }
      set_due_diligence_report_admin_share: {
        Args: { p_report_id: string; p_share: boolean }
        Returns: Json
      }
      set_due_diligence_deck_admin_share: {
        Args: { p_deck_id: string; p_share: boolean }
        Returns: Json
      }
      set_ai_tool_result_admin_share: {
        Args: { p_job_id: string; p_share: boolean }
        Returns: Json
      }
      own_admin_share_state: {
        Args: { p_kind: string; p_id: string }
        Returns: Json
      }
      staff_private_work_counts: {
        Args: Record<string, never>
        Returns: Json
      }
      set_directory_hidden: {
        Args: { p_hidden: boolean }
        Returns: Json
      }
      set_show_card_to_sponsors: {
        Args: { p_show: boolean }
        Returns: Json
      }
      own_directory_visibility: {
        Args: Record<string, never>
        Returns: Json
      }
      download_my_data: {
        Args: Record<string, never>
        Returns: Json
      }
      read_dd_retention_copy: {
        Args: Record<string, never>
        Returns: boolean
      }
      set_dd_retention_copy: {
        Args: { p_on: boolean }
        Returns: Json
      }
      staff_read_membership_request: {
        Args: { p_user_id: string }
        Returns: Json
      }
      staff_read_member: {
        Args: { p_user_id: string }
        Returns: Json
      }
      staff_read_desk_intro: {
        Args: { p_intro_id: string }
        Returns: Json
      }
      staff_read_shared_item: {
        Args: { p_table: string; p_row_id: string }
        Returns: Json
      }
      staff_get_own_display_name: {
        Args: Record<string, never>
        Returns: string
      }
      staff_set_own_display_name: {
        Args: { p_name: string }
        Returns: string
      }
      staff_list_access_log: {
        Args: { p_member_id: string }
        Returns: Json
      }
      market_brief_for_member: {
        Args: Record<string, never>
        Returns: Json
      }
      market_brief_admin_state: {
        Args: Record<string, never>
        Returns: Json
      }
      market_brief_save_settings: {
        Args: {
          p_enabled: boolean
          p_members_visible: boolean
        }
        Returns: undefined
      }
      market_brief_save_outlet: {
        Args: {
          p_id: string | null
          p_name: string
          p_domain: string
          p_path_prefix: string | null
          p_enabled: boolean
        }
        Returns: string
      }
      market_brief_reorder_outlets: {
        Args: { p_ids: string[] }
        Returns: undefined
      }
      market_brief_set_publish: {
        Args: {
          p_brief_date: string
          p_next: string
        }
        Returns: undefined
      }
      my_weekly_digest: {
        Args: Record<string, never>
        Returns: Json
      }
      own_digest_preference: {
        Args: Record<string, never>
        Returns: Json
      }
      set_digest_email_opt_in: {
        Args: { p_opt_in: boolean }
        Returns: Json
      }
      staff_digest_issue: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_create_digest_draft: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_decide_digest_issue: {
        Args: { p_action: string }
        Returns: Json
      }
      staff_save_digest_draft: {
        Args: { p_payload: Json; p_audience: string[] }
        Returns: Json
      }
      staff_digest_sources: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_digest_mail_plan: {
        Args: { p_issue_id: string }
        Returns: Json
      }
      my_digest_notices: {
        Args: Record<string, never>
        Returns: Json
      }
      mark_my_digest_notice_read: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_create_board_seat: {
        Args: {
          p_seat_kind: string
          p_title: string
          p_sector: string
          p_capacity: string
          p_sector_tags: string[]
          p_regions: string[]
          p_organisation_name: string
          p_terms: string
          p_contact_name: string
          p_contact_email: string
          p_contact_phone: string
          p_narrative: string
        }
        Returns: Json
      }
      staff_edit_board_seat: {
        Args: {
          p_id: string
          p_seat_kind: string
          p_title: string
          p_sector: string
          p_capacity: string
          p_sector_tags: string[]
          p_regions: string[]
          p_organisation_name: string
          p_terms: string
          p_contact_name: string
          p_contact_email: string
          p_contact_phone: string
          p_narrative: string
        }
        Returns: Json
      }
      staff_publish_board_seat: {
        Args: { p_id: string }
        Returns: Json
      }
      staff_close_board_seat: {
        Args: { p_id: string }
        Returns: Json
      }
      staff_list_board_seats: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_list_board_seat_applicants: {
        Args: { p_role_id: string }
        Returns: Json
      }
      my_unread_notification: {
        Args: Record<string, never>
        Returns: Json
      }
      submit_member_board_seat: {
        Args: {
          p_seat_kind: string
          p_title: string
          p_sector: string
          p_capacity: string
          p_sector_tags: string[]
          p_regions: string[]
          p_organisation_name: string
          p_terms: string
          p_narrative: string
          p_skills_wanted?: string[]
        }
        Returns: Json
      }
      list_my_seat_suggestions: {
        Args: Record<string, never>
        Returns: Json
      }
      my_seat_match: {
        Args: { p_role_id: string }
        Returns: Json
      }
      list_people_for_my_seat: {
        Args: { p_role_id: string }
        Returns: Json
      }
      dismiss_seat_match: {
        Args: { p_role_id: string; p_person_id?: string | null }
        Returns: Json
      }
      restore_seat_match: {
        Args: { p_role_id: string; p_person_id?: string | null }
        Returns: Json
      }
      set_board_seat_skills: {
        Args: { p_id: string; p_skills: string[] }
        Returns: Json
      }
      staff_get_seat_suggestions: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_set_seat_suggestions: {
        Args: { p_enabled: boolean }
        Returns: Json
      }
      list_published_board_seats: {
        Args: Record<string, never>
        Returns: Json
      }
      get_board_seat: {
        Args: { p_id: string }
        Returns: Json
      }
      apply_to_board_seat: {
        Args: { p_role_id: string; p_note: string }
        Returns: Json
      }
      my_board_seat_applications: {
        Args: Record<string, never>
        Returns: Json
      }
      my_posted_board_seats: {
        Args: Record<string, never>
        Returns: Json
      }
      list_my_board_seat_shortlist: {
        Args: { p_role_id: string }
        Returns: Json
      }
      open_board_seat_introduction: {
        Args: { p_intro_id: string }
        Returns: Json
      }
      set_push_notifications: {
        Args: { p_enabled: boolean }
        Returns: Json
      }
      own_push_preference: {
        Args: Record<string, never>
        Returns: Json
      }
      register_push_token: {
        Args: { p_platform: string; p_token: string }
        Returns: Json
      }
      revoke_my_push_tokens: {
        Args: Record<string, never>
        Returns: Json
      }
      my_email_preferences: {
        Args: Record<string, never>
        Returns: Json
      }
      set_email_preference: {
        Args: { p_category: string; p_opt_in: boolean }
        Returns: Json
      }
      own_staff_notice_preference: {
        Args: Record<string, never>
        Returns: Json
      }
      email_unsubscribe: {
        Args: { p_token: string; p_source: string }
        Returns: Json
      }
      staff_upsert_campaign: {
        Args: {
          p_id: string | null
          p_kind: string
          p_category: string
          p_subject: string
          p_preheader: string
          p_body_text: string
          p_body_html: string | null
          p_audience: string[]
          p_digest_issue_id: string | null
        }
        Returns: Json
      }
      staff_approve_campaign: {
        Args: { p_id: string }
        Returns: Json
      }
      staff_set_email_master: {
        Args: { p_enabled: boolean }
        Returns: Json
      }
      staff_resume_email_pause: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_email_screen: {
        Args: Record<string, never>
        Returns: Json
      }
      staff_email_release_gate: {
        Args: { p_campaign_id: string }
        Returns: Json
      }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
