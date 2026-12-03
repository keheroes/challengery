import { useMatch } from 'react-router-dom';
import { paths } from '@/config/paths';

export function useIsAdultArea(): boolean {
  return useMatch(paths.adult.path + '/*') !== null;
}
