-- Migration 001: Core tables

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE hobbies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category_id UUID REFERENCES categories(id),
  description TEXT NOT NULL,
  barrier_level INT CHECK (barrier_level BETWEEN 1 AND 5),
  cost_min INT NOT NULL,
  cost_max INT NOT NULL,
  time_min INT NOT NULL,
  time_max INT NOT NULL,
  is_solo BOOLEAN DEFAULT false,
  is_social BOOLEAN DEFAULT false,
  is_indoor BOOLEAN DEFAULT false,
  is_outdoor BOOLEAN DEFAULT false,
  is_physical BOOLEAN DEFAULT false,
  is_creative BOOLEAN DEFAULT false,
  is_analytical BOOLEAN DEFAULT false,
  guide_content JSONB,
  affiliate_links JSONB,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE venues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  google_place_id TEXT UNIQUE,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  suburb TEXT,
  lat FLOAT,
  lng FLOAT,
  phone TEXT,
  website TEXT,
  google_rating FLOAT,
  google_review_count INT,
  price_level INT,
  hours JSONB,
  photo_reference TEXT,
  is_verified BOOLEAN DEFAULT false,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE hobby_venues (
  hobby_id UUID REFERENCES hobbies(id) ON DELETE CASCADE,
  venue_id UUID REFERENCES venues(id) ON DELETE CASCADE,
  note TEXT,
  PRIMARY KEY (hobby_id, venue_id)
);

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  quiz_results JSONB,
  onboarding_complete BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE saved_hobbies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  hobby_id UUID REFERENCES hobbies(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'saved' CHECK (status IN ('saved', 'started', 'active')),
  started_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, hobby_id)
);

CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  trigger_type TEXT NOT NULL,
  trigger_value INT DEFAULT 1
);

CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id UUID REFERENCES badges(id),
  earned_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, badge_id)
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_hobbies ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can manage own saved hobbies"
  ON saved_hobbies FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can read own badges"
  ON user_badges FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can earn badges"
  ON user_badges FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone can read published hobbies"
  ON hobbies FOR SELECT USING (is_published = true);
CREATE POLICY "Anyone can read categories"
  ON categories FOR SELECT USING (true);
CREATE POLICY "Anyone can read venues"
  ON venues FOR SELECT USING (true);
CREATE POLICY "Anyone can read hobby_venues"
  ON hobby_venues FOR SELECT USING (true);
CREATE POLICY "Anyone can read badges"
  ON badges FOR SELECT USING (true);

-- Auto-create profile on sign-up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, display_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
