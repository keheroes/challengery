import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { useMediaQuery } from '@/hooks/use-media-query';
import { queryClient } from '@/lib/query-client';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const isDesktop = useMediaQuery('(min-width: 640px)');

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster richColors position={isDesktop ? 'top-right' : 'bottom-center'} />
    </QueryClientProvider>
  );
}
