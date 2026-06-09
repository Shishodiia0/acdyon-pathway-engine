import { createClient, SupabaseClient } from '@supabase/supabase-js';

let _client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (_client) return _client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url === 'your_supabase_project_url') {
    throw new Error(
      'Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local',
    );
  }
  _client = createClient(url, key);
  return _client;
}

export { getClient as supabase };

export type SubmissionRow = {
  id: string;
  full_name: string;
  email: string;
  highest_qualification: string;
  years_experience: number;
  current_profession: string;
  career_goal: string;
  recommendation: string;
  recommendation_reason: string;
  created_at: string;
};
