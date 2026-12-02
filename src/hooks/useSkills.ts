import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';
import { Code, type LucideIcon } from 'lucide-react';
import { resolveIcon } from '@/lib/icons';

export interface Skill {
  name: string;
  Icon: LucideIcon;
}

interface SkillRow {
  id: string;
  name: string;
  icon_name: string;
  display_order: number;
}

export const useSkills = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['skills'],
    queryFn: () => fetchJson<SkillRow[]>('/api/skills', 'Failed to fetch skills'),
    select: (rows): Skill[] =>
      rows.map((row) => ({
        name: row.name,
        Icon: resolveIcon(row.icon_name, Code),
      })),
  });
  return { skills: data ?? [], loading: isLoading, error: error ? error.message : null };
};
