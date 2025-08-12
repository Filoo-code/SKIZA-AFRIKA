
-- Update admin user email and password
UPDATE public.admin_users 
SET 
  email = 'famousfeelins1@gmail.com',
  password_hash = crypt('YohLilBIsNKO@12', gen_salt('bf'))
WHERE email = 'admin@skizaafrika.com';

-- If the above doesn't work (no existing user), insert new admin user
INSERT INTO public.admin_users (email, password_hash) 
VALUES ('famousfeelins1@gmail.com', crypt('YohLilBIsNKO@12', gen_salt('bf')))
ON CONFLICT (email) DO UPDATE SET 
  password_hash = crypt('YohLilBIsNKO@12', gen_salt('bf'));
