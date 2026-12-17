import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { DeviceMobile, EnvelopeSimple } from '@phosphor-icons/react';
import { AuthLayout } from './AuthLayout';
import type { AuthMethod } from './types';

interface SignInOrSignUpStepProps {
  method: AuthMethod;
  initialIdentifier: string;
  onMethodChange: (method: AuthMethod) => void;
  onContinue: (identifier: string, method: AuthMethod) => void;
  onSocialAuth: (provider: 'google' | 'apple') => void;
  onBackToLanding: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s()-]{8,16}$/;

function GoogleColorIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function AppleSolidIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z"
      />
    </svg>
  );
}

export function SignInOrSignUpStep({
  method,
  initialIdentifier,
  onMethodChange,
  onContinue,
  onSocialAuth,
}: SignInOrSignUpStepProps) {
  const [value, setValue] = useState(initialIdentifier);
  const [error, setError] = useState<string | null>(null);

  const isEmail = method === 'email';
  const trimmed = value.trim();

  const handleSubmit = () => {
    if (isEmail && !EMAIL_RE.test(trimmed)) {
      setError('Please enter a valid email address (e.g. you@email.com).');
      return;
    }
    if (!isEmail && !PHONE_RE.test(trimmed)) {
      setError('Please enter a valid mobile number with country code.');
      return;
    }
    setError(null);
    onContinue(trimmed, method);
  };

  const handleToggleMethod = () => {
    setError(null);
    setValue('');
    onMethodChange(isEmail ? 'phone' : 'email');
  };

  return (
    <AuthLayout
      title="Welcome to Creators.app"
      subtitle="Please sign in or sign up below."
      showBrandMark
    >
      <VStack gap={4} width="100%">
        <VStack gap={2} width="100%">
          <HStack justify="between" align="center" width="100%">
            <Text weight="semibold" size="sm">
              {isEmail ? 'Email' : 'Mobile Number'}
            </Text>
            <Button
              label={isEmail ? 'Use Mobile Number' : 'Use Email'}
              variant="ghost"
              size="sm"
              icon={<Icon icon={isEmail ? DeviceMobile : EnvelopeSimple} size="sm" />}
              onClick={handleToggleMethod}
            />
          </HStack>

          <TextInput
            label={isEmail ? 'Email' : 'Mobile Number'}
            isLabelHidden
            type={isEmail ? 'email' : 'tel'}
            size="lg"
            placeholder={isEmail ? 'you@email.com' : '+91 98765 43210'}
            value={value}
            width="100%"
            status={error ? { type: 'error', message: error } : undefined}
            onChange={(next) => {
              setValue(next);
              if (error) setError(null);
            }}
            onEnter={handleSubmit}
          />
        </VStack>

        <Button
          label={isEmail ? 'Continue with Email' : 'Continue with Phone'}
          variant="primary"
          size="lg"
          width="100%"
          isDisabled={trimmed.length === 0}
          onClick={handleSubmit}
        />

        <Divider />

        <VStack gap={2} width="100%">
          <Button
            label="Sign in with Google"
            variant="secondary"
            size="lg"
            width="100%"
            icon={<GoogleColorIcon />}
            onClick={() => onSocialAuth('google')}
          />
          <Button
            label="Sign in with Apple"
            variant="secondary"
            size="lg"
            width="100%"
            icon={<AppleSolidIcon />}
            onClick={() => onSocialAuth('apple')}
          />
        </VStack>
      </VStack>
    </AuthLayout>
  );
}
