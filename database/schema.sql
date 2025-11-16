-- WedTalku Database Schema
-- Supabase PostgreSQL Schema

-- Users Table (extends auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Templates Table
CREATE TABLE public.templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  price INTEGER DEFAULT 0,
  thumbnail_url TEXT,
  preview_url TEXT,
  features TEXT[],
  is_premium BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Invitations Table
CREATE TABLE public.invitations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  template_id UUID REFERENCES public.templates(id),
  bride_name TEXT NOT NULL,
  groom_name TEXT NOT NULL,
  wedding_date DATE NOT NULL,
  wedding_time TIME,
  wedding_location TEXT,
  reception_location TEXT,
  couple_story TEXT,
  father_bride TEXT,
  mother_bride TEXT,
  father_groom TEXT,
  mother_groom TEXT,
  customizations JSONB DEFAULT '{}',
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  slug TEXT UNIQUE,
  custom_domain TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Gallery Images Table
CREATE TABLE public.gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id UUID REFERENCES public.invitations(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Music Tracks Table
CREATE TABLE public.music_tracks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id UUID REFERENCES public.invitations(id) ON DELETE CASCADE,
  title TEXT,
  artist TEXT,
  file_url TEXT,
  is_custom BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RSVP Responses Table
CREATE TABLE public.rsvp_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id UUID REFERENCES public.invitations(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  will_attend BOOLEAN,
  number_of_guests INTEGER DEFAULT 1,
  dietary_requirements TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders Table
CREATE TABLE public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  invitation_id UUID REFERENCES public.invitations(id) ON DELETE CASCADE,
  template_id UUID REFERENCES public.templates(id),
  total_amount INTEGER NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'cancelled', 'refunded')),
  payment_method TEXT,
  payment_reference TEXT,
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Views/Analytics Table
CREATE TABLE public.invitation_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id UUID REFERENCES public.invitations(id) ON DELETE CASCADE,
  ip_address INET,
  user_agent TEXT,
  referrer TEXT,
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Template Categories (Reference Data)
INSERT INTO public.templates (name, description, category, price, features, is_premium) VALUES
('Elegant Floral Gold', 'Template elegan dengan motif bunga emas', 'modern', 0, ARRAY['Responsive', 'RSVP Form', 'Gallery', 'Countdown'], false),
('Minimalist White', 'Desain minimalis yang bersih dan modern', 'minimalis', 99000, ARRAY['Responsive', 'RSVP Form', 'Gallery', 'Countdown', 'Music'], true),
('Traditional Jawa', 'Template dengan nuansa tradisional Jawa', 'traditional', 149000, ARRAY['Responsive', 'RSVP Form', 'Gallery', 'Countdown', 'Music', 'Video'], true),
('Rustic Garden', 'Template dengan tema taman rustic', 'rustic', 129000, ARRAY['Responsive', 'RSVP Form', 'Gallery', 'Countdown', 'Music'], true),
('Elegant Rose', 'Desain elegan dengan tema mawar', 'elegant', 0, ARRAY['Responsive', 'RSVP Form', 'Gallery'], false),
('Modern Dark', 'Template modern dengan tema gelap', 'modern', 199000, ARRAY['Responsive', 'RSVP Form', 'Gallery', 'Countdown', 'Music', 'Video', 'Animation'], true);

-- Indexes for Performance
CREATE INDEX idx_invitations_user_id ON public.invitations(user_id);
CREATE INDEX idx_invitations_status ON public.invitations(status);
CREATE INDEX idx_invitations_slug ON public.invitations(slug);
CREATE INDEX idx_rsvp_invitation_id ON public.rsvp_responses(invitation_id);
CREATE INDEX idx_orders_user_id ON public.orders(user_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_templates_category ON public.templates(category);
CREATE INDEX idx_templates_is_active ON public.templates(is_active);
CREATE INDEX idx_gallery_invitation_id ON public.gallery_images(invitation_id);
CREATE INDEX idx_music_invitation_id ON public.music_tracks(invitation_id);
CREATE INDEX idx_views_invitation_id ON public.invitation_views(invitation_id);

-- Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.music_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvp_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Users can only access their own profile
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Users can only access their own invitations
CREATE POLICY "Users can view own invitations" ON public.invitations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own invitations" ON public.invitations
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own invitations" ON public.invitations
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own invitations" ON public.invitations
  FOR DELETE USING (auth.uid() = user_id);

-- Users can only access their own gallery images
CREATE POLICY "Users can view own gallery images" ON public.gallery_images
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.invitations 
      WHERE id = invitation_id AND user_id = auth.uid()
    )
  );

-- Users can only access their own music tracks
CREATE POLICY "Users can view own music tracks" ON public.music_tracks
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.invitations 
      WHERE id = invitation_id AND user_id = auth.uid()
    )
  );

-- RSVP responses are publicly readable for published invitations
CREATE POLICY "RSVP responses are readable" ON public.rsvp_responses
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.invitations 
      WHERE id = invitation_id AND status = 'published'
    )
  );

-- Users can create RSVP responses
CREATE POLICY "Anyone can create RSVP" ON public.rsvp_responses
  FOR INSERT WITH CHECK (true);

-- Users can only access their own orders
CREATE POLICY "Users can view own orders" ON public.orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders" ON public.orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Templates are publicly readable
CREATE POLICY "Templates are publicly readable" ON public.templates
  FOR SELECT USING (is_active = true);

-- Functions
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (new.id, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Triggers
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to generate unique slug
CREATE OR REPLACE FUNCTION public.generate_unique_slug()
RETURNS TRIGGER AS $$
DECLARE
  new_slug TEXT;
  counter INTEGER := 1;
BEGIN
  new_slug := lower(regexp_replace(NEW.bride_name || '-' || NEW.groom_name, '[^a-zA-Z0-9-]', '-', 'g'));
  
  -- Remove trailing dashes and multiple dashes
  new_slug := regexp_replace(new_slug, '-+', '-', 'g');
  new_slug := trim(trailing '-' FROM new_slug);
  
  -- Ensure uniqueness
  WHILE EXISTS (SELECT 1 FROM public.invitations WHERE slug = new_slug) LOOP
    new_slug := new_slug || '-' || counter;
    counter := counter + 1;
  END LOOP;
  
  NEW.slug := new_slug;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER generate_slug
  BEFORE INSERT ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.generate_unique_slug();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_invitations_updated_at BEFORE UPDATE ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();