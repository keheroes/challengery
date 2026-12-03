import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {ageGateService} from "@/features/age-gate/api/data-service";

const KEY = ['age-confirmed'] as const;

export const useAgeConfirmation = () =>
  useQuery({ queryKey: KEY, queryFn: ageGateService.isConfirmed, staleTime: Infinity });

function useAgeMutation(fn: () => Promise<void>) {
  const qc = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => qc.invalidateQueries({ queryKey: KEY }) });
}

export const useConfirmAge = () => useAgeMutation(ageGateService.confirm);
export const useRevokeAge = () => useAgeMutation(ageGateService.revoke);
