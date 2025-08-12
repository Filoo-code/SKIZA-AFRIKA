
-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can view songs" ON public.songs;
DROP POLICY IF EXISTS "Admins can manage songs" ON public.songs;

-- Enable Row Level Security on songs table (if not already enabled)
ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public access to songs (since this is a music streaming app)
CREATE POLICY "Anyone can view songs" ON public.songs FOR SELECT USING (true);
CREATE POLICY "Anyone can insert songs" ON public.songs FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update songs" ON public.songs FOR UPDATE USING (true);
CREATE POLICY "Anyone can delete songs" ON public.songs FOR DELETE USING (true);

-- Drop existing policies for genres if they exist
DROP POLICY IF EXISTS "Anyone can view genres" ON public.genres;
DROP POLICY IF EXISTS "Admins can manage genres" ON public.genres;

-- Enable Row Level Security on genres table (if not already enabled)
ALTER TABLE public.genres ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public access to genres
CREATE POLICY "Anyone can view genres" ON public.genres FOR SELECT USING (true);
CREATE POLICY "Anyone can insert genres" ON public.genres FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update genres" ON public.genres FOR UPDATE USING (true);
CREATE POLICY "Anyone can delete genres" ON public.genres FOR DELETE USING (true);
