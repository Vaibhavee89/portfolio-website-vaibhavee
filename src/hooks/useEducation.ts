import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';

export interface EducationItem {
  title: string;
  period: string;
  description: string;
}

export const useEducation = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['education'],
    queryFn: () => fetchJson<EducationItem[]>('/api/education', 'Failed to fetch education'),
  });
  return { education: data ?? [], loading: isLoading, error: error ? error.message : null };
};
