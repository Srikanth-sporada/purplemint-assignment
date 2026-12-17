import { Avatar } from '@astryxdesign/core/Avatar';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { Theme } from '@astryxdesign/core/theme';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import { ArrowUpRight, Calendar, Check, Handshake } from '@phosphor-icons/react';
import { themes, defaultThemeSlug } from '../../../astryx-themes';

interface BookingsIntroViewProps {
  hasSavedAvailability: boolean;
  onSetUpAvailability: () => void;
  onViewCalls: () => void;
}

export function BookingsIntroView({
  hasSavedAvailability,
  onSetUpAvailability,
  onViewCalls,
}: BookingsIntroViewProps) {
  const completedSteps = hasSavedAvailability ? 1 : 0;

  return (
    <VStack gap={6} width="100%">
      <Theme theme={themes[defaultThemeSlug]} mode="dark">
        <Card padding={6}>
          <Grid columns={{ minWidth: 280 }} gap={6} align="center">
            <VStack gap={3}>
              <Text size="sm" color="secondary" weight="semibold">
                BOOKINGS · 1:1 CALLS
              </Text>
              <Heading level={2}>
                Get paid for your time, and let brands come to you
              </Heading>
              <Text color="secondary">
                Fans book paid video or voice calls with you. Brands book calls
                to talk collabs. You set the hours and prices — and approve
                every request.
              </Text>
              <HStack gap={3} wrap="wrap">
                <Button
                  label="Set up bookings"
                  variant="primary"
                  size="lg"
                  endContent={<Icon icon={ArrowUpRight} size="sm" />}
                  onClick={onSetUpAvailability}
                />
                <Button
                  label="Open Calls"
                  variant="secondary"
                  size="lg"
                  onClick={onViewCalls}
                />
              </HStack>
              <Text size="sm" color="secondary">
                Takes about 3 minutes. Nothing goes live until you share your
                link.
              </Text>
            </VStack>

            <Theme theme={themes[defaultThemeSlug]} mode="light">
              <VStack gap={3} align="center">
                <Card padding={4} width="100%">
                  <VStack gap={3}>
                    <HStack justify="between" align="center">
                      <HStack gap={2} align="center">
                        <Avatar name="Priya Sharma" size="sm" tooltip={false} />
                        <VStack gap={0}>
                          <Text weight="semibold" size="sm">
                            Priya Sharma
                          </Text>
                          <Text size="sm" color="secondary">
                            Video · 30 min · Thu 4:00 PM
                          </Text>
                        </VStack>
                      </HStack>
                      <Text weight="semibold" size="sm">
                        ₹1,500
                      </Text>
                    </HStack>
                    <HStack gap={2}>
                      <Button
                        label="Decline"
                        variant="secondary"
                        size="sm"
                        width="100%"
                        onClick={onViewCalls}
                      />
                      <Button
                        label="Accept"
                        variant="primary"
                        size="sm"
                        width="100%"
                        onClick={onViewCalls}
                      />
                    </HStack>
                  </VStack>
                </Card>
                <Token
                  label="Nike wants a collab call"
                  icon={<Icon icon={Handshake} size="xsm" />}
                />
              </VStack>
            </Theme>
          </Grid>
        </Card>
      </Theme>

      <Card padding={0}>
        <VStack gap={0}>
          <HStack justify="between" align="center" padding={4}>
            <Text size="sm" weight="semibold" color="secondary">
              GET STARTED · 2 STEPS + 1 OPTIONAL
            </Text>
            <Text size="sm" color="secondary">
              {completedSteps} of 2 done
            </Text>
          </HStack>
          <Divider />
          <VStack padding={5}>
            <Grid columns={{ minWidth: 260 }} gap={4}>
              <Section>
                <VStack gap={3}>
                  <HStack gap={2} align="center">
                    <Token
                      label={hasSavedAvailability ? 'Done' : '1'}
                      color={hasSavedAvailability ? 'green' : 'default'}
                      icon={
                        hasSavedAvailability ? (
                          <Icon icon={Check} size="xsm" />
                        ) : undefined
                      }
                    />
                  </HStack>
                  <Heading level={4}>Set your hours &amp; prices</Heading>
                  <Text color="secondary">
                    Pick when people can book you and what each call costs — all
                    on one page.
                  </Text>
                  <HStack>
                    <Button
                      label={
                        hasSavedAvailability
                          ? 'Edit hours & prices'
                          : 'Set hours & prices'
                      }
                      variant="primary"
                      size="sm"
                      icon={<Icon icon={Calendar} size="sm" />}
                      onClick={onSetUpAvailability}
                    />
                  </HStack>
                </VStack>
              </Section>
              <Section>
                <VStack gap={3}>
                  <HStack gap={2} align="center">
                    <Token label="2" />
                    <Token label="Optional" color="blue" />
                  </HStack>
                  <Heading level={4}>Let AI take brand calls</Heading>
                  <Text color="secondary">
                    Your AI agent talks in your voice, finds out budget and
                    timeline, and sends you a summary.
                  </Text>
                  <HStack>
                    <Button
                      label="View brand calls"
                      variant="secondary"
                      size="sm"
                      onClick={onViewCalls}
                    />
                  </HStack>
                </VStack>
              </Section>
            </Grid>
          </VStack>
        </VStack>
      </Card>
    </VStack>
  );
}
