import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { AuthLayout } from './AuthLayout';

interface RecoveryRequestStepProps {
  initialEmail: string;
  onSendResetLink: (email: string) => void;
  onBack: () => void;
}

export function RecoveryRequestStep({
  initialEmail,
  onSendResetLink,
  onBack,
}: RecoveryRequestStepProps) {
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError(null);
    onSendResetLink(email.trim());
  };

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter the email associated with your account and we'll send a reset link."
      onBack={onBack}
      showBrandMark={false}
    >
      <VStack gap={4} width="100%">
        <TextInput
          label="Email"
          type="email"
          placeholder="you@email.com"
          value={email}
          width="100%"
          status={error ? { type: 'error', message: error } : undefined}
          onChange={(next) => {
            setEmail(next);
            if (error) setError(null);
          }}
          onEnter={handleSubmit}
        />

        <Button
          label="Send Reset Link"
          variant="primary"
          size="lg"
          width="100%"
          isDisabled={email.trim().length === 0}
          onClick={handleSubmit}
        />
      </VStack>
    </AuthLayout>
  );
}
