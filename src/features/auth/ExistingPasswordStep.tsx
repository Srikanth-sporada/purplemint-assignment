import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowLeft, Eye, EyeSlash } from '@phosphor-icons/react';

interface ExistingPasswordStepProps {
  email: string;
  onSuccess: () => void;
  onForgotPassword: () => void;
  onBack: () => void;
}

export function ExistingPasswordStep({
  email,
  onSuccess,
  onForgotPassword,
  onBack,
}: ExistingPasswordStepProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (password === 'wrong') {
      setError('Incorrect password. Please try again or reset your password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError(null);
    onSuccess();
  };

  return (
    <VStack gap={5} padding={6} width="100%">
      <HStack justify="start" width="100%">
        <Button
          label="Back"
          variant="ghost"
          size="sm"
          isIconOnly
          icon={<Icon icon={ArrowLeft} size="sm" />}
          onClick={onBack}
        />
      </HStack>

      <HStack
        justify="between"
        align="center"
        width="100%"
        padding={3}
        style={{
          backgroundColor: 'var(--color-background-wash)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <Text size="sm" weight="medium">
          {email}
        </Text>
        <Button label="Edit" variant="ghost" size="sm" onClick={onBack} />
      </HStack>

      <VStack gap={1} align="start" width="100%">
        <Heading level={3}>Enter your password</Heading>
        <Text color="secondary" size="sm">
          Welcome back! Enter your password to continue.
        </Text>
      </VStack>

      <HStack gap={2} align="start" width="100%">
        <TextInput
          label="Password"
          isLabelHidden
          type={showPassword ? 'text' : 'password'}
          size="lg"
          placeholder="Enter your password"
          value={password}
          width="100%"
          status={error ? { type: 'error', message: error } : undefined}
          onChange={(next) => {
            setPassword(next);
            if (error) setError(null);
          }}
          onEnter={handleSubmit}
        />
        <Button
          label={showPassword ? 'Hide password' : 'Show password'}
          variant="ghost"
          size="lg"
          isIconOnly
          icon={<Icon icon={showPassword ? EyeSlash : Eye} size="sm" />}
          onClick={() => setShowPassword((prev) => !prev)}
        />
      </HStack>

      <HStack justify="end" width="100%">
        <Button
          label="Forgot password?"
          variant="ghost"
          size="sm"
          onClick={onForgotPassword}
        />
      </HStack>

      <Button
        label="Log In"
        variant="primary"
        size="lg"
        width="100%"
        isDisabled={password.length === 0}
        onClick={handleSubmit}
      />
    </VStack>
  );
}
