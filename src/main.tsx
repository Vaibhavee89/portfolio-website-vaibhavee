import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { queryClient, fetchJson, PUBLIC_ENDPOINTS } from './lib/queryClient'

// Kick off public data requests immediately (public pages only) so they
// overlap with rendering rather than waiting for component effects.
if (!window.location.pathname.startsWith('/admin')) {
  for (const [key, url] of Object.entries(PUBLIC_ENDPOINTS)) {
    queryClient.prefetchQuery({
      queryKey: [key],
      queryFn: () => fetchJson(url, `Failed to fetch ${key}`),
    });
  }
}

createRoot(document.getElementById("root")!).render(<App />);
