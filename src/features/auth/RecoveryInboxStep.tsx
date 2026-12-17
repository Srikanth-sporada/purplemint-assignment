import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { EnvelopeOpen } from '@phosphor-icons/react';
import { AuthLayout } from './AuthLayout';

interface RecoveryInboxStepProps {
  email: string;
  onResend: () => void;
  onBackToSignIn: () => void;
}

export function RecoveryInboxStep({
  email,
  onResend,
  onBackToSignIn,
}: RecoveryInboxStepProps) {
  return (
    <AuthLayout
      title="Check your inbox"
      subtitle={`We sent a password reset link to ${email}.`}
      onBack={onBackToSignIn}
      showBrandMark={false}
    >
      <VStack gap={4} align="center" width="100%">
        <Icon icon={EnvelopeOpen} size="lg" color="secondary" />
        <Text color="secondary" justify="center">
          Click the link in your email to choose a new password. If you don&apos;t
          see it, check your spam folder.
        </Text>
        <Button
          label="Back to Sign In"
          variant="primary"
          size="lg"
          width="100%"
          onClick={onBackToSignIn}
        />
        <Button
          label="Resend reset email"
          variant="ghost"
          size="sm"
          onClick={onResend}
        />
      </VStack>
    </AuthLayout>
  );
}
