
-- Add play_count column to songs table
ALTER TABLE public.songs ADD COLUMN play_count INTEGER DEFAULT 0;

-- Create artists table to track artist information
CREATE TABLE public.artists (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  listener_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create function to increment play count
CREATE OR REPLACE FUNCTION increment_play_count(song_id UUID)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE public.songs 
  SET play_count = play_count + 1 
  WHERE id = song_id;
END;
$$;

-- Create function to update artist listener count
CREATE OR REPLACE FUNCTION update_artist_listener_count(artist_name TEXT)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.artists (name, listener_count)
  VALUES (artist_name, 1)
  ON CONFLICT (name) 
  DO UPDATE SET 
    listener_count = artists.listener_count + 1,
    updated_at = now();
END;
$$;
