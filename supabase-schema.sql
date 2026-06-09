-- ============================================================
-- AcdyOn: Academic Pathway Recommendation Engine
-- Supabase SQL Setup
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- Create the submissions table
CREATE TABLE IF NOT EXISTS submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  highest_qualification TEXT NOT NULL,
  years_experience INTEGER NOT NULL CHECK (years_experience >= 0 AND years_experience <= 50),
  current_profession TEXT NOT NULL,
  career_goal TEXT NOT NULL,
  recommendation TEXT NOT NULL,
  recommendation_reason TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Create an index for faster lookups by email
CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions (email);
CREATE INDEX IF NOT EXISTS idx_submissions_recommendation ON submissions (recommendation);
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions (created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to INSERT (submit a form)
CREATE POLICY "Allow public inserts" ON submissions
  FOR INSERT TO anon WITH CHECK (true);

-- Allow anyone to SELECT (admin view, no auth required per spec)
CREATE POLICY "Allow public reads" ON submissions
  FOR SELECT TO anon USING (true);

-- Verify table was created
SELECT column_name, data_type FROM information_schema.columns
WHERE table_name = 'submissions'
ORDER BY ordinal_position;
