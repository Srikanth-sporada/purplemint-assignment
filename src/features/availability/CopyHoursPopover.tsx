import { useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import type { DaySchedule } from './types';

interface CopyHoursPopoverProps {
  sourceDay: DaySchedule | null;
  allDays: DaySchedule[];
  onClose: () => void;
  onApplyCopy: (sourceDay: DaySchedule, targetDayNames: string[]) => void;
}

function blocksMatch(a: DaySchedule, b: DaySchedule): boolean {
  if (a.enabled !== b.enabled || a.blocks.length !== b.blocks.length) {
    return false;
  }
  return a.blocks.every(
    (blk, idx) =>
      blk.start === b.blocks[idx]?.start && blk.end === b.blocks[idx]?.end
  );
}

export function CopyHoursPopover({
  sourceDay,
  allDays,
  onClose,
  onApplyCopy,
}: CopyHoursPopoverProps) {
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  if (!sourceDay) return null;

  const otherDays = allDays.filter((d) => d.day !== sourceDay.day);
  const allAlreadyMatch =
    selectedDays.length > 0 &&
    selectedDays.every((name) => {
      const target = allDays.find((d) => d.day === name);
      return target ? blocksMatch(sourceDay, target) : false;
    });

  const toggleDay = (dayName: string, checked: boolean) => {
    setSelectedDays((prev) =>
      checked ? [...prev, dayName] : prev.filter((d) => d !== dayName)
    );
  };

  return (
    <Dialog
      isOpen={true}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      purpose="form"
      width={380}
    >
      <VStack gap={4}>
        <DialogHeader
          title={`Copy ${sourceDay.day}'s hours`}
          onOpenChange={(open) => {
            if (!open) onClose();
          }}
        />

        <Text size="sm" color="secondary">
          Select the days you want to apply {sourceDay.day}&apos;s time blocks
          to:
        </Text>

        {allAlreadyMatch && (
          <Banner
            status="info"
            collapsible={false}
            title="The selected days already match these hours."
          />
        )}

        <VStack gap={2}>
          {otherDays.map((day) => (
            <CheckboxInput
              key={day.day}
              label={day.day}
              value={selectedDays.includes(day.day)}
              onChange={(checked) => toggleDay(day.day, checked)}
            />
          ))}
        </VStack>

        <HStack justify="end" gap={2}>
          <Button label="Cancel" variant="secondary" onClick={onClose} />
          <Button
            label="Apply"
            variant="primary"
            isDisabled={selectedDays.length === 0 || allAlreadyMatch}
            onClick={() => {
              onApplyCopy(sourceDay, selectedDays);
              setSelectedDays([]);
            }}
          />
        </HStack>
      </VStack>
    </Dialog>
  );
}
