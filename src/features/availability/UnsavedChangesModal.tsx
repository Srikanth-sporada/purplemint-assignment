import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

interface UnsavedChangesModalProps {
  isOpen: boolean;
  onKeepEditing: () => void;
  onDiscard: () => void;
  onSaveAndContinue: () => void;
}

export function UnsavedChangesModal({
  isOpen,
  onKeepEditing,
  onDiscard,
  onSaveAndContinue,
}: UnsavedChangesModalProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) onKeepEditing();
      }}
      purpose="required"
      width={440}
    >
      <VStack gap={4}>
        <DialogHeader
          title="Unsaved changes"
          onOpenChange={(open) => {
            if (!open) onKeepEditing();
          }}
        />
        <Text color="secondary">
          You have unsaved changes to your availability or pricing. Save them
          before leaving this tab, or discard them.
        </Text>
        <HStack justify="end" gap={2}>
          <Button
            label="Discard"
            variant="destructive"
            onClick={onDiscard}
          />
          <Button
            label="Keep editing"
            variant="secondary"
            onClick={onKeepEditing}
          />
          <Button
            label="Save & continue"
            variant="primary"
            onClick={onSaveAndContinue}
          />
        </HStack>
      </VStack>
    </Dialog>
  );
}
