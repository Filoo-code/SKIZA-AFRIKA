
-- Update the admin password to 'filooh@12'
UPDATE public.admin_users 
SET password_hash = crypt('filooh@12', gen_salt('bf'))
WHERE email = 'admin@skizaafrika.com';
