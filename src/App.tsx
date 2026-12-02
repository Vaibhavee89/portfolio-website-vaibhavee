import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { SiteSettingsProvider } from "./contexts/SiteSettingsContext";
import { queryClient } from "./lib/queryClient";

const BlogPage = lazy(() => import("./pages/BlogPage"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Login = lazy(() => import("./pages/admin/Login"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Projects = lazy(() => import("./pages/admin/Projects"));
const Skills = lazy(() => import("./pages/admin/Skills"));
const AboutMe = lazy(() => import("./pages/admin/AboutMe"));
const ComingSoon = lazy(() => import("./pages/admin/ComingSoon"));
const Certifications = lazy(() => import("./pages/admin/Certifications"));
const Education = lazy(() => import("./pages/admin/Education"));
const WorkExperience = lazy(() => import("./pages/admin/WorkExperience"));
const SettingsPage = lazy(() => import("./pages/admin/Settings"));
const BlogPosts = lazy(() => import("./pages/admin/BlogPosts"));
const Events = lazy(() => import("./pages/admin/Events"));
const ProtectedRoute = lazy(() => import("./components/admin/ProtectedRoute"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const SpaceBackground = lazy(() => import("./components/three/SpaceBackground"));

// The space scene is for the public portfolio pages only — the admin
// dashboard uses its own plain UI, so it's skipped there.
const SiteBackground = () => {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);

  // Defer the WebGL scene (and the three.js chunk) until the page has had a
  // chance to paint.
  useEffect(() => {
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 500);
    return () => clearTimeout(t);
  }, []);

  if (!ready || pathname.startsWith("/admin")) return null;
  return (
    <Suspense fallback={null}>
      <SpaceBackground />
    </Suspense>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <SiteSettingsProvider>
        <BrowserRouter>
          <SiteBackground />
          <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            
            <Route path="/admin/login" element={<Login />} />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="projects" element={<Projects />} />
              <Route path="skills" element={<Skills />} />
              <Route path="about" element={<AboutMe />} />
              <Route path="certifications" element={<Certifications />} />
              <Route path="education" element={<Education />} />
              <Route path="work-experience" element={<WorkExperience />} />
              <Route path="blog-posts" element={<BlogPosts />} />
              <Route path="events" element={<Events />} />
              <Route path="settings" element={<SettingsPage />} />
              {/* Sidebar sections without an editor yet — show a placeholder instead of a blank page */}
              <Route path="*" element={<ComingSoon />} />
            </Route>
            
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
        </SiteSettingsProvider>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;