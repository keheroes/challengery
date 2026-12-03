export const config = {
  dataSource: (import.meta.env.VITE_DATA_SOURCE ?? 'local') as 'local' | 'supabase',
};
