"use client";

import { useState, useEffect } from "react";
import { 
  Lock, Mail, Phone, Building, FileText, CheckCircle2, Clock, 
  XCircle, ExternalLink, LogOut, RefreshCw, Sliders, MessageSquare, 
  Calendar, Briefcase, ChevronRight, User, AlertCircle, ChevronDown,
  Eye, Activity
} from "lucide-react";

interface Inquiry {
  id: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  industry: string;
  message: string;
  submittedAt: string;
  status: "New" | "Contacted" | "Closed";
  mock?: boolean;
  savedToDb?: boolean;
}

interface Application {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  resumeUrl: string;
  submittedAt: string;
  status: "New" | "Interview Scheduled" | "Rejected" | "Selected";
  mock?: boolean;
  savedToDb?: boolean;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"inquiries" | "applications" | "analytics">("inquiries");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Visitor analytics states
  const [analyticsStats, setAnalyticsStats] = useState({
    totalVisits: 0,
    uniqueVisitors: 0,
    todayVisits: 0,
    weeklyVisits: 0,
    monthlyVisits: 0,
  });
  const [recentVisits, setRecentVisits] = useState<any[]>([]);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [isMockAnalytics, setIsMockAnalytics] = useState(false);
  const [analyticsMessage, setAnalyticsMessage] = useState("");

  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  // Check auth and load data on mount
  useEffect(() => {
    checkAuthAndLoad();
  }, []);

  // Periodic background session check for automatic logout
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(async () => {
        try {
          const res = await fetch("/api/admin/auth");
          if (res.status === 401) {
            setIsAuthenticated(false);
            setInquiries([]);
            setApplications([]);
          }
        } catch (err) {
          console.error("Session verification background check error:", err);
        }
      }, 15000); // Check every 15 seconds
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  async function checkAuthAndLoad() {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/inquiries");
      if (res.status === 401) {
        setIsAuthenticated(false);
        setLoadingData(false);
        setInquiries([]);
        setApplications([]);
        setRecentVisits([]);
        return;
      }
      
      if (res.ok) {
        setIsAuthenticated(true);
        const data = await res.json();
        setInquiries(data.inquiries || []);
        
        // Fetch applications as well
        const appRes = await fetch("/api/admin/applications");
        if (appRes.status === 401) {
          setIsAuthenticated(false);
          setInquiries([]);
          setApplications([]);
          setRecentVisits([]);
          return;
        }
        if (appRes.ok) {
          const appData = await appRes.json();
          setApplications(appData.applications || []);
        }
      } else {
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error(err);
      setIsAuthenticated(false);
    } finally {
      setLoadingData(false);
    }
  }

