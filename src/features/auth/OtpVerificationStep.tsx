import { useEffect, useRef, useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowLeft } from '@phosphor-icons/react';

interface OtpVerificationStepProps {
  identifier: string;
  onVerified: () => void;
  onResend: () => void;
  onBack: () => void;
}

const DIGIT_COUNT = 6;

export function OtpVerificationStep({
  identifier,
  onVerified,
  onResend,
  onBack,
}: OtpVerificationStepProps) {
  const [digits, setDigits] = useState<string[]>(Array(DIGIT_COUNT).fill(''));
  const [error, setError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const code = digits.join('');
  const isComplete = digits.every((d) => /^\d$/.test(d));

  const focusBox = (idx: number) => {
    inputRefs.current[idx]?.focus();
    inputRefs.current[idx]?.select();
  };

  const handleDigitChange = (idx: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (error) setError(null);

    if (cleaned.length > 1) {
      const next = [...digits];
      for (let i = 0; i < DIGIT_COUNT - idx && i < cleaned.length; i++) {
        next[idx + i] = cleaned[i];
      }
      setDigits(next);
      const nextFocus = Math.min(idx + cleaned.length, DIGIT_COUNT - 1);
      focusBox(nextFocus);
      return;
    }

    const next = [...digits];
    next[idx] = cleaned;
    setDigits(next);
    if (cleaned && idx < DIGIT_COUNT - 1) {
      focusBox(idx + 1);
    }
  };

  const handleKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      const next = [...digits];
      next[idx - 1] = '';
      setDigits(next);
      focusBox(idx - 1);
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      focusBox(idx - 1);
    } else if (e.key === 'ArrowRight' && idx < DIGIT_COUNT - 1) {
      focusBox(idx + 1);
    }
  };

  const handleSubmit = () => {
    if (!isComplete) {
      setError('Enter the 6-digit code sent to your device.');
      return;
    }
    if (code === '000000') {
      setError('Incorrect verification code. Please check and try again.');
      return;
    }
    setError(null);
    onVerified();
  };

  const handleResend = () => {
    setSecondsLeft(30);
    setDigits(Array(DIGIT_COUNT).fill(''));
    setError(null);
    onResend();
    focusBox(0);
  };

  return (
    <VStack gap={5} padding={4} width="100%">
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

      <VStack gap={1} align="start" width="100%">
        <Heading level={3}>Enter verification code</Heading>
        <Text color="secondary" size="sm">
          We sent a 6-digit code to {identifier}.
        </Text>
      </VStack>

      <HStack gap={2} justify="center" width="100%">
        {digits.map((digit, idx) => (
          <TextInput
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
              if (el) {
                el.style.textAlign = 'center';
                el.style.fontWeight = '600';
                el.style.fontSize = '20px';
              }
            }}
            label={`Digit ${idx + 1}`}
            isLabelHidden
            type="tel"
            inputMode="numeric"
            autoComplete={idx === 0 ? 'one-time-code' : undefined}
            size="lg"
            width={48}
            controlStyle={{ height: 52, paddingInline: 0 }}
            value={digit}
            hasAutoFocus={idx === 0}
            status={error ? { type: 'error' } : undefined}
            onChange={(val) => handleDigitChange(idx, val)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onEnter={handleSubmit}
          />
        ))}
      </HStack>

      {error && (
        <Banner
          status="error"
          collapsible={false}
          title={error}
        />
      )}

      <HStack justify="center" align="center" gap={1} width="100%">
        <Text size="sm" color="secondary">
          Didn&apos;t get a code?
        </Text>
        {secondsLeft > 0 ? (
          <Text size="sm" weight="medium">
            Resend in 00:{String(secondsLeft).padStart(2, '0')}
          </Text>
        ) : (
          <Button
            label="Resend code"
            variant="ghost"
            size="sm"
            onClick={handleResend}
          />
        )}
      </HStack>

      <Button
        label="Verify"
        variant="primary"
        size="lg"
        width="100%"
        isDisabled={!isComplete}
        onClick={handleSubmit}
      />
    </VStack>
  );
}
