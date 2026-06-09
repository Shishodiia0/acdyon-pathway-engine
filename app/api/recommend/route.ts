import { NextRequest, NextResponse } from 'next/server';
import { generateRecommendation, ProfileInput } from '@/lib/recommendationEngine';
import { supabase as getSupabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, highestQualification, yearsExperience, currentProfession, careerGoal } = body;

    // Validate required fields
    if (!fullName || !email || !highestQualification || yearsExperience === undefined || !currentProfession || !careerGoal) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const profile: ProfileInput = {
      fullName,
      email,
      highestQualification,
      yearsExperience: Number(yearsExperience),
      currentProfession,
      careerGoal,
    };

    // Generate recommendation
    const result = generateRecommendation(profile);

    // Save to Supabase
    const { data, error } = await getSupabase()
      .from('submissions')
      .insert([
        {
          full_name: fullName,
          email,
          highest_qualification: highestQualification,
          years_experience: Number(yearsExperience),
          current_profession: currentProfession,
          career_goal: careerGoal,
          recommendation: result.recommendation,
          recommendation_reason: result.reason,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json({ error: 'Failed to save submission. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      submissionId: data.id,
      recommendation: result.recommendation,
      reason: result.reason,
      nextSteps: result.nextSteps,
      badge: result.badge,
      color: result.color,
      profile: {
        fullName,
        careerGoal,
        highestQualification,
        yearsExperience,
      },
    });
  } catch (err) {
    console.error('Recommend API error:', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
