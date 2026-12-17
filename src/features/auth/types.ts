export type AuthStep =
  | '3a-entry'
  | '3b-existing-password'
  | '3b-recovery-request'
  | '3b-recovery-inbox'
  | '3c-new-password'
  | '3e-otp';

export type AuthMethod = 'email' | 'phone';

export interface AuthFlowState {
  step: AuthStep;
  method: AuthMethod;
  identifier: string;
  isNewAccount: boolean;
}
