import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

const MOCK_STATS = {
  totalVisits: 1482,
  uniqueVisitors: 694,
  todayVisits: 38,
  weeklyVisits: 284,
  monthlyVisits: 1120,
};

const MOCK_RECENT_VISITS = [
  {
    id: "mock-visit-1",
    visitor_id: "visitor-uuid-1",
    page_path: "/",
    referrer: "https://www.google.com/",
    user_agent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    ip_address: "24.128.93.104",
    created_at: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
  },
  {
    id: "mock-visit-2",
    visitor_id: "visitor-uuid-2",
    page_path: "/about",
    referrer: "https://www.linkedin.com/",
    user_agent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1",
    ip_address: "172.56.21.8",
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: "mock-visit-3",
    visitor_id: "visitor-uuid-3",
    page_path: "/careers",
    referrer: "",
    user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    ip_address: "98.210.45.19",
    created_at: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: "mock-visit-4",
    visitor_id: "visitor-uuid-4",
    page_path: "/contact",
    referrer: "https://t.co/",
    user_agent: "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
    ip_address: "64.233.160.20",
    created_at: new Date(Date.now() - 72 * 60 * 1000).toISOString(),
  },
];

export async function GET() {
  // Check auth - Only authenticated admins can access visitor statistics
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized access." }, { status: 401 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  const hasCredentials =
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project-id");

  if (!hasCredentials) {
    return NextResponse.json({
      success: true,
      isMock: true,
      stats: MOCK_STATS,
      recentVisits: MOCK_RECENT_VISITS,
      message: "Supabase connection not configured. Displaying fallback mock metrics."
    });
  }

  try {
    // 1. Fetch aggregated stats using SQL RPC function
    const { data: statsData, error: statsError } = await supabaseAdmin.rpc("get_visitor_stats");

    if (statsError) {
      console.warn("Supabase RPC get_visitor_stats failed. (Migration might not be applied).", statsError.message);
      // Fallback if RPC does not exist
      return NextResponse.json({
        success: true,
        isMock: true,
        stats: MOCK_STATS,
        recentVisits: MOCK_RECENT_VISITS,
        message: `Database RPC failed: ${statsError.message}. Serving fallback mock metrics.`
      });
    }

    const dbStats = statsData && statsData[0] ? statsData[0] : null;
    
    // 2. Fetch the 20 most recent visits
    const { data: visitsData, error: visitsError } = await supabaseAdmin
      .from("website_visits")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);

    if (visitsError) {
      console.warn("Supabase website_visits table query failed.", visitsError.message);
      return NextResponse.json({
        success: true,
        isMock: true,
        stats: MOCK_STATS,
        recentVisits: MOCK_RECENT_VISITS,
        message: `Database query failed: ${visitsError.message}. Serving fallback mock metrics.`
      });
    }

    // Map and sanitize database values
    const formattedStats = {
      totalVisits: Number(dbStats?.total_visits ?? 0),
      uniqueVisitors: Number(dbStats?.unique_visitors ?? 0),
      todayVisits: Number(dbStats?.today_visits ?? 0),
      weeklyVisits: Number(dbStats?.weekly_visits ?? 0),
      monthlyVisits: Number(dbStats?.monthly_visits ?? 0),
    };

    return NextResponse.json({
      success: true,
      isMock: false,
      stats: formattedStats,
      recentVisits: visitsData || [],
    });
  } catch (err: any) {
    console.error("Internal error fetching analytics stats:", err);
    return NextResponse.json({
      success: true,
      isMock: true,
      stats: MOCK_STATS,
      recentVisits: MOCK_RECENT_VISITS,
      message: "Internal error querying stats. Serving fallback mock metrics."
    });
  }
}
