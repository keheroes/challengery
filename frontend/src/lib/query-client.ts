import { QueryClient } from '@tanstack/react-query';
import {shouldRetry} from "@/lib/api-error";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (failureCount, error) => failureCount < 1 && shouldRetry(error),
    },
  },
});
