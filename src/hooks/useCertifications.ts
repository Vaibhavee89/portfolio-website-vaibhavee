import { useQuery } from '@tanstack/react-query';
import { fetchJson } from '@/lib/queryClient';
import { Award, type LucideIcon } from 'lucide-react';
import { resolveIcon } from '@/lib/icons';

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  Icon: LucideIcon;
  credentialUrl?: string;
  description?: string;
}

interface CertificationRow {
  id: string;
  name: string;
  issuer: string;
  date: string | null;
  icon_name: string;
  credential_url: string | null;
  description: string | null;
}

export const useCertifications = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['certifications'],
    queryFn: () => fetchJson<CertificationRow[]>('/api/certifications', 'Failed to fetch certifications'),
    select: (rows): Certification[] =>
      rows.map((cert) => ({
        name: cert.name,
        issuer: cert.issuer,
        date: cert.date || '',
        Icon: resolveIcon(cert.icon_name, Award),
        credentialUrl: cert.credential_url || undefined,
        description: cert.description || undefined,
      })),
  });
  return { certifications: data ?? [], loading: isLoading, error: error ? error.message : null };
};
