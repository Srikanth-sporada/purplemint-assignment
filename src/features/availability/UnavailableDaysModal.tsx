import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { HStack } from '@astryxdesign/core/HStack';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';

interface UnavailableDaysModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddUnavailableDay: (dateLabel: string, reason: string) => void;
}

export function UnavailableDaysModal({
  isOpen,
  onClose,
  onAddUnavailableDay,
}: UnavailableDaysModalProps) {
  const [dateLabel, setDateLabel] = useState('');
  const [reason, setReason] = useState('');

  const handleSave = () => {
    if (!dateLabel.trim()) return;
    onAddUnavailableDay(dateLabel.trim(), reason.trim());
    setDateLabel('');
    setReason('');
    onClose();
  };

  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      purpose="form"
      width={420}
    >
      <VStack gap={4}>
        <DialogHeader
          title="Add unavailable days"
          onOpenChange={(open) => {
            if (!open) onClose();
          }}
        />

        <TextInput
          label="Date or range"
          placeholder="e.g., Oct 20, 2026 or Oct 20 – Oct 22"
          value={dateLabel}
          width="100%"
          isRequired
          onChange={setDateLabel}
          onEnter={handleSave}
        />

        <TextInput
          label="Note"
          isOptional
          placeholder="e.g., Travelling or studio break"
          value={reason}
          width="100%"
          onChange={setReason}
          onEnter={handleSave}
        />

        <HStack justify="end" gap={2}>
          <Button label="Cancel" variant="secondary" onClick={onClose} />
          <Button
            label="Add dates"
            variant="primary"
            isDisabled={dateLabel.trim().length === 0}
            onClick={handleSave}
          />
        </HStack>
      </VStack>
    </Dialog>
  );
}
