import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';

export interface EventImage {
  src: string;
  alt: string;
  caption: string;
}

interface EventRow {
  id: string;
  image_url: string;
  alt_text: string;
  caption: string;
}

export const useEvents = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['events'],
    queryFn: () => fetchJson<EventRow[]>('/api/events', 'Failed to fetch events'),
    select: (rows): EventImage[] =>
      rows.map((event) => ({ src: event.image_url, alt: event.alt_text, caption: event.caption })),
  });
  return { events: data ?? [], loading: isLoading, error: error ? error.message : null };
};
