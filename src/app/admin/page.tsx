"use client";

import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type AdminUser = { email: string };

export default function AdminDashboard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [heroTitle, setHeroTitle] = useState("Building Modern Digital Experiences");
  const [heroSubtitle, setHeroSubtitle] = useState("Frontend Engineer • React Specialist");

  useEffect(() => {
    fetch("/api/admin/me")
      .then((r) => r.json())
      .then((data) => setUser(data.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Login failed");
        return;
      }

      setUser({ email: data.email });
      setPassword("");
      toast.success("Successfully logged in!");
    } catch {
      toast.error("Could not connect to the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setUser(null);
    toast.success("Logged out!");
  };

  const handleSaveCMS = async () => {
    toast.success("CMS configurations saved (Mocked)!");
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background text-foreground">
        <span className="text-xl font-mono animate-pulse">Loading workspace...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-20 px-6">
      <ToastContainer position="bottom-right" theme="dark" />
      <div className="container mx-auto max-w-4xl">

        {!user ? (
          <div className="max-w-md mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
            <h1 className="text-3xl font-heading font-bold mb-2 text-center">Admin Access</h1>
            <p className="text-xs font-mono text-muted text-center mb-6">
              Default: admin@mostafa.dev / admin123
            </p>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none"
                  placeholder="admin@mostafa.dev"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary/95 text-background font-semibold py-4 rounded-xl transition-colors disabled:opacity-50"
              >
                {submitting ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
              <div>
                <h1 className="text-4xl font-heading font-black">CMS Admin Workspace</h1>
                <p className="text-sm text-muted font-mono mt-1">Logged in as {user.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-4 py-2 rounded-xl text-sm font-mono transition-colors"
              >
                Logout
              </button>
            </div>

            <div className="space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-heading font-bold mb-6 text-primary">Hero Configuration</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Headline</label>
                    <input
                      type="text"
                      value={heroTitle}
                      onChange={(e) => setHeroTitle(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted uppercase tracking-widest mb-2">Subheadline</label>
                    <input
                      type="text"
                      value={heroSubtitle}
                      onChange={(e) => setHeroSubtitle(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl px-4 py-3 text-foreground outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleSaveCMS}
                className="w-full bg-primary text-background font-semibold py-4 rounded-xl hover:scale-[1.02] transition-transform"
              >
                Save CMS Configurations
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
