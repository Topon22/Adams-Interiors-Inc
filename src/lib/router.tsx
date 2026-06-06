'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface RouterState {
  currentPage: 'home' | 'service';
  serviceSlug: string | null;
  navigate: (page: 'home' | 'service', serviceSlug?: string) => void;
}

const RouterContext = createContext<RouterState>({
  currentPage: 'home',
  serviceSlug: null,
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}

function parseHash(hash: string): { page: 'home' | 'service'; slug: string | null } {
  if (!hash || hash === '#' || hash === '#/') {
    return { page: 'home', slug: null };
  }
  const match = hash.match(/^#\/services\/([a-z0-9-]+)$/);
  if (match) {
    return { page: 'service', slug: match[1] };
  }
  return { page: 'home', slug: null };
}

function getInitialHashState(): { page: 'home' | 'service'; slug: string | null } {
  if (typeof window !== 'undefined') {
    return parseHash(window.location.hash);
  }
  return { page: 'home', slug: null };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(() => getInitialHashState());

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHash(window.location.hash);
      setState(parsed);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: 'home' | 'service', slug?: string) => {
    if (page === 'home') {
      window.location.hash = '#/';
    } else if (page === 'service' && slug) {
      window.location.hash = `#/services/${slug}`;
    }
  }, []);

  return (
    <RouterContext.Provider value={{ currentPage: state.page, serviceSlug: state.slug, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
