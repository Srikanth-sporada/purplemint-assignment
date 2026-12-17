import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Section } from '@astryxdesign/core/Section';
import { Selector } from '@astryxdesign/core/Selector';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import { Calendar, Globe, Plus, Trash } from '@phosphor-icons/react';
import { CopyHoursPopover } from './CopyHoursPopover';
import { UnavailableDaysModal } from './UnavailableDaysModal';
import type { AvailabilityState, DaySchedule } from './types';

interface AvailabilityViewProps {
  value: AvailabilityState;
  isDirty: boolean;
  isSaving: boolean;
  onChange: (next: AvailabilityState) => void;
  onSave: () => void;
}

const TIMEZONES = [
  'Asia/Kolkata (IST, UTC+05:30)',
  'America/New_York (EST, UTC-05:00)',
  'America/Los_Angeles (PST, UTC-08:00)',
  'Europe/London (GMT, UTC+00:00)',
];

export function AvailabilityView({
  value,
  isDirty,
  isSaving,
  onChange,
  onSave,
}: AvailabilityViewProps) {
  const [addingDay, setAddingDay] = useState<string | null>(null);
  const [newStart, setNewStart] = useState('4:00 PM');
  const [newEnd, setNewEnd] = useState('6:00 PM');
  const [copySourceDay, setCopySourceDay] = useState<DaySchedule | null>(null);
  const [isUnavailableModalOpen, setIsUnavailableModalOpen] = useState(false);
  const [breakMinutes, setBreakMinutes] = useState('15 min');
  const [noticeHours, setNoticeHours] = useState('24 hours');
  const [bookAhead, setBookAhead] = useState('30 days ahead');

  const toggleDayEnabled = (dayName: string, enabled: boolean) => {
    onChange({
      ...value,
      days: value.days.map((d) =>
        d.day === dayName
          ? {
              ...d,
              enabled,
              blocks:
                enabled && d.blocks.length === 0
                  ? [{ id: `${dayName}-1`, start: '10:00 AM', end: '1:00 PM' }]
                  : d.blocks,
            }
          : d
      ),
    });
  };

  const handleConfirmAddBlock = (dayName: string) => {
    if (!newStart.trim() || !newEnd.trim()) return;
    onChange({
      ...value,
      days: value.days.map((d) =>
        d.day === dayName
          ? {
              ...d,
              enabled: true,
              blocks: [
                ...d.blocks,
                {
                  id: `${dayName}-${Date.now()}`,
                  start: newStart.trim(),
                  end: newEnd.trim(),
                },
              ],
            }
          : d
      ),
    });
    setAddingDay(null);
  };

  const handleRemoveBlock = (dayName: string, blockId: string) => {
    onChange({
      ...value,
      days: value.days.map((d) =>
        d.day === dayName
          ? { ...d, blocks: d.blocks.filter((b) => b.id !== blockId) }
          : d
      ),
    });
  };

  const handleApplyCopy = (sourceDay: DaySchedule, targetDays: string[]) => {
    onChange({
      ...value,
      days: value.days.map((d) =>
        targetDays.includes(d.day)
          ? {
              ...d,
              enabled: sourceDay.enabled,
              blocks: sourceDay.blocks.map((b, idx) => ({
                ...b,
                id: `${d.day}-copy-${idx}-${Date.now()}`,
              })),
            }
          : d
      ),
    });
    setCopySourceDay(null);
  };

  const handleAddUnavailable = (dateLabel: string, reason: string) => {
    onChange({
      ...value,
      unavailableDays: [
        ...value.unavailableDays,
        {
          id: `unavail-${Date.now()}`,
          dateLabel,
          reason: reason || undefined,
        },
      ],
    });
  };

  const handleRemoveUnavailable = (id: string) => {
    onChange({
      ...value,
      unavailableDays: value.unavailableDays.filter((u) => u.id !== id),
    });
  };

  return (
    <VStack gap={6} width="100%">
      <HStack justify="between" align="center" wrap="wrap" gap={3}>
        <VStack gap={0.5}>
          <Heading level={3}>Availability &amp; pricing</Heading>
          <Text size="sm" color="secondary">
            Manage your weekly hours, blocked dates, and 1:1 call rates.
          </Text>
        </VStack>
        <Button
          label={isSaving ? 'Saving…' : 'Save changes'}
          variant="primary"
          isLoading={isSaving}
          isDisabled={!isDirty && !isSaving}
          onClick={onSave}
        />
      </HStack>

      <Card padding={5}>
        <VStack gap={4}>
          <HStack gap={2} align="center">
            <Icon icon={Globe} size="sm" color="secondary" />
            <Heading level={4}>Timezone</Heading>
          </HStack>
          <Selector
            label="Your local timezone"
            value={value.timezone}
            options={TIMEZONES}
            width="100%"
            onChange={(timezone) => {
              if (timezone) onChange({ ...value, timezone });
            }}
          />
        </VStack>
      </Card>

      <Card padding={5}>
        <VStack gap={4}>
          <VStack gap={1}>
            <Heading level={4}>Weekly hours</Heading>
            <Text size="sm" color="secondary">
              Set when you&apos;re free. Fans and brands book from these hours
              — you approve every request.
            </Text>
          </VStack>

          <Divider />

          <VStack gap={0}>
            {value.days.map((day, idx) => (
              <VStack key={day.day} gap={0}>
                {idx > 0 && <Divider />}
                <VStack gap={2} padding={3}>
                  <HStack
                    justify="between"
                    align="center"
                    wrap="wrap"
                    gap={3}
                  >
                    <CheckboxInput
                      label={day.day}
                      value={day.enabled}
                      width={130}
                      onChange={(checked) =>
                        toggleDayEnabled(day.day, checked)
                      }
                    />

                    <HStack gap={2} align="center" wrap="wrap">
                      {!day.enabled ? (
                        <Text size="sm" color="secondary">
                          Unavailable
                        </Text>
                      ) : (
                        <>
                          {day.blocks.map((block) => (
                            <Token
                              key={block.id}
                              label={`${block.start} – ${block.end}`}
                              onRemove={() =>
                                handleRemoveBlock(day.day, block.id)
                              }
                            />
                          ))}
                          <Button
                            label="Add hours"
                            variant="secondary"
                            size="sm"
                            isIconOnly
                            icon={<Icon icon={Plus} size="sm" />}
                            onClick={() => setAddingDay(day.day)}
                          />
                        </>
                      )}
                    </HStack>

                    {day.enabled && (
                      <Button
                        label="Copy"
                        variant="ghost"
                        size="sm"
                        onClick={() => setCopySourceDay(day)}
                      />
                    )}
                  </HStack>

                  {addingDay === day.day && (
                    <Card padding={3}>
                      <HStack gap={2} align="end" wrap="wrap">
                        <TextInput
                          label="Start"
                          value={newStart}
                          width={130}
                          onChange={setNewStart}
                        />
                        <TextInput
                          label="End"
                          value={newEnd}
                          width={130}
                          onChange={setNewEnd}
                        />
                        <Button
                          label="Add"
                          variant="primary"
                          size="sm"
                          onClick={() => handleConfirmAddBlock(day.day)}
                        />
                        <Button
                          label="Cancel"
                          variant="ghost"
                          size="sm"
                          onClick={() => setAddingDay(null)}
                        />
                      </HStack>
                    </Card>
                  )}
                </VStack>
              </VStack>
            ))}
          </VStack>

          <Card padding={3}>
            <Text size="sm" color="secondary">
              Changes to your hours only apply to new bookings — calls already
              booked won&apos;t change. Every request needs your approval, and
              unanswered requests expire after 48h or 2h before the call.
            </Text>
          </Card>
        </VStack>
      </Card>

      <Grid columns={{ minWidth: 280 }} gap={4}>
        <Card padding={5}>
          <VStack gap={4}>
            <HStack justify="between" align="center">
              <HStack gap={2} align="center">
                <Icon icon={Calendar} size="sm" color="secondary" />
                <Heading level={4}>Unavailable days</Heading>
              </HStack>
              <Button
                label="Add days"
                variant="secondary"
                size="sm"
                icon={<Icon icon={Plus} size="sm" />}
                onClick={() => setIsUnavailableModalOpen(true)}
              />
            </HStack>

            {value.unavailableDays.length === 0 ? (
              <Text size="sm" color="secondary">
                No blocked dates added.
              </Text>
            ) : (
              <VStack gap={2}>
                {value.unavailableDays.map((item) => (
                  <HStack
                    key={item.id}
                    justify="between"
                    align="center"
                  >
                    <VStack gap={0}>
                      <Text weight="medium" size="sm">
                        {item.dateLabel}
                      </Text>
                      {item.reason && (
                        <Text size="sm" color="secondary">
                          {item.reason}
                        </Text>
                      )}
                    </VStack>
                    <Button
                      label="Remove date"
                      variant="ghost"
                      size="sm"
                      isIconOnly
                      icon={<Icon icon={Trash} size="sm" />}
                      onClick={() => handleRemoveUnavailable(item.id)}
                    />
                  </HStack>
                ))}
              </VStack>
            )}
          </VStack>
        </Card>

        <Card padding={5}>
          <Section>
            <VStack gap={4}>
              <Heading level={4}>Call pricing (INR)</Heading>
              <HStack gap={3} wrap="wrap">
                <TextInput
                  label="30-min Video Call (₹)"
                  type="tel"
                  value={value.videoPriceInr}
                  width={180}
                  onChange={(videoPriceInr) =>
                    onChange({ ...value, videoPriceInr })
                  }
                />
                <TextInput
                  label="15-min Audio Call (₹)"
                  type="tel"
                  value={value.audioPriceInr}
                  width={180}
                  onChange={(audioPriceInr) =>
                    onChange({ ...value, audioPriceInr })
                  }
                />
              </HStack>
            </VStack>
          </Section>
        </Card>
      </Grid>

      <Grid columns={{ minWidth: 280 }} gap={4}>
        <Card padding={5}>
          <VStack gap={3}>
            <HStack justify="between" align="center" wrap="wrap" gap={2}>
              <Heading level={4}>Booking rules</Heading>
              <Button
                label="Reset to recommended"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setBreakMinutes('15 min');
                  setNoticeHours('24 hours');
                  setBookAhead('30 days ahead');
                  onChange({
                    ...value,
                    timezone: 'Asia/Kolkata (IST, UTC+05:30)',
                    videoPriceInr: '1500',
                    audioPriceInr: '750',
                  });
                }}
              />
            </HStack>
            <Text size="sm" color="secondary">
              Recommended settings — most creators keep these.
            </Text>
            <Divider />
            <Selector
              label="Break between calls"
              value={breakMinutes}
              options={['No break', '15 min', '30 min']}
              width="100%"
              onChange={(v) => {
                if (v) setBreakMinutes(v);
              }}
            />
            <Selector
              label="Notice before a booking"
              value={noticeHours}
              options={['12 hours', '24 hours', '48 hours']}
              width="100%"
              onChange={(v) => {
                if (v) setNoticeHours(v);
              }}
            />
            <Selector
              label="Book up to"
              value={bookAhead}
              options={['14 days ahead', '30 days ahead', '60 days ahead']}
              width="100%"
              onChange={(v) => {
                if (v) setBookAhead(v);
              }}
            />
          </VStack>
        </Card>

        <Card padding={5}>
          <VStack gap={3}>
            <Heading level={4}>Barter collaborations</Heading>
            <Text size="sm" color="secondary">
              Whether brands can offer you a product-exchange deal instead of a
              paid one — based on your Instagram follower count.
            </Text>
            <Token label="Available to you — under 10,000 followers" color="green" />
            <Text size="sm" color="secondary">
              AI never takes a barter call, even if your AI agent is on.
              You&apos;ll handle those yourself.
            </Text>
          </VStack>
        </Card>
      </Grid>

      <CopyHoursPopover
        sourceDay={copySourceDay}
        allDays={value.days}
        onClose={() => setCopySourceDay(null)}
        onApplyCopy={handleApplyCopy}
      />

      <UnavailableDaysModal
        isOpen={isUnavailableModalOpen}
        onClose={() => setIsUnavailableModalOpen(false)}
        onAddUnavailableDay={handleAddUnavailable}
      />
    </VStack>
  );
}
