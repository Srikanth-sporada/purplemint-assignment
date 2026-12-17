import type { ReactNode } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowLeft, Sparkle } from '@phosphor-icons/react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  onBack?: () => void;
  showBrandMark?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  onBack,
  showBrandMark = true,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <VStack gap={5} padding={6} width="100%">
      {onBack && (
        <HStack width="100%" justify="start">
          <Button
            label="Back"
            variant="ghost"
            size="sm"
            isIconOnly
            icon={<Icon icon={ArrowLeft} size="sm" />}
            onClick={onBack}
          />
        </HStack>
      )}

      <VStack gap={3} align="center" width="100%">
        {showBrandMark && (
          <VStack
            align="center"
            justify="center"
            style={{
              width: 72,
              height: 72,
              borderRadius: '9999px',
              backgroundColor: 'var(--color-background-subtle)',
              border: '1px solid var(--color-border-subtle)',
            }}
          >
            <Icon icon={Sparkle} size="lg" color="secondary" />
          </VStack>
        )}
        <VStack gap={1} align="center" width="100%">
          <Heading level={2} justify="center">
            {title}
          </Heading>
          <Text color="secondary" justify="center">
            {subtitle}
          </Text>
        </VStack>
      </VStack>

      {children}
      {footer}
    </VStack>
  );
}
