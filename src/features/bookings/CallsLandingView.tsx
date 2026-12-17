import { useState } from 'react';
import { Avatar } from '@astryxdesign/core/Avatar';
import { Badge } from '@astryxdesign/core/Badge';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { DropdownMenu, DropdownMenuItem } from '@astryxdesign/core/DropdownMenu';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Section } from '@astryxdesign/core/Section';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import {
  Broadcast,
  Calendar,
  CaretRight,
  Clock,
  DotsThree,
  Phone,
  Sparkle,
  TrendUp,
  VideoCamera,
} from '@phosphor-icons/react';
import type { CallNotificationPhase } from '../../shared/types';
import type { BookingCall, CallAudience } from './types';

interface CallsLandingViewProps {
  calls: BookingCall[];
  audience: CallAudience;
  selectedCallId: string | null;
  refundBannerMessage: string | null;
  notificationPhase: CallNotificationPhase;
  onAudienceChange: (audience: CallAudience) => void;
  onDismissRefundBanner: () => void;
  onSelectCall: (call: BookingCall) => void;
  onAcceptCall: (callId: string) => void;
  onRequestDecline: (call: BookingCall) => void;
  onTriggerNotificationPhase: (phase: CallNotificationPhase) => void;
  onJoinCall: (call: BookingCall) => void;
}

const STATS = [
  { label: 'Total live streams', value: '1,000', delta: '+12 from last week' },
  { label: 'Total video calls', value: '1,000', delta: '+12 from last week' },
  { label: 'Total audio calls', value: '1,000', delta: '+12 from last week' },
  { label: 'Total bookings', value: '1,000', delta: '+12 from last week' },
];

