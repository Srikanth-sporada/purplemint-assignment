import { useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { TextArea } from '@astryxdesign/core/TextArea';
import { VStack } from '@astryxdesign/core/VStack';
import type { BookingCall } from './types';

interface DeclineCallModalProps {
  call: BookingCall | null;
  onClose: () => void;
  onConfirmDecline: (call: BookingCall, reason: string) => void;
}

export function DeclineCallModal({
  call,
  onClose,
  onConfirmDecline,
}: DeclineCallModalProps) {
  const [reason, setReason] = useState('');

  if (!call) return null;

  return (
    <Dialog
      isOpen={true}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      purpose="form"
      width={440}
    >
      <VStack gap={4}>
        <DialogHeader
          title={`Decline ${call.fanName}'s request?`}
          onOpenChange={(open) => {
            if (!open) onClose();
          }}
        />

        <Banner
          status="info"
          collapsible={false}
          title={`${call.fanName} will be automatically refunded ₹${call.priceInr.toLocaleString('en-IN')}.`}
        />

        <Text color="secondary" size="sm">
          Scheduled for {call.scheduledLabel}. You can optionally add a short
          note explaining why this time doesn&apos;t work.
        </Text>

        <TextArea
          label="Note to fan"
          isOptional
          placeholder="e.g., I'm unavailable at this time — please pick another slot next week."
          value={reason}
          width="100%"
          rows={3}
          onChange={setReason}
        />

        <HStack justify="end" gap={2}>
          <Button label="Keep Request" variant="secondary" onClick={onClose} />
          <Button
            label="Decline & Refund"
            variant="destructive"
            onClick={() => {
              onConfirmDecline(call, reason);
              setReason('');
            }}
          />
        </HStack>
      </VStack>
    </Dialog>
  );
}
