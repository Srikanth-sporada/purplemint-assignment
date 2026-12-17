import { Avatar } from '@astryxdesign/core/Avatar';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import { Calendar, Clock, CreditCard, Phone, VideoCamera, X } from '@phosphor-icons/react';
import type { BookingCall } from './types';

interface FanRequestPanelProps {
  call: BookingCall;
  onClose: () => void;
  onAccept: (callId: string) => void;
  onRequestDecline: (call: BookingCall) => void;
}

export function FanRequestPanel({
  call,
  onClose,
  onAccept,
  onRequestDecline,
}: FanRequestPanelProps) {
  const FormatIcon = call.format === 'video' ? VideoCamera : Phone;
  const firstName = call.fanName.split(' ')[0];

  return (
    <VStack gap={4} padding={4}>
      <HStack justify="between" align="start">
        <HStack gap={3} align="center">
          <Avatar name={call.fanName} size="md" tooltip={false} />
          <VStack gap={0.5}>
            <Text weight="semibold" size="lg">
              {call.fanName}
            </Text>
            <Text size="sm" color="secondary">
              {call.fanHandle} · Fan since Aug 2026
            </Text>
          </VStack>
        </HStack>
        <Button
          label="Close details"
          variant="ghost"
          size="sm"
          isIconOnly
          icon={<Icon icon={X} size="sm" />}
          onClick={onClose}
        />
      </HStack>

      <HStack gap={2} wrap="wrap">
        <Token label={call.fanBadge} />
        {call.expiresInLabel && (
          <Token
            label={call.expiresInLabel}
            color="orange"
            icon={<Icon icon={Clock} size="xsm" />}
          />
        )}
      </HStack>

      <Divider />

      <VStack gap={3}>
        <HStack gap={3} align="start">
          <Icon icon={FormatIcon} size="sm" color="secondary" />
          <VStack gap={0}>
            <Text size="sm" color="secondary">
              Call
            </Text>
            <Text weight="semibold" size="sm">
              {call.format === 'video' ? 'Video call' : 'Voice call'} ·{' '}
              {call.durationMinutes} min
            </Text>
          </VStack>
        </HStack>

        <HStack gap={3} align="start">
          <Icon icon={Calendar} size="sm" color="secondary" />
          <VStack gap={0.5}>
            <Text size="sm" color="secondary">
              When
            </Text>
            <Text weight="semibold" size="sm">
              {call.scheduledLabel} IST
            </Text>
            {call.slotConflictNote && (
              <Text size="sm" color="secondary">
                {call.slotConflictNote}
              </Text>
            )}
          </VStack>
        </HStack>

        <HStack gap={3} align="start">
          <Icon icon={CreditCard} size="sm" color="secondary" />
          <VStack gap={0.5}>
            <Text size="sm" color="secondary">
              Payment
            </Text>
            <Text weight="semibold" size="sm">
              ₹{call.priceInr.toLocaleString('en-IN')} paid
            </Text>
            <Text size="sm" color="secondary">
              Held safely until you accept. Refunded to {firstName} automatically
              if you decline.
            </Text>
          </VStack>
        </HStack>
      </VStack>

      {call.slotConflictNote && (
        <Banner
          status="warning"
          collapsible={false}
          title={call.slotConflictNote}
        />
      )}

      <Card padding={3}>
        <VStack gap={1}>
          <Text size="sm" color="secondary" weight="semibold">
            Message from {firstName}
          </Text>
          <Text size="sm">&ldquo;{call.topic}&rdquo;</Text>
        </VStack>
      </Card>

      {call.status === 'pending' && (
        <>
          <Divider />
          <HStack gap={2} justify="end" width="100%">
            <Button
              label="Decline"
              variant="destructive"
              onClick={() => onRequestDecline(call)}
            />
            <Button
              label="Accept"
              variant="primary"
              onClick={() => onAccept(call.id)}
            />
          </HStack>
        </>
      )}
    </VStack>
  );
}