export function CallsLandingView({
  calls,
  audience,
  selectedCallId,
  refundBannerMessage,
  notificationPhase,
  onAudienceChange,
  onDismissRefundBanner,
  onSelectCall,
  onAcceptCall,
  onRequestDecline,
  onTriggerNotificationPhase,
  onJoinCall,
}: CallsLandingViewProps) {
  const [showPastCalls, setShowPastCalls] = useState(false);

  const audienceCalls = calls.filter((c) => c.audience === audience);
  const pendingCalls = audienceCalls.filter((c) => c.status === 'pending');
  const upcomingCalls = audienceCalls.filter(
    (c) =>
      c.status === 'upcoming' ||
      c.status === 'join-window' ||
      c.status === 'started'
  );
  const pastCalls = audienceCalls.filter(
    (c) => c.status === 'completed' || c.status === 'declined'
  );

  return (
    <VStack gap={6} width="100%">
      {refundBannerMessage && (
        <Banner
          status="info"
          collapsible={false}
          isDismissable
          title={refundBannerMessage}
          onDismiss={onDismissRefundBanner}
        />
      )}

      <Grid columns={{ minWidth: 200 }} gap={3}>
        {STATS.map((stat) => (
          <Card key={stat.label} padding={3}>
            <VStack gap={3}>
              <HStack gap={2} align="start">
                <Icon icon={Broadcast} size="sm" color="secondary" />
                <VStack gap={0.5}>
                  <Text size="sm" color="secondary">
                    {stat.label}
                  </Text>
                  <Heading level={4}>{stat.value}</Heading>
                </VStack>
              </HStack>
              <HStack gap={1} align="center">
                <Icon icon={TrendUp} size="sm" color="success" />
                <Text size="sm" color="secondary">
                  {stat.delta}
                </Text>
              </HStack>
            </VStack>
          </Card>
        ))}
      </Grid>

      <Grid columns={{ minWidth: 280 }} gap={4}>
        <Card padding={4}>
          <VStack gap={3}>
            <HStack justify="between" align="center">
              <Token label="Next call" color="blue" />
              <Text size="sm" color="secondary">
                {notificationPhase === 'started'
                  ? 'In progress'
                  : notificationPhase === 'join-window'
                    ? 'Starts in 10m'
                    : 'Today · 5:00 PM'}
              </Text>
            </HStack>
            <HStack gap={3} align="center">
              <Avatar name="Ananya Verma" size="md" tooltip={false} />
              <VStack gap={0.5}>
                <Text weight="semibold">Ananya Verma</Text>
                <Text size="sm" color="secondary">
                  Today · 5:00 PM · Video · 30 min
                </Text>
              </VStack>
            </HStack>
            <Button
              label={
                notificationPhase === 'started'
                  ? 'Join now'
                  : notificationPhase === 'join-window'
                    ? 'Join call'
                    : 'Opens at 4:50 PM'
              }
              variant={notificationPhase === 'none' ? 'secondary' : 'primary'}
              width="100%"
              isDisabled={notificationPhase === 'none'}
              onClick={() => {
                const nextCall = calls.find((c) => c.id === 'call-ananya');
                if (nextCall) onJoinCall(nextCall);
              }}
            />
            <Text size="sm" color="secondary">
              You can join 10 minutes before the call.
            </Text>
          </VStack>
        </Card>

        <Card padding={4}>
          <VStack gap={3} justify="between" height="100%">
            <HStack gap={2} align="start">
              <Icon icon={Sparkle} size="md" color="secondary" />
              <VStack gap={1}>
                <Text weight="semibold">AI Brand Call Agent</Text>
                <Text size="sm" color="secondary">
                  Your AI agent spoke with 2 brands — Nike India and Minimalist.
                </Text>
              </VStack>
            </HStack>
            <HStack justify="end">
              <Button
                label="View brand calls"
                variant="secondary"
                size="sm"
                endContent={<Icon icon={CaretRight} size="xsm" />}
                onClick={() => onAudienceChange('brand')}
              />
            </HStack>
          </VStack>
        </Card>
      </Grid>

      <Divider />

      <HStack justify="between" align="center" wrap="wrap" gap={3}>
        <SegmentedControl
          label="Call audience"
          value={audience}
          onChange={(val) => onAudienceChange(val as CallAudience)}
        >
          <SegmentedControlItem value="brand" label="Brands" />
          <SegmentedControlItem value="fan" label="Fans" />
        </SegmentedControl>

        <HStack gap={2} align="center" wrap="wrap">
          <Button
            label="Default"
            size="sm"
            variant={notificationPhase === 'none' ? 'primary' : 'secondary'}
            onClick={() => onTriggerNotificationPhase('none')}
          />
          <Button
            label="10 min before"
            size="sm"
            variant={
              notificationPhase === 'join-window' ? 'primary' : 'secondary'
            }
            onClick={() => onTriggerNotificationPhase('join-window')}
          />
          <Button
            label="Call started"
            size="sm"
            variant={notificationPhase === 'started' ? 'primary' : 'secondary'}
            onClick={() => onTriggerNotificationPhase('started')}
          />
          <Button
            label={showPastCalls ? 'Back to active calls' : 'Past calls'}
            variant="ghost"
            size="sm"
            endContent={<Icon icon={CaretRight} size="xsm" />}
            onClick={() => setShowPastCalls((prev) => !prev)}
          />
        </HStack>
      </HStack>

      {showPastCalls ? (
        <Section>
          <VStack gap={3}>
            <HStack gap={2} align="center">
              <Text size="sm" weight="semibold" color="secondary">
                PAST &amp; DECLINED CALLS
              </Text>
              <Badge label={String(pastCalls.length)} />
            </HStack>
            {pastCalls.length === 0 ? (
              <Card padding={5}>
                <Text color="secondary" justify="center">
                  No past or declined {audience} calls yet.
                </Text>
              </Card>
            ) : (
              pastCalls.map((call) => (
                <Card key={call.id} padding={4}>
                  <HStack justify="between" align="center" wrap="wrap" gap={3}>
                    <HStack gap={3} align="center">
                      <Avatar name={call.fanName} size="sm" tooltip={false} />
                      <VStack gap={0.5}>
                        <HStack gap={2} align="center">
                          <Text weight="semibold">{call.fanName}</Text>
                          <Token
                            label={
                              call.status === 'declined'
                                ? 'Declined · Refunded'
                                : 'Completed'
                            }
                            color={
                              call.status === 'declined' ? 'orange' : 'green'
                            }
                          />
                        </HStack>
                        <Text size="sm" color="secondary">
                          {call.scheduledLabel} · ₹
                          {call.priceInr.toLocaleString('en-IN')}
                        </Text>
                      </VStack>
                    </HStack>
                    <Button
                      label="View details"
                      variant="ghost"
                      size="sm"
                      onClick={() => onSelectCall(call)}
                    />
                  </HStack>
                </Card>
              ))
            )}
          </VStack>
        </Section>
      ) : (
        <VStack gap={6}>
          <Section>
            <VStack gap={3}>
              <HStack justify="between" align="center" wrap="wrap" gap={2}>
                <HStack gap={2} align="center">
                  <Text size="sm" weight="semibold" color="secondary">
                    NEEDS YOUR RESPONSE
                  </Text>
                  <Badge label={String(pendingCalls.length)} />
                </HStack>
                <Text size="sm" color="secondary">
                  Unanswered requests expire after 48h, or 2h before the call
                </Text>
              </HStack>

              {pendingCalls.length === 0 ? (
                <Card padding={5}>
                  <Text color="secondary" justify="center">
                    All caught up — no pending {audience} requests right now.
                  </Text>
                </Card>
              ) : (
                pendingCalls.map((call) => {
                  const FormatIcon =
                    call.format === 'video' ? VideoCamera : Phone;
                  const isSelected = selectedCallId === call.id;

                  return (
                    <Card key={call.id} padding={4}>
                      <VStack gap={3}>
                        <HStack
                          justify="between"
                          align="start"
                          wrap="wrap"
                          gap={3}
                        >
                          <HStack gap={2} align="start">
                            <Avatar
                              name={call.fanName}
                              size="sm"
                              tooltip={false}
                            />
                            <VStack gap={1}>
                              <HStack gap={2} align="center" wrap="wrap">
                                <Text weight="semibold">{call.fanName}</Text>
                                <Token
                                  label={`${call.format === 'video' ? 'Video' : 'Audio'} · ${call.durationMinutes} min`}
                                  icon={<Icon icon={FormatIcon} size="xsm" />}
                                />
                              </HStack>
                              <Text size="sm" color="secondary">
                                {call.fanHandle} · {call.fanBadge}
                              </Text>
                            </VStack>
                          </HStack>

                          <VStack gap={1} align="end">
                            <Text weight="semibold">
                              ₹{call.priceInr.toLocaleString('en-IN')}
                            </Text>
                            {call.expiresInLabel && (
                              <Token
                                label={call.expiresInLabel}
                                color="orange"
                                icon={<Icon icon={Clock} size="xsm" />}
                              />
                            )}
                          </VStack>
                        </HStack>

                        <HStack gap={2} align="center">
                          <Icon icon={Calendar} size="sm" color="secondary" />
                          <Text size="sm" weight="medium">
                            {call.scheduledLabel}
                          </Text>
                        </HStack>

                        {call.slotConflictNote && (
                          <Token label={call.slotConflictNote} color="orange" />
                        )}

                        <HStack
                          justify="between"
                          align="center"
                          wrap="wrap"
                          gap={2}
                        >
                          <Button
                            label={
                              isSelected ? 'Viewing details' : 'View details'
                            }
                            variant="ghost"
                            size="sm"
                            onClick={() => onSelectCall(call)}
                          />
                          <HStack gap={2}>
                            <Button
                              label="Decline"
                              variant="secondary"
                              size="sm"
                              onClick={() => onRequestDecline(call)}
                            />
                            <Button
                              label="Accept"
                              variant="primary"
                              size="sm"
                              onClick={() => onAcceptCall(call.id)}
                            />
                          </HStack>
                        </HStack>
                      </VStack>
                    </Card>
                  );
                })
              )}
            </VStack>
          </Section>

          <Section>
            <VStack gap={3}>
              <HStack gap={2} align="center">
                <Text size="sm" weight="semibold" color="secondary">
                  UPCOMING CALLS
                </Text>
                <Badge label={String(upcomingCalls.length)} />
              </HStack>

              {upcomingCalls.map((call) => {
                const FormatIcon =
                  call.format === 'video' ? VideoCamera : Phone;
                const isJoinWindow =
                  call.status === 'join-window' ||
                  (call.id === 'call-ananya' &&
                    notificationPhase === 'join-window');
                const isStarted =
                  call.status === 'started' ||
                  (call.id === 'call-ananya' &&
                    notificationPhase === 'started');

                return (
                  <Card key={call.id} padding={4}>
                    <HStack
                      justify="between"
                      align="center"
                      wrap="wrap"
                      gap={3}
                    >
                      <HStack gap={3} align="center">
                        <Avatar
                          name={call.fanName}
                          size="sm"
                          tooltip={false}
                        />
                        <VStack gap={1}>
                          <HStack gap={2} align="center" wrap="wrap">
                            <Text weight="semibold">{call.fanName}</Text>
                            <Token
                              label={`${call.format === 'video' ? 'Video' : 'Audio'} · ${call.durationMinutes} min`}
                              icon={<Icon icon={FormatIcon} size="xsm" />}
                            />
                            {isStarted && (
                              <Token label="Call started" color="green" />
                            )}
                            {!isStarted && isJoinWindow && (
                              <Token label="Starts in 10 min" color="blue" />
                            )}
                          </HStack>
                          <Text size="sm" color="secondary">
                            {call.scheduledLabel} · ₹
                            {call.priceInr.toLocaleString('en-IN')}
                          </Text>
                        </VStack>
                      </HStack>

                      <HStack gap={2} align="center">
                        {(isStarted || isJoinWindow) && (
                          <Button
                            label={isStarted ? 'Join now' : 'Join call'}
                            variant="primary"
                            size="sm"
                            icon={<Icon icon={VideoCamera} size="sm" />}
                            onClick={() => onJoinCall(call)}
                          />
                        )}
                        <DropdownMenu
                          button={{
                            label: 'More options',
                            variant: 'ghost',
                            size: 'sm',
                            isIconOnly: true,
                            icon: <Icon icon={DotsThree} size="md" />,
                          }}
                        >
                          <DropdownMenuItem
                            label="View details"
                            onClick={() => onSelectCall(call)}
                          />
                          <DropdownMenuItem
                            label="Cancel & refund"
                            onClick={() => onRequestDecline(call)}
                          />
                        </DropdownMenu>
                      </HStack>
                    </HStack>
                  </Card>
                );
              })}
            </VStack>
          </Section>
        </VStack>
      )}
    </VStack>
  );
}
