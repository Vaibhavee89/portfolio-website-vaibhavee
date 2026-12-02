import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  devToUrl: string;
}

interface BlogPostRow {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  read_time: string;
  dev_to_url: string;
}

export const useBlogPosts = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: () => fetchJson<BlogPostRow[]>('/api/blog-posts', 'Failed to fetch blog posts'),
    select: (rows): BlogPost[] =>
      rows.map((post) => ({
        id: post.id,
        title: post.title,
        excerpt: post.excerpt,
        date: post.date,
        readTime: post.read_time,
        devToUrl: post.dev_to_url,
      })),
  });
  return { blogPosts: data ?? [], loading: isLoading, error: error ? error.message : null };
};
