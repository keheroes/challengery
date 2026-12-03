import {
  type AgeConfirmationRepository,
  SessionStorageAgeConfirmationRepository
} from "@/features/age-gate/api/age-confirmation-repository";


const repo: AgeConfirmationRepository = new SessionStorageAgeConfirmationRepository();

export const ageGateService = {
  isConfirmed: () => repo.isConfirmed(),
  confirm: () => repo.confirm(),
  revoke: () => repo.revoke(),
};
