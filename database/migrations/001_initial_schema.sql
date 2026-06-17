-- =====================================================
-- CLYRA WEBSITE DATABASE SCHEMA
-- Fully idempotent — safe to re-run at any time
-- =====================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. PROFILES
-- =====================================================
CREATE TABLE IF NOT EXISTS profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     TEXT,
  company_name  TEXT,
  phone         TEXT,
  last_login_at TIMESTAMP WITH TIME ZONE,
  created_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add last_login_at if table existed before this column was introduced
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'profiles' AND column_name = 'last_login_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN last_login_at TIMESTAMP WITH TIME ZONE;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_profiles_id         ON profiles(id);
CREATE INDEX IF NOT EXISTS idx_profiles_created_at ON profiles(created_at DESC);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='profiles' AND policyname='Users can view own profile') THEN
    CREATE POLICY "Users can view own profile"   ON profiles FOR SELECT USING (auth.uid() = id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='profiles' AND policyname='Users can update own profile') THEN
    CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='profiles' AND policyname='Users can insert own profile') THEN
    CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='profiles' AND policyname='Admins can view all profiles') THEN
    CREATE POLICY "Admins can view all profiles" ON profiles FOR SELECT USING ((auth.jwt()->>'role') = 'admin');
  END IF;
END $$;

-- =====================================================
-- 2. PROJECTS
-- =====================================================
CREATE TABLE IF NOT EXISTS projects (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id  UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  description TEXT,
  status     TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='projects' AND column_name='status') THEN
    ALTER TABLE projects ADD COLUMN status TEXT NOT NULL DEFAULT 'active';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='projects_status_check') THEN
    ALTER TABLE projects ADD CONSTRAINT projects_status_check CHECK (status IN ('active','completed','review','paused'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_projects_client_id  ON projects(client_id);
CREATE INDEX IF NOT EXISTS idx_projects_status     ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='projects' AND policyname='Users can view own projects') THEN
    CREATE POLICY "Users can view own projects"   ON projects FOR SELECT USING (auth.uid() = client_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='projects' AND policyname='Admins can view all projects') THEN
    CREATE POLICY "Admins can view all projects"  ON projects FOR SELECT USING ((auth.jwt()->>'role') = 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='projects' AND policyname='Admins can insert projects') THEN
    CREATE POLICY "Admins can insert projects"    ON projects FOR INSERT WITH CHECK ((auth.jwt()->>'role') = 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='projects' AND policyname='Admins can update projects') THEN
    CREATE POLICY "Admins can update projects"    ON projects FOR UPDATE USING ((auth.jwt()->>'role') = 'admin');
  END IF;
END $$;

-- =====================================================
-- 3. DELIVERABLES
-- =====================================================
CREATE TABLE IF NOT EXISTS deliverables (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id   UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id  UUID REFERENCES projects(id) ON DELETE SET NULL,
  title       TEXT NOT NULL,
  description TEXT,
  file_url    TEXT,
  status      TEXT NOT NULL DEFAULT 'pending',
  due_date    TIMESTAMP WITH TIME ZONE,
  created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='deliverables' AND column_name='status') THEN
    ALTER TABLE deliverables ADD COLUMN status TEXT NOT NULL DEFAULT 'pending';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='deliverables_status_check') THEN
    ALTER TABLE deliverables ADD CONSTRAINT deliverables_status_check CHECK (status IN ('pending','ready','delivered','approved'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_deliverables_client_id  ON deliverables(client_id);
CREATE INDEX IF NOT EXISTS idx_deliverables_project_id ON deliverables(project_id);
CREATE INDEX IF NOT EXISTS idx_deliverables_due_date   ON deliverables(due_date);
CREATE INDEX IF NOT EXISTS idx_deliverables_status     ON deliverables(status);

ALTER TABLE deliverables ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='deliverables' AND policyname='Users can view own deliverables') THEN
    CREATE POLICY "Users can view own deliverables"  ON deliverables FOR SELECT USING (auth.uid() = client_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='deliverables' AND policyname='Admins can view all deliverables') THEN
    CREATE POLICY "Admins can view all deliverables" ON deliverables FOR SELECT USING ((auth.jwt()->>'role') = 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='deliverables' AND policyname='Admins can insert deliverables') THEN
    CREATE POLICY "Admins can insert deliverables"   ON deliverables FOR INSERT WITH CHECK ((auth.jwt()->>'role') = 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='deliverables' AND policyname='Admins can update deliverables') THEN
    CREATE POLICY "Admins can update deliverables"   ON deliverables FOR UPDATE USING ((auth.jwt()->>'role') = 'admin');
  END IF;
END $$;

-- =====================================================
-- 4. CONTACT SUBMISSIONS
-- =====================================================
CREATE TABLE IF NOT EXISTS contact_submissions (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  service     TEXT,
  subject     TEXT,
  message     TEXT NOT NULL,
  source_page TEXT DEFAULT '/contact',
  status      TEXT NOT NULL DEFAULT 'new',
  created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='contact_submissions' AND column_name='status') THEN
    ALTER TABLE contact_submissions ADD COLUMN status TEXT NOT NULL DEFAULT 'new';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='contact_submissions_status_check') THEN
    ALTER TABLE contact_submissions ADD CONSTRAINT contact_submissions_status_check CHECK (status IN ('new','in_progress','resolved','closed'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_contact_submissions_email      ON contact_submissions(email);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status     ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='contact_submissions' AND policyname='Anyone can insert contact submissions') THEN
    CREATE POLICY "Anyone can insert contact submissions"    ON contact_submissions FOR INSERT WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='contact_submissions' AND policyname='Admins can view all contact submissions') THEN
    CREATE POLICY "Admins can view all contact submissions"  ON contact_submissions FOR SELECT USING ((auth.jwt()->>'role') = 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='contact_submissions' AND policyname='Admins can update contact submissions') THEN
    CREATE POLICY "Admins can update contact submissions"    ON contact_submissions FOR UPDATE USING ((auth.jwt()->>'role') = 'admin');
  END IF;
