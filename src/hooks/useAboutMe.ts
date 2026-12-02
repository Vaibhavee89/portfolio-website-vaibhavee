import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';

export interface Highlight {
  id: string;
  title: string;
  description: string;
  order: number;
}

export interface AboutMe {
  id: string;
  title: string;
  description: string;
  image_url: string;
  highlights: Highlight[];
  created_at: string;
  updated_at: string;
}

export function useAboutMe() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['aboutMe'],
    queryFn: () => fetchJson<AboutMe>('/api/about-me', 'Failed to fetch about me data'),
  });
  return {
    aboutMe: data ?? null,
    loading: isLoading,
    error: error ? error.message : null,
    refetch: async () => { await refetch(); },
  };
}
