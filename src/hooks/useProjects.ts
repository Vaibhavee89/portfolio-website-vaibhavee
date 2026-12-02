import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export interface ProjectDetails extends Project {
  fullDescription: string;
  liveLink?: string;
  githubLink?: string;
  images: string[];
}

interface ProjectRow {
  id: string;
  title: string;
  description: string;
  full_description: string | null;
  image_url: string | null;
  tags: string[];
  live_link: string | null;
  github_link: string | null;
}

const toProject = (project: ProjectRow): Project => ({
  id: project.id,
  title: project.title,
  description: project.description,
  image: project.image_url || '',
  tags: project.tags || [],
});

export const useProjects = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['projects'],
    queryFn: () => fetchJson<ProjectRow[]>('/api/projects', 'Failed to fetch projects'),
    select: (rows) => rows.map(toProject),
  });
  return { projects: data ?? [], loading: isLoading, error: error ? error.message : null };
};

export const useProjectDetails = (projectId: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () =>
      fetchJson<ProjectRow>(`/api/projects?id=${encodeURIComponent(projectId)}`, 'Project not found'),
    enabled: !!projectId,
    select: (p): ProjectDetails => ({
      id: p.id,
      title: p.title,
      description: p.description,
      fullDescription: p.full_description || p.description,
      image: p.image_url || '',
      tags: p.tags || [],
      liveLink: p.live_link || undefined,
      githubLink: p.github_link || undefined,
      images: p.image_url ? [p.image_url] : [],
    }),
  });
  return { project: data ?? null, loading: isLoading, error: error ? error.message : null };
};