END $$;

-- =====================================================
-- 5. CALL REQUESTS
-- =====================================================
CREATE TABLE IF NOT EXISTS call_requests (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       TEXT NOT NULL,
  phone      TEXT NOT NULL,
  email      TEXT,
  best_time  TEXT,
  status     TEXT NOT NULL DEFAULT 'pending',
  notes      TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add status column if the table was created without it
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='call_requests' AND column_name='status') THEN
    ALTER TABLE call_requests ADD COLUMN status TEXT NOT NULL DEFAULT 'pending';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='call_requests_status_check') THEN
    ALTER TABLE call_requests ADD CONSTRAINT call_requests_status_check CHECK (status IN ('pending','called','scheduled','completed','cancelled'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_call_requests_phone      ON call_requests(phone);
CREATE INDEX IF NOT EXISTS idx_call_requests_status     ON call_requests(status);
CREATE INDEX IF NOT EXISTS idx_call_requests_created_at ON call_requests(created_at DESC);

ALTER TABLE call_requests ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='call_requests' AND policyname='Anyone can insert call requests') THEN
    CREATE POLICY "Anyone can insert call requests"    ON call_requests FOR INSERT WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='call_requests' AND policyname='Admins can view all call requests') THEN
    CREATE POLICY "Admins can view all call requests"  ON call_requests FOR SELECT USING ((auth.jwt()->>'role') = 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='call_requests' AND policyname='Admins can update call requests') THEN
    CREATE POLICY "Admins can update call requests"    ON call_requests FOR UPDATE USING ((auth.jwt()->>'role') = 'admin');
  END IF;
END $$;

-- =====================================================
-- 6. GET STARTED SUBMISSIONS
-- =====================================================
CREATE TABLE IF NOT EXISTS get_started_submissions (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name        TEXT NOT NULL,
  email            TEXT NOT NULL,
  phone            TEXT,
  company_name     TEXT,
  business_type    TEXT,
  service_required TEXT,
  message          TEXT,
  source_page      TEXT DEFAULT '/contact',
  status           TEXT NOT NULL DEFAULT 'new',
  created_at       TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at       TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='get_started_submissions' AND column_name='status') THEN
    ALTER TABLE get_started_submissions ADD COLUMN status TEXT NOT NULL DEFAULT 'new';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='get_started_submissions_status_check') THEN
    ALTER TABLE get_started_submissions ADD CONSTRAINT get_started_submissions_status_check CHECK (status IN ('new','contacted','in_progress','completed','closed'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_get_started_email      ON get_started_submissions(email);
CREATE INDEX IF NOT EXISTS idx_get_started_status     ON get_started_submissions(status);
CREATE INDEX IF NOT EXISTS idx_get_started_created_at ON get_started_submissions(created_at DESC);

ALTER TABLE get_started_submissions ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='get_started_submissions' AND policyname='Anyone can insert get started submissions') THEN
    CREATE POLICY "Anyone can insert get started submissions"    ON get_started_submissions FOR INSERT WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='get_started_submissions' AND policyname='Admins can view all get started submissions') THEN
    CREATE POLICY "Admins can view all get started submissions"  ON get_started_submissions FOR SELECT USING ((auth.jwt()->>'role') = 'admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename='get_started_submissions' AND policyname='Admins can update get started submissions') THEN
    CREATE POLICY "Admins can update get started submissions"    ON get_started_submissions FOR UPDATE USING ((auth.jwt()->>'role') = 'admin');
  END IF;
END $$;

-- =====================================================
-- 7. UPDATED_AT TRIGGER FUNCTION
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname='update_profiles_updated_at') THEN
    CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname='update_projects_updated_at') THEN
    CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname='update_deliverables_updated_at') THEN
    CREATE TRIGGER update_deliverables_updated_at BEFORE UPDATE ON deliverables FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname='update_contact_submissions_updated_at') THEN
    CREATE TRIGGER update_contact_submissions_updated_at BEFORE UPDATE ON contact_submissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname='update_call_requests_updated_at') THEN
    CREATE TRIGGER update_call_requests_updated_at BEFORE UPDATE ON call_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname='update_get_started_submissions_updated_at') THEN
    CREATE TRIGGER update_get_started_submissions_updated_at BEFORE UPDATE ON get_started_submissions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;

-- =====================================================
-- 8. AUTO-CREATE PROFILE ON SIGNUP
-- =====================================================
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
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
