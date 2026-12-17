import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Layout, LayoutContent, LayoutHeader } from '@astryxdesign/core/Layout';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import { Calendar, Sparkle, VideoCamera } from '@phosphor-icons/react';

interface LandingPageProps {
  onStartAuth: (mode: 'signin' | 'signup') => void;
}

export function LandingPage({ onStartAuth }: LandingPageProps) {
  return (
    <Layout
      height="auto"
      contentWidth={1280}
      header={
        <LayoutHeader hasDivider>
          <HStack justify="between" align="center" width="100%" wrap="wrap" gap={3}>
            <HStack gap={2} align="center">
              <Icon icon={Sparkle} size="md" color="primary" />
              <Text weight="semibold" size="lg">
                Creators.app
              </Text>
            </HStack>

            <HStack gap={4} align="center" wrap="wrap">
              <Link href="#features">Features</Link>
              <Link href="#bookings">1:1 Calls</Link>
              <Link href="#website">Creator Sites</Link>
              <Link href="#pricing">Pricing</Link>
            </HStack>

            <HStack gap={2} align="center">
              <Button
                label="Sign In"
                variant="ghost"
                onClick={() => onStartAuth('signin')}
              />
              <Button
                label="Join as a Creator"
                variant="primary"
                onClick={() => onStartAuth('signup')}
              />
            </HStack>
          </HStack>
        </LayoutHeader>
      }
    >
      <LayoutContent>
        <VStack gap={8} align="center" padding={6}>
          <VStack gap={4} align="center">
            <Text size="sm" color="secondary" weight="semibold" justify="center">
              FOR CREATORS, COACHES &amp; EXPERTS
            </Text>
            <Text type="display-2" as="h1" weight="bold" justify="center">
              Your creator home, bookings, and paid 1:1 calls in one place.
            </Text>
            <Text color="secondary" justify="center" size="lg">
              Launch your personal site in minutes, set your weekly availability,
              and accept paid fan and brand calls without juggling five tools.
            </Text>
            <HStack gap={3} align="center">
              <Button
                label="Get Started"
                variant="primary"
                size="lg"
                onClick={() => onStartAuth('signup')}
              />
              <Button
                label="Learn More"
                variant="secondary"
                size="lg"
                href="#features"
              />
            </HStack>
          </VStack>

          <Card id="features" width="100%" padding={6}>
            <VStack gap={5}>
              <HStack justify="between" align="center" wrap="wrap" gap={2}>
                <VStack gap={1}>
                  <Text size="sm" color="secondary" weight="semibold">
                    LIVE CREATOR WORKSPACE PREVIEW
                  </Text>
                  <Heading level={3}>creators.app/aanya</Heading>
                </VStack>
                <Token label="1:1 Calls & Availability Ready" color="green" />
              </HStack>
              <Divider />
              <Grid columns={{ minWidth: 240 }} gap={4}>
                <Card id="website" padding={4}>
                  <VStack gap={2}>
                    <Icon icon={Sparkle} size="md" color="secondary" />
                    <Heading level={4}>Instant Creator Site</Heading>
                    <Text color="secondary">
                      Complete your profile once and preview your customizable
                      website with highlights, posts, and booking links.
                    </Text>
                  </VStack>
                </Card>
                <Card id="bookings" padding={4}>
                  <VStack gap={2}>
                    <Icon icon={VideoCamera} size="md" color="secondary" />
                    <Heading level={4}>Paid Fan &amp; Brand Calls</Heading>
                    <Text color="secondary">
                      Review incoming requests, accept or decline with automatic
                      refunds, and join calls right from your dashboard.
                    </Text>
                  </VStack>
                </Card>
                <Card id="pricing" padding={4}>
                  <VStack gap={2}>
                    <Icon icon={Calendar} size="md" color="secondary" />
                    <Heading level={4}>Smart Weekly Hours</Heading>
                    <Text color="secondary">
                      Add multiple time blocks per day, copy hours across days,
                      and set your own call pricing effortlessly.
                    </Text>
                  </VStack>
                </Card>
              </Grid>
            </VStack>
          </Card>
        </VStack>
      </LayoutContent>
    </Layout>
  );
}
