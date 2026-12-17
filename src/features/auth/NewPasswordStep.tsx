import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { AuthLayout } from './AuthLayout';

interface NewPasswordStepProps {
  email: string;
  onContinue: () => void;
  onBack: () => void;
}

export function NewPasswordStep({
  email,
  onContinue,
  onBack,
}: NewPasswordStepProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const hasMinLength = password.length >= 8;
  const hasNumberOrSymbol = /[\d\W]/.test(password);

  const handleSubmit = () => {
    if (!hasMinLength || !hasNumberOrSymbol) {
      setError(
        'Password is too weak. Use at least 8 characters including a number or symbol.'
      );
      return;
    }
    setError(null);
    onContinue();
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle={`Set a password for ${email}`}
      onBack={onBack}
      showBrandMark={false}
    >
      <VStack gap={4} width="100%">
        <TextInput
          label="Password"
          type="password"
          placeholder="Create a strong password"
          value={password}
          width="100%"
          status={error ? { type: 'error', message: error } : undefined}
          onChange={(next) => {
            setPassword(next);
            if (error) setError(null);
          }}
          onEnter={handleSubmit}
        />

        <VStack gap={1}>
          <Text size="sm" color={hasMinLength ? 'primary' : 'secondary'}>
            {hasMinLength ? '✓' : '•'} At least 8 characters
          </Text>
          <Text size="sm" color={hasNumberOrSymbol ? 'primary' : 'secondary'}>
            {hasNumberOrSymbol ? '✓' : '•'} At least one number or symbol
          </Text>
        </VStack>

        <Button
          label="Create Account"
          variant="primary"
          size="lg"
          width="100%"
          isDisabled={password.length === 0}
          onClick={handleSubmit}
        />
      </VStack>
    </AuthLayout>
  );
}
