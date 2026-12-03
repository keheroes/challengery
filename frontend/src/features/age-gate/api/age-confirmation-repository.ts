export interface AgeConfirmationRepository {
  isConfirmed(): Promise<boolean>;
  confirm(): Promise<void>;
  revoke(): Promise<void>;
}

const KEY = 'challengery:age-confirmed';

/** Potvrzení platí jen do zavření záložky (sessionStorage). */
export class SessionStorageAgeConfirmationRepository implements AgeConfirmationRepository {
  async isConfirmed() {
    try {
      return sessionStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  }
  async confirm() {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
  }
  async revoke() {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }
}
