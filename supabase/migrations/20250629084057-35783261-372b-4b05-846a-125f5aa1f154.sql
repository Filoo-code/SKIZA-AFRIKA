
-- Create admin users table for admin authentication
CREATE TABLE public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create songs table
CREATE TABLE public.songs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  genre TEXT NOT NULL,
  file_url TEXT,
  cover_url TEXT,
  duration INTEGER, -- duration in seconds
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create genres table
CREATE TABLE public.genres (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert some default genres
INSERT INTO public.genres (name, description) VALUES
  ('Afrobeats', 'Contemporary West African pop music'),
  ('Amapiano', 'South African house music genre'),
  ('Bongo Flava', 'Tanzanian hip hop and R&B'),
  ('Highlife', 'Traditional Ghanaian music genre'),
  ('Kwaito', 'South African electronic music'),
  ('Soukous', 'Congolese rumba music');

-- Enable Row Level Security
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.genres ENABLE ROW LEVEL SECURITY;

-- Create policies for public access to songs and genres (no login required)
CREATE POLICY "Anyone can view songs" ON public.songs FOR SELECT USING (true);
CREATE POLICY "Anyone can view genres" ON public.genres FOR SELECT USING (true);

-- Admin-only policies for songs and genres
CREATE POLICY "Admins can manage songs" ON public.songs FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE email = current_setting('app.current_admin_email', true))
);

CREATE POLICY "Admins can manage genres" ON public.genres FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE email = current_setting('app.current_admin_email', true))
);

-- Insert a default admin user (you can change the email)
INSERT INTO public.admin_users (email, password_hash) VALUES 
  ('admin@skizaafrika.com', crypt('admin123', gen_salt('bf')));