  async function loadAnalytics(showLoading = false) {
    if (showLoading) setAnalyticsLoading(true);
    try {
      const res = await fetch("/api/admin/analytics/stats");
      if (res.status === 401) {
        setIsAuthenticated(false);
        setInquiries([]);
        setApplications([]);
        setRecentVisits([]);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setAnalyticsStats(data.stats);
          setRecentVisits(data.recentVisits || []);
          setIsMockAnalytics(data.isMock || false);
          setAnalyticsMessage(data.message || "");
        }
      }
    } catch (err) {
      console.error("Failed to load analytics:", err);
    } finally {
      if (showLoading) setAnalyticsLoading(false);
    }
  }

  // Periodic polling for website analytics (updates dashboard securely without public Realtime subscription)
  useEffect(() => {
    if (isAuthenticated) {
      loadAnalytics(true);
      const interval = setInterval(() => {
        loadAnalytics(false);
      }, 10000); // Poll every 10 seconds
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const json = await res.json();

      if (!res.ok) {
        setLoginError(json.error || "Login failed.");
        setLoginLoading(false);
        return;
      }

      setIsAuthenticated(true);
      setPassword("");
      // Load dashboard data
      await checkAuthAndLoad();
    } catch {
      setLoginError("Connection error. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      setIsAuthenticated(false);
      setInquiries([]);
      setApplications([]);
      setRecentVisits([]);
      setAnalyticsStats({
        totalVisits: 0,
        uniqueVisitors: 0,
        todayVisits: 0,
        weeklyVisits: 0,
        monthlyVisits: 0,
      });
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  async function handleRefresh() {
    setRefreshing(true);
    await Promise.all([
      checkAuthAndLoad(),
      loadAnalytics(true)
    ]);
    setRefreshing(false);
  }

  async function updateInquiryStatus(id: string, status: string) {
    setStatusUpdatingId(id);
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (res.status === 401) {
        setIsAuthenticated(false);
        setInquiries([]);
        setApplications([]);
        return;
      }

      if (res.ok) {
        setInquiries(prev => 
          prev.map(inq => inq.id === id ? { ...inq, status: status as any } : inq)
        );
        if (selectedInquiry?.id === id) {
          setSelectedInquiry(prev => prev ? { ...prev, status: status as any } : null);
        }
      } else {
        alert("Failed to update status.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error updating status.");
    } finally {
      setStatusUpdatingId(null);
    }
  }

  async function updateApplicationStatus(id: string, status: string) {
    setStatusUpdatingId(id);
    try {
      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (res.status === 401) {
        setIsAuthenticated(false);
        setInquiries([]);
        setApplications([]);
        return;
      }

      if (res.ok) {
        setApplications(prev => 
          prev.map(app => app.id === id ? { ...app, status: status as any } : app)
        );
      } else {
        alert("Failed to update status.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error updating status.");
    } finally {
      setStatusUpdatingId(null);
    }
  }

  function getStatusBadgeClass(status: string) {
    switch (status) {
      case "New":
        return "bg-blue-500/10 border-blue-500/30 text-blue-400";
      case "Contacted":
      case "Interview Scheduled":
        return "bg-amber-500/10 border-amber-500/30 text-amber-400";
      case "Closed":
      case "Selected":
        return "bg-emerald-500/10 border-emerald-500/30 text-emerald-400";
      case "Rejected":
        return "bg-rose-500/10 border-rose-500/30 text-rose-400";
      default:
        return "bg-gray-500/10 border-gray-500/30 text-gray-400";
    }
  }

  function formatDate(dateStr: string) {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  }

  // Render Loader while checking auth initial state
  if (isAuthenticated === null || (isAuthenticated && loadingData && inquiries.length === 0)) {
    return (
      <div className="bg-obsidian min-h-screen text-signal-white flex flex-col items-center justify-center">
        <RefreshCw className="w-10 h-10 text-gold animate-spin mb-4" />
        <p className="text-xs text-mist font-light tracking-widest uppercase">Loading Administration Dashboard...</p>
      </div>
    );
  }

  // Render Login Panel
  if (!isAuthenticated) {
    return (
      <div className="bg-obsidian min-h-screen text-signal-white flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.02)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="w-full max-w-[420px] bg-charcoal/50 border border-glass-border p-8 sm:p-10 rounded-3xl shadow-2xl relative z-10 backdrop-blur-md">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-gold/10 border border-gold/30 rounded-2xl flex items-center justify-center text-gold mx-auto mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold">
              SS Info TVe <span className="text-gold-gradient">Console</span>
            </h2>
            <p className="text-xs text-mist/60 mt-1 font-light">Administration Portal Authentication</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-2">Security Key</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-obsidian border border-glass-border rounded-xl text-sm text-signal-white placeholder-mist/30 focus:border-gold/50 focus:outline-none transition-colors text-center tracking-widest"
                placeholder="••••••••••••"
              />
            </div>

            {loginError && (
              <p className="text-red-500 text-xs font-semibold text-center flex items-center justify-center gap-1.5 bg-red-500/5 p-3 rounded-lg border border-red-500/10">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-gold/25 transition-all cursor-pointer"
            >
              {loginLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                "Unlock Dashboard"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  function parseUserAgent(ua: string) {
    if (!ua) return "Unknown Browser";
    const uaLower = ua.toLowerCase();
    if (uaLower.includes("firefox")) return "Firefox";
    if (uaLower.includes("chrome")) {
      if (uaLower.includes("edg")) return "Microsoft Edge";
      return "Google Chrome";
    }
    if (uaLower.includes("safari")) {
      if (uaLower.includes("iphone") || uaLower.includes("ipad")) return "Safari (Mobile)";
      return "Safari";
    }
    if (uaLower.includes("msie") || uaLower.includes("trident")) return "Internet Explorer";
    if (uaLower.includes("mobile")) return "Mobile Browser";
    return "Web Browser";
  }

  function maskIpAddress(ip: string) {
    if (!ip || ip === "127.0.0.1") return "Local/Internal";
    if (ip.includes(":")) {
      const parts = ip.split(":");
      if (parts.length > 2) return `${parts[0]}:${parts[1]}:****:****`;
      return "IPv6 Masked";
    }
    const parts = ip.split(".");
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.***`;
    }
    return ip;
  }

  // Render Dashboard
  return (
    <div className="bg-obsidian min-h-screen text-signal-white font-sans pb-24">
      {/* Header */}
      <header className="border-b border-glass-border bg-charcoal/20 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gold/15 border border-gold/30 rounded-xl flex items-center justify-center text-gold">
              <Sliders className="w-4.5 h-4.5" />
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-playfair)] text-lg font-bold">
                Admin <span className="text-gold-gradient">Dashboard</span>
              </h1>
              <p className="text-[10px] text-mist/60 font-light">SS Info TVe Operations Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="p-2 border border-glass-border rounded-xl text-mist hover:text-signal-white hover:border-gold/30 transition-all bg-charcoal/10"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-rose-500/20 text-rose-400 hover:bg-rose-500/10 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 mt-10">
        {/* Statistics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Total Inquiries</h4>
            <p className="text-3xl font-extrabold mt-1 text-signal-white">{inquiries.length}</p>
            <span className="text-[10px] text-mist/50 mt-1 block">New: {inquiries.filter(i => i.status === "New").length} | Closed: {inquiries.filter(i => i.status === "Closed").length}</span>
          </div>
          <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Total Applications</h4>
            <p className="text-3xl font-extrabold mt-1 text-signal-white">{applications.length}</p>
            <span className="text-[10px] text-mist/50 mt-1 block">New: {applications.filter(a => a.status === "New").length} | Selected: {applications.filter(a => a.status === "Selected").length}</span>
          </div>
          <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Storage Uploads</h4>
            <p className="text-3xl font-extrabold mt-1 text-signal-white">{applications.filter(a => a.resumeUrl).length}</p>
            <span className="text-[10px] text-mist/50 mt-1 block">Uploaded PDFs securely</span>
          </div>
          <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">System Connection</h4>
            <div className="flex items-center gap-2 mt-2">
              <span className={`w-2.5 h-2.5 rounded-full ${inquiries.some(i => i.savedToDb) || applications.some(a => a.savedToDb) ? "bg-emerald-500 animate-pulse" : "bg-amber-500 animate-pulse"}`} />
              <span className="text-xs font-semibold text-signal-white">
                {inquiries.some(i => i.savedToDb) || applications.some(a => a.savedToDb) ? "Supabase Database Live" : "Local Mock Storage Mode"}
              </span>
            </div>
            <span className="text-[10px] text-mist/50 mt-1 block">Automatic fallback configured</span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-glass-border/60 mb-6 gap-2">
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "inquiries"
                ? "border-gold text-gold"
                : "border-transparent text-mist hover:text-signal-white"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Inquiries ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab("applications")}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "applications"
                ? "border-gold text-gold"
                : "border-transparent text-mist hover:text-signal-white"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Job Applications ({applications.length})
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "analytics"
                ? "border-gold text-gold"
                : "border-transparent text-mist hover:text-signal-white"
            }`}
          >
            <Eye className="w-4 h-4" />
            Visitor Analytics
          </button>
        </div>

        {/* Inquiries Tab */}
        {activeTab === "inquiries" && (
          <div className="bg-charcoal/20 border border-glass-border rounded-3xl overflow-hidden shadow-xl">
            {inquiries.length === 0 ? (
              <div className="py-20 text-center">
                <MessageSquare className="w-12 h-12 text-mist/30 mx-auto mb-4" />
                <p className="text-sm text-mist font-light">No inquiries received yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-glass-border/60 bg-charcoal/30 text-[10px] font-bold uppercase tracking-wider text-gold">
                      <th className="py-4 px-6">Submitted At</th>
                      <th className="py-4 px-6">Name</th>
                      <th className="py-4 px-6">Organization</th>
                      <th className="py-4 px-6">Industry</th>
                      <th className="py-4 px-6">Contact Info</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-glass-border/30 text-xs">
                    {inquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-charcoal/10 transition-colors">
                        <td className="py-4 px-6 text-mist font-light">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-gold/60" />
                            {formatDate(inq.submittedAt)}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-bold text-signal-white">{inq.name}</td>
                        <td className="py-4 px-6 text-mist font-light">
                          <span className="flex items-center gap-1.5">
                            <Building className="w-3.5 h-3.5 text-gold/60" />
                            {inq.organization}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-2 py-0.5 rounded bg-charcoal/50 border border-glass-border text-[10px] font-semibold">
                            {inq.industry}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-mist font-light space-y-1">
                          <span className="flex items-center gap-1.5">
                            <Mail className="w-3 h-3 text-gold/50" /> {inq.email}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-gold/50" /> {inq.phone}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="relative inline-block text-left">
                            <select
                              value={inq.status}
                              disabled={statusUpdatingId === inq.id}
                              onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                              className={`px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-wider focus:outline-none appearance-none pr-8 cursor-pointer ${getStatusBadgeClass(inq.status)}`}
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Closed">Closed</option>
                            </select>
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 text-[8px]">
                              ▼
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => setSelectedInquiry(inq)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-gold/15 text-gold hover:bg-gold/25 rounded-lg font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                          >
                            Read Message
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === "applications" && (
          <div className="bg-charcoal/20 border border-glass-border rounded-3xl overflow-hidden shadow-xl">
            {applications.length === 0 ? (
              <div className="py-20 text-center">
                <Briefcase className="w-12 h-12 text-mist/30 mx-auto mb-4" />
                <p className="text-sm text-mist font-light">No job applications received yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-glass-border/60 bg-charcoal/30 text-[10px] font-bold uppercase tracking-wider text-gold">
                      <th className="py-4 px-6">Applied At</th>
                      <th className="py-4 px-6">Candidate</th>
                      <th className="py-4 px-6">Position</th>
                      <th className="py-4 px-6">Contact Info</th>
                      <th className="py-4 px-6">Resume</th>
                      <th className="py-4 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-glass-border/30 text-xs">
                    {applications.map((app) => (
                      <tr key={app.id} className="hover:bg-charcoal/10 transition-colors">
                        <td className="py-4 px-6 text-mist font-light">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-gold/60" />
                            {formatDate(app.submittedAt)}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-bold text-signal-white">{app.fullName}</td>
                        <td className="py-4 px-6">
                          <span className="flex items-center gap-1.5 font-semibold text-gold">
                            <Briefcase className="w-3.5 h-3.5 flex-shrink-0" />
                            {app.position}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-mist font-light space-y-1">
                          <span className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-gold/50" /> {app.email}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-gold/50" /> {app.phone}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {app.resumeUrl ? (
                            <a
                              href={app.resumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gold/30 text-gold hover:bg-gold/10 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              View PDF
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          ) : (
                            <span className="text-[10px] text-mist/40 italic">No File</span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <div className="relative inline-block text-left">
                            <select
                              value={app.status}
                              disabled={statusUpdatingId === app.id}
                              onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                              className={`px-3 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-wider focus:outline-none appearance-none pr-8 cursor-pointer ${getStatusBadgeClass(app.status)}`}
                            >
                              <option value="New">New</option>
                              <option value="Interview Scheduled">Interview Scheduled</option>
                              <option value="Selected">Selected</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 text-[8px]">
                              ▼
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            {isMockAnalytics && (
              <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center gap-3 text-amber-400 text-xs animate-pulse">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <div>
                  <span className="font-bold">Database Fallback Active:</span> {analyticsMessage || "Running in mock statistics mode. Apply the SQL migration to enable database-backed tracking."}
                </div>
              </div>
            )}

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 animate-in fade-in duration-300">
              <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute right-4 top-4 text-gold/10 pointer-events-none">
                  <Activity className="w-10 h-10" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Total Visits</h4>
                <p className="text-3xl font-extrabold mt-1 text-signal-white">{analyticsLoading && analyticsStats.totalVisits === 0 ? "..." : analyticsStats.totalVisits}</p>
                <span className="text-[10px] text-mist/50 mt-1 block">All-time page views</span>
              </div>
              <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute right-4 top-4 text-gold/10 pointer-events-none">
                  <User className="w-10 h-10" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Unique Visitors</h4>
                <p className="text-3xl font-extrabold mt-1 text-signal-white">{analyticsLoading && analyticsStats.uniqueVisitors === 0 ? "..." : analyticsStats.uniqueVisitors}</p>
                <span className="text-[10px] text-mist/50 mt-1 block">Distinct browsers</span>
              </div>
              <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute right-4 top-4 text-gold/10 pointer-events-none">
                  <Clock className="w-10 h-10" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Today's Visits</h4>
                <p className="text-3xl font-extrabold mt-1 text-signal-white">{analyticsLoading && analyticsStats.todayVisits === 0 ? "..." : analyticsStats.todayVisits}</p>
                <span className="text-[10px] text-mist/50 mt-1 block">Since 00:00 UTC</span>
              </div>
              <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute right-4 top-4 text-gold/10 pointer-events-none">
                  <Calendar className="w-10 h-10" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Weekly Visits</h4>
                <p className="text-3xl font-extrabold mt-1 text-signal-white">{analyticsLoading && analyticsStats.weeklyVisits === 0 ? "..." : analyticsStats.weeklyVisits}</p>
                <span className="text-[10px] text-mist/50 mt-1 block">Past 7 days</span>
              </div>
              <div className="bg-charcoal/30 border border-glass-border p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute right-4 top-4 text-gold/10 pointer-events-none">
                  <Calendar className="w-10 h-10" />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-gold">Monthly Visits</h4>
                <p className="text-3xl font-extrabold mt-1 text-signal-white">{analyticsLoading && analyticsStats.monthlyVisits === 0 ? "..." : analyticsStats.monthlyVisits}</p>
                <span className="text-[10px] text-mist/50 mt-1 block">Past 30 days</span>
              </div>
            </div>

            {/* Recent Visitors Table */}
            <div className="bg-charcoal/20 border border-glass-border rounded-3xl overflow-hidden shadow-xl mt-8">
              <div className="p-6 border-b border-glass-border/60 bg-charcoal/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <h3 className="font-bold text-sm uppercase tracking-wider text-gold">Recent Traffic Stream</h3>
                </div>
                <div className="flex items-center gap-2">
                  {analyticsLoading && <RefreshCw className="w-3 h-3 animate-spin text-gold/60" />}
                  <p className="text-[10px] text-mist/50">Auto-refresh active (10s polling)</p>
                </div>
              </div>

              {recentVisits.length === 0 ? (
                <div className="py-20 text-center">
                  <Eye className="w-12 h-12 text-mist/30 mx-auto mb-4" />
                  <p className="text-sm text-mist font-light">No visits logged yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto font-sans">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-glass-border/60 bg-charcoal/30 text-[10px] font-bold uppercase tracking-wider text-gold">
                        <th className="py-4 px-6">Time</th>
                        <th className="py-4 px-6">Page Path</th>
                        <th className="py-4 px-6">Visitor ID</th>
                        <th className="py-4 px-6">Referrer</th>
                        <th className="py-4 px-6">Browser/Device</th>
                        <th className="py-4 px-6">IP Address</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-glass-border/30 text-xs">
                      {recentVisits.map((visit) => (
                        <tr key={visit.id} className="hover:bg-charcoal/10 transition-colors">
                          <td className="py-4 px-6 text-mist font-light">
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-gold/60" />
                              {formatDate(visit.created_at)}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <span className="px-2 py-0.5 rounded bg-gold/10 border border-gold/20 text-gold text-[10px] font-mono font-bold">
                              {visit.page_path}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-mono text-[10px] text-mist font-light" title={visit.visitor_id}>
                            {visit.visitor_id.substring(0, 12)}...
                          </td>
                          <td className="py-4 px-6 text-mist font-light max-w-[200px] truncate" title={visit.referrer || "Direct / None"}>
                            {visit.referrer ? (
                              <a
                                href={visit.referrer}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline text-gold/80 inline-flex items-center gap-1"
                              >
                                {visit.referrer}
                                <ExternalLink className="w-2.5 h-2.5 inline-block ml-0.5" />
                              </a>
                            ) : (
                              <span className="italic text-mist/40 text-[10px]">Direct View</span>
                            )}
                          </td>
                          <td className="py-4 px-6 text-mist font-light max-w-[250px] truncate" title={visit.user_agent}>
                            {parseUserAgent(visit.user_agent)}
                          </td>
                          <td className="py-4 px-6 text-mist/80 font-mono text-[10px]">
                            {maskIpAddress(visit.ip_address)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-[600px] bg-charcoal border border-glass-border rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-glass-border/60 bg-charcoal/50 flex items-center justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-signal-white">Inquiry Details</h3>
                <p className="text-[10px] text-mist/60 mt-0.5">ID: {selectedInquiry.id}</p>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-1 border border-glass-border rounded-lg text-mist hover:text-signal-white transition-all cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6 text-xs border-b border-glass-border/30 pb-6">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1">Company / Organization</span>
                  <span className="text-signal-white font-semibold flex items-center gap-1.5 mt-0.5">
                    <Building className="w-3.5 h-3.5 text-gold/60" />
                    {selectedInquiry.organization}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1">Category / Industry</span>
                  <span className="text-signal-white font-semibold mt-0.5 block">{selectedInquiry.industry}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1">Contact Person</span>
                  <span className="text-signal-white font-semibold flex items-center gap-1.5 mt-0.5">
                    <User className="w-3.5 h-3.5 text-gold/60" />
                    {selectedInquiry.name}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1">Submitted On</span>
                  <span className="text-signal-white font-semibold flex items-center gap-1.5 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-gold/60" />
                    {formatDate(selectedInquiry.submittedAt)}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-1">Email & Phone</span>
                  <span className="text-mist block">
                    <a href={`mailto:${selectedInquiry.email}`} className="text-gold hover:underline mr-4">{selectedInquiry.email}</a>
                    <span>{selectedInquiry.phone}</span>
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-gold mb-2">Message Details</span>
                <div className="bg-obsidian border border-glass-border/50 p-4 rounded-xl text-xs text-mist leading-relaxed white-space-pre-wrap max-h-[220px] overflow-y-auto">
                  {selectedInquiry.message}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-glass-border/30">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold">Status:</span>
                  <select
                    value={selectedInquiry.status}
                    disabled={statusUpdatingId === selectedInquiry.id}
                    onChange={(e) => updateInquiryStatus(selectedInquiry.id, e.target.value)}
                    className={`px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider focus:outline-none appearance-none pr-8 cursor-pointer ${getStatusBadgeClass(selectedInquiry.status)}`}
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="px-5 py-2 bg-charcoal border border-glass-border text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-glass-border/10 hover:text-signal-white transition-all cursor-pointer"
                >
                  Close View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
