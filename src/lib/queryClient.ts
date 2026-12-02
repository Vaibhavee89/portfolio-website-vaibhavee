import { QueryClient } from '@tanstack/react-query';

// Public content changes rarely, so keep it fresh for a minute and don't
// refetch every time the tab regains focus.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export async function fetchJson<T>(url: string, failMessage: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(failMessage);
  return res.json();
}

// Endpoints every public page needs. Started before React mounts (see
// main.tsx) so requests run in parallel with the JS bundle download/parse
// instead of waiting for each component's effect.
export const PUBLIC_ENDPOINTS: Record<string, string> = {
  settings: '/api/settings',
  projects: '/api/projects',
  blogPosts: '/api/blog-posts',
  events: '/api/events',
  aboutMe: '/api/about-me',
  skills: '/api/skills',
  education: '/api/education',
  certifications: '/api/certifications',
  workExperience: '/api/work-experience',
};
