-- 1. Create the website_visits table
CREATE TABLE IF NOT EXISTS public.website_visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitor_id TEXT NOT NULL,
    page_path TEXT NOT NULL,
    referrer TEXT,
    user_agent TEXT,
    ip_address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.website_visits ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS Policies
-- We do NOT add public SELECT policies on visitor data to keep it secure and private.
-- Since insertions are done server-side using the service role admin client, no public policies are needed.
-- All client-side reads are done securely via an admin-authenticated API route.

-- 4. Create Indexes for performance
CREATE INDEX IF NOT EXISTS idx_website_visits_visitor_id ON public.website_visits(visitor_id);
CREATE INDEX IF NOT EXISTS idx_website_visits_created_at ON public.website_visits(created_at);

-- 5. Create SQL Function for aggregating visitor statistics
CREATE OR REPLACE FUNCTION public.get_visitor_stats()
RETURNS TABLE (
  total_visits BIGINT,
  unique_visitors BIGINT,
  today_visits BIGINT,
  weekly_visits BIGINT,
  monthly_visits BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    COUNT(*)::BIGINT AS total_visits,
    COUNT(DISTINCT visitor_id)::BIGINT AS unique_visitors,
    COUNT(CASE WHEN created_at >= CURRENT_DATE THEN 1 END)::BIGINT AS today_visits,
    COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '6 days' THEN 1 END)::BIGINT AS weekly_visits,
    COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '29 days' THEN 1 END)::BIGINT AS monthly_visits
  FROM public.website_visits;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
