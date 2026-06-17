-- =====================================================
-- MIGRATION 002: Add tracking and Get Started table
-- Run this if you already have tables from migration 001
-- =====================================================

-- Add last_login_at to profiles if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'profiles' AND column_name = 'last_login_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN last_login_at TIMESTAMP WITH TIME ZONE;
  END IF;
END $$;

-- Add index on profiles created_at if doesn't exist
CREATE INDEX IF NOT EXISTS idx_profiles_created_at ON profiles(created_at DESC);

-- Add admin policy for profiles if doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'profiles' AND policyname = 'Admins can view all profiles'
  ) THEN
    CREATE POLICY "Admins can view all profiles"
      ON profiles FOR SELECT
      USING (auth.jwt()->>'role' = 'admin');
  END IF;
END $$;

-- Create get_started_submissions table
CREATE TABLE IF NOT EXISTS get_started_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company_name TEXT,
  business_type TEXT,
  service_required TEXT,
  message TEXT,
  source_page TEXT DEFAULT '/contact',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'completed', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for get_started_submissions
CREATE INDEX IF NOT EXISTS idx_get_started_email ON get_started_submissions(email);
CREATE INDEX IF NOT EXISTS idx_get_started_status ON get_started_submissions(status);
CREATE INDEX IF NOT EXISTS idx_get_started_created_at ON get_started_submissions(created_at DESC);

-- Enable RLS for get_started_submissions
ALTER TABLE get_started_submissions ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for get_started_submissions
DO $$
BEGIN
  -- Anyone can insert
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'get_started_submissions' AND policyname = 'Anyone can insert get started submissions'
  ) THEN
    CREATE POLICY "Anyone can insert get started submissions"
      ON get_started_submissions FOR INSERT
      WITH CHECK (true);
  END IF;

  -- Admins can view all
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'get_started_submissions' AND policyname = 'Admins can view all get started submissions'
  ) THEN
    CREATE POLICY "Admins can view all get started submissions"
      ON get_started_submissions FOR SELECT
      USING (auth.jwt()->>'role' = 'admin');
  END IF;

  -- Admins can update
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'get_started_submissions' AND policyname = 'Admins can update get started submissions'
  ) THEN
    CREATE POLICY "Admins can update get started submissions"
      ON get_started_submissions FOR UPDATE
      USING (auth.jwt()->>'role' = 'admin');
  END IF;
END $$;

-- Add trigger for updated_at on get_started_submissions
DROP TRIGGER IF EXISTS update_get_started_submissions_updated_at ON get_started_submissions;
CREATE TRIGGER update_get_started_submissions_updated_at
  BEFORE UPDATE ON get_started_submissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Update handle_new_user function to include last_login_at
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, company_name, phone, last_login_at)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'company_name',
    NEW.raw_user_meta_data->>'phone',
    NOW()
  )
  ON CONFLICT (id) DO UPDATE
  SET 
    full_name = EXCLUDED.full_name,
    company_name = EXCLUDED.company_name,
    phone = EXCLUDED.phone,
    last_login_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- MIGRATION 002 COMPLETE
-- =====================================================
