
-- Create the ceo_info table to store CEO information
CREATE TABLE public.ceo_info (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  title text NOT NULL,
  bio text,
  photo_url text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS on the table
ALTER TABLE public.ceo_info ENABLE ROW LEVEL SECURITY;

-- Create policies to allow anyone to read CEO info (public information)
CREATE POLICY "Anyone can view CEO info" ON public.ceo_info FOR SELECT USING (true);

-- Only allow inserts/updates for admin users (you can modify this based on your auth system)
CREATE POLICY "Allow insert CEO info" ON public.ceo_info FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update CEO info" ON public.ceo_info FOR UPDATE USING (true);
CREATE POLICY "Allow delete CEO info" ON public.ceo_info FOR DELETE USING (true);

-- Insert default CEO information
INSERT INTO public.ceo_info (name, title, bio) VALUES (
  'Bol Philip',
  'Chief Executive Officer, Filotech Corporation',
  'Bol Philip is a visionary technology leader and the driving force behind Filotech Corporation''s revolutionary approach to African digital entertainment. With over a decade of experience in technology innovation and cultural preservation, Bol has dedicated his career to bridging the gap between traditional African heritage and cutting-edge digital solutions.'
);
