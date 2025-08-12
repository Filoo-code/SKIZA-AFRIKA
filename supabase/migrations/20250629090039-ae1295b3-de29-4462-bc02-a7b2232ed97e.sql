
-- Create storage bucket for song files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('songs', 'songs', true, 52428800, ARRAY['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/m4a']);

-- Create storage bucket for cover images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('covers', 'covers', true, 5242880, ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);

-- Create policy for songs bucket - allow public access for all operations
CREATE POLICY "Songs Public Access" ON storage.objects FOR ALL USING (bucket_id = 'songs');

-- Create policy for covers bucket - allow public access for all operations  
CREATE POLICY "Covers Public Access" ON storage.objects FOR ALL USING (bucket_id = 'covers');
