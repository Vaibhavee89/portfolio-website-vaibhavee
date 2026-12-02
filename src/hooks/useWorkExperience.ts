import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';

export interface WorkItem {
  title: string;
  organisation: string;
  period: string;
  description: string;
  badge: string;
}

export const useWorkExperience = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['workExperience'],
    queryFn: () => fetchJson<WorkItem[]>('/api/work-experience', 'Failed to fetch work experience'),
  });
  return { workExperience: data ?? [], loading: isLoading, error: error ? error.message : null };
};
