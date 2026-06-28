import { NextResponse } from "next/server";

export async function GET() {
  const token = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;
  const username = "Mostafa2132"; // User's GitHub username

  // Headers config
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };
  if (token) {
    headers["Authorization"] = `token ${token}`;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30&type=public`, {
      headers,
      next: { revalidate: 3600 }
    });

    if (!res.ok) {
      throw new Error(`GitHub API returned status ${res.status}`);
    }

    const data = await res.json();
    
    const projects = data
      .filter((repo: { fork?: boolean }) => !repo.fork)
      .sort((a: { stargazers_count: number; updated_at: string }, b: { stargazers_count: number; updated_at: string }) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .map((repo: {
        id: number;
        name: string;
        description: string | null;
        html_url: string;
        homepage: string | null;
        stargazers_count: number;
        forks_count: number;
        language: string | null;
        updated_at: string;
        topics: string[];
      }) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || "",
      url: repo.html_url,
        homepage: repo.homepage || null,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language || "",
        updatedAt: repo.updated_at,
        topics: repo.topics || []
      }));

    return NextResponse.json(projects);
  } catch (error: any) {
    // Return mock fallback data if GitHub API fails/rate-limited
    const mockProjects = [
      {
        id: 1,
        name: "wasalny-ride-sharing",
        description: "A premium real-time ride-sharing ecosystem powered by NestJS, React Native, Socket.io, and Redis.",
        url: "#",
        stars: 12,
        forks: 4,
        language: "TypeScript",
        updatedAt: new Date().toISOString(),
        topics: ["react-native", "nestjs", "socket-io", "redis", "postgresql"]
      },
      {
        id: 2,
        name: "premium-portfolio-os",
        description: "A digital operating system personal portfolio built with Next.js 15, Three.js, and GSAP.",
        url: "#",
        stars: 35,
        forks: 2,
        language: "TypeScript",
        updatedAt: new Date().toISOString(),
        topics: ["nextjs", "threejs", "gsap", "tailwind-css"]
      },
      {
        id: 3,
        name: "cyber-cms-dashboard",
        description: "Futuristic CMS admin dashboard with Supabase auth and advanced WebGL analytic visualizations.",
        url: "#",
        stars: 8,
        forks: 1,
        language: "TypeScript",
        updatedAt: new Date().toISOString(),
        topics: ["supabase", "react", "recharts", "tailwind-v4"]
      }
    ];

    return NextResponse.json(mockProjects);
  }
}
