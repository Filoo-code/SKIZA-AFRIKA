
-- Add lyrics column to the songs table
ALTER TABLE public.songs ADD COLUMN lyrics text;

-- Update the updated_at timestamp when lyrics are modified
CREATE OR REPLACE FUNCTION update_song_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_songs_updated_at
    BEFORE UPDATE ON public.songs
    FOR EACH ROW
    EXECUTE FUNCTION update_song_updated_at();
