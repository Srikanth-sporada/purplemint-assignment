import { useState } from 'react';
import { useToast } from '@astryxdesign/core/Toast';
import type { AuthSession } from '../../shared/types';
import { ExistingPasswordStep } from './ExistingPasswordStep';
import { NewPasswordStep } from './NewPasswordStep';
import { OtpVerificationStep } from './OtpVerificationStep';
import { RecoveryInboxStep } from './RecoveryInboxStep';
import { RecoveryRequestStep } from './RecoveryRequestStep';
import { SignInOrSignUpStep } from './SignInOrSignUpStep';
import type { AuthFlowState, AuthMethod } from './types';

interface AuthFlowProps {
  onBackToLanding: () => void;
  onCompleteAuth: (session: AuthSession) => void;
}

export function AuthFlow({ onBackToLanding, onCompleteAuth }: AuthFlowProps) {
  const showToast = useToast();
  const [state, setState] = useState<AuthFlowState>({
    step: '3a-entry',
    method: 'email',
    identifier: '',
    isNewAccount: true,
  });

  const isExistingIdentifier = (identifier: string) =>
    identifier.toLowerCase().includes('existing');

  const handleEntryContinue = (identifier: string, method: AuthMethod) => {
    const existing = isExistingIdentifier(identifier);
    if (method === 'phone') {
      setState({
        step: '3e-otp',
        method,
        identifier,
        isNewAccount: !existing,
      });
      return;
    }

    setState({
      step: existing ? '3b-existing-password' : '3c-new-password',
      method,
      identifier,
      isNewAccount: !existing,
    });
  };

  const handleSocialAuth = (provider: 'google' | 'apple') => {
    showToast({
      body: `Signed in with ${provider === 'google' ? 'Google' : 'Apple'}`,
      type: 'info',
    });
    onCompleteAuth({
      identifier: `creator@${provider}.auth`,
      method: 'email',
      isNewAccount: true,
      isAuthenticated: true,
    });
  };

  switch (state.step) {
    case '3a-entry':
      return (
        <SignInOrSignUpStep
          method={state.method}
          initialIdentifier={state.identifier}
          onMethodChange={(method) => setState((prev) => ({ ...prev, method }))}
          onContinue={handleEntryContinue}
          onSocialAuth={handleSocialAuth}
          onBackToLanding={onBackToLanding}
        />
      );

    case '3b-existing-password':
      return (
        <ExistingPasswordStep
          email={state.identifier}
          onSuccess={() =>
            onCompleteAuth({
              identifier: state.identifier,
              method: state.method,
              isNewAccount: false,
              isAuthenticated: true,
            })
          }
          onForgotPassword={() =>
            setState((prev) => ({ ...prev, step: '3b-recovery-request' }))
          }
          onBack={() => setState((prev) => ({ ...prev, step: '3a-entry' }))}
        />
      );

    case '3b-recovery-request':
      return (
        <RecoveryRequestStep
          initialEmail={state.identifier}
          onSendResetLink={(email) =>
            setState((prev) => ({
              ...prev,
              identifier: email,
              step: '3b-recovery-inbox',
            }))
          }
          onBack={() =>
            setState((prev) => ({ ...prev, step: '3b-existing-password' }))
          }
        />
      );

    case '3b-recovery-inbox':
      return (
        <RecoveryInboxStep
          email={state.identifier}
          onResend={() =>
            showToast({
              body: `Reset link resent to ${state.identifier}`,
              type: 'info',
            })
          }
          onBackToSignIn={() =>
            setState((prev) => ({ ...prev, step: '3b-existing-password' }))
          }
        />
      );

    case '3c-new-password':
      return (
        <NewPasswordStep
          email={state.identifier}
          onContinue={() =>
            setState((prev) => ({ ...prev, step: '3e-otp' }))
          }
          onBack={() => setState((prev) => ({ ...prev, step: '3a-entry' }))}
        />
      );

    case '3e-otp':
      return (
        <OtpVerificationStep
          identifier={state.identifier}
          onVerified={() =>
            onCompleteAuth({
              identifier: state.identifier,
              method: state.method,
              isNewAccount: state.isNewAccount,
              isAuthenticated: true,
            })
          }
          onResend={() =>
            showToast({
              body: `Verification code resent to ${state.identifier}`,
              type: 'info',
            })
          }
          onBack={() =>
            setState((prev) => ({
              ...prev,
              step: prev.method === 'phone' ? '3a-entry' : '3c-new-password',
            }))
          }
        />
      );
  }
}
