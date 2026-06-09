import { NextResponse } from 'next/server';
import { supabase as getSupabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { data, error } = await getSupabase()
      .from('submissions')
      .select('id, full_name, email, career_goal, recommendation, created_at, highest_qualification, years_experience, current_profession')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Supabase fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch submissions.' }, { status: 500 });
    }

    return NextResponse.json({ submissions: data });
  } catch (err) {
    console.error('Submissions API error:', err);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
