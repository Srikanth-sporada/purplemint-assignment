import { Avatar } from '@astryxdesign/core/Avatar';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Divider } from '@astryxdesign/core/Divider';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Layout, LayoutContent, LayoutPanel } from '@astryxdesign/core/Layout';
import { Section } from '@astryxdesign/core/Section';
import { Text } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { useMediaQuery } from '../../shared/hooks/useMediaQuery';
import { VStack } from '@astryxdesign/core/VStack';
import {
  ArrowLeft,
  Calendar,
  CaretDown,
  Globe,
  PaperPlaneTilt,
  PushPin,
  SealCheck,
} from '@phosphor-icons/react';
import type { CreatorProfile, WebsiteAccent } from '../../shared/types';

interface WebsitePreviewStepProps {
  profile: CreatorProfile;
  onUpdateAccent: (accent: WebsiteAccent) => void;
  onPublish: () => void;
  onBack: () => void;
}

const ACCENT_OPTIONS: { id: WebsiteAccent; label: string; description: string }[] = [
  { id: 'neutral', label: 'Neutral', description: 'Clean monochrome & quiet contrast' },
  { id: 'purple', label: 'PurpleMint', description: 'Signature violet-tinted editorial' },
  { id: 'emerald', label: 'Matcha', description: 'Calm, organic wellness palette' },
  { id: 'amber', label: 'Butter', description: 'Warm, approachable creator tone' },
];

const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'];

export function WebsitePreviewStep({
  profile,
  onUpdateAccent,
  onPublish,
  onBack,
}: WebsitePreviewStepProps) {
  const isCompact = useMediaQuery('(max-width: 900px)');
  const fullName = `${profile.firstName} ${profile.lastName}`.trim() || 'Aanya Kapoor';
  const siteUrl = `creators.app/${profile.username || 'aanya'}`;

  const customizerContent = (
    <VStack gap={5}>
      <VStack gap={1}>
        <Heading level={3}>Customize look</Heading>
        <Text color="secondary" size="sm">
          Pick a palette for your public creator website.
        </Text>
      </VStack>

      <VStack gap={2}>
        {ACCENT_OPTIONS.map((opt) => {
          const isSelected = profile.accent === opt.id;
          return (
            <Card
              key={opt.id}
              padding={3}
              onClick={() => onUpdateAccent(opt.id)}
            >
              <HStack justify="between" align="center">
                <VStack gap={0.5}>
                  <Text weight="semibold">{opt.label}</Text>
                  <Text size="sm" color="secondary">
                    {opt.description}
                  </Text>
                </VStack>
                {isSelected && <Token label="Active" color="blue" />}
              </HStack>
            </Card>
          );
        })}
      </VStack>

      <Divider />

      <VStack gap={2}>
        <Button
          label="Launch Website & Open Dashboard"
          variant="primary"
          size="lg"
          width="100%"
          onClick={onPublish}
        />
        <Button
          label="Edit profile details"
          variant="ghost"
          width="100%"
          icon={<Icon icon={ArrowLeft} size="sm" />}
          onClick={onBack}
        />
      </VStack>
    </VStack>
  );

  return (
    <Layout
      contentWidth={1160}
      padding={4}
      end={
        isCompact ? undefined : (
          <LayoutPanel width={340} hasDivider isScrollable>
            {customizerContent}
          </LayoutPanel>
        )
      }
    >
      <LayoutContent>
        <VStack gap={5}>
          <VStack gap={1}>
            <Heading level={2}>Here&apos;s your website</Heading>
            <Text color="secondary">
              Preview and customize the look — you can always change this later.
            </Text>
          </VStack>

          <Card padding={0} width="100%">
            <VStack gap={0}>
              <HStack justify="between" align="center" padding={3} wrap="wrap" gap={2}>
                <HStack gap={2} align="center">
                  <Icon icon={Globe} size="sm" color="secondary" />
                  <Token label={siteUrl} />
                </HStack>
                <Token label={`Theme: ${profile.accent}`} />
              </HStack>
              <Divider />

              <HStack justify="between" align="center" padding={4} wrap="wrap" gap={2}>
                <HStack gap={4} align="center">
                  <Text weight="semibold">Home</Text>
                  <Text color="secondary">Exclusive</Text>
                </HStack>
                <HStack gap={2} align="center">
                  <Button label="Log In" variant="ghost" size="sm" />
                  <Button label="Subscribe" variant="primary" size="sm" />
                  <Button
                    label="Share"
                    variant="secondary"
                    size="sm"
                    isIconOnly
                    icon={<Icon icon={PaperPlaneTilt} size="sm" />}
                  />
                </HStack>
              </HStack>
              <Divider />

              <VStack padding={5}>
                <Grid columns={{ minWidth: 240 }} gap={6}>
                  <Section>
                    <VStack gap={4} align="center">
                      <Avatar
                        name={fullName}
                        src={profile.avatarUrl ?? undefined}
                        size={64}
                        tooltip={false}
                      />
                      <HStack gap={1.5} align="center">
                        <Heading level={4}>{fullName}</Heading>
                        <Icon icon={SealCheck} size="sm" color="info" />
                      </HStack>
                      <Text size="sm" color="secondary" justify="center">
                        {profile.bio ||
                          'Yoga teacher & wellness coach · slow living advocate. Sharing mindful habits and 1:1 sessions.'}
                      </Text>
                      <HStack gap={2} width="100%">
                        <Button
                          label="Book a Call"
                          variant="primary"
                          size="sm"
                          width="100%"
                          icon={<Icon icon={Calendar} size="sm" />}
                        />
                        <Button
                          label="Connect"
                          variant="secondary"
                          size="sm"
                          width="100%"
                          endContent={<Icon icon={CaretDown} size="xsm" />}
                        />
                      </HStack>

                      <VStack gap={2} width="100%">
                        <Text size="sm" weight="semibold">
                          Highlights
                        </Text>
                        <HStack gap={1.5} wrap="wrap">
                          {HIGHLIGHTS.map((item) => (
                            <Token key={item} label={item} />
                          ))}
                        </HStack>
                      </VStack>
                    </VStack>
                  </Section>

                  <Section>
                    <VStack gap={3}>
                      <HStack gap={2} wrap="wrap">
                        <Token label="All" color="blue" />
                        <Token label="Members Only" />
                        <Token label="Public" />
                      </HStack>

                      <Card padding={4}>
                        <VStack gap={2}>
                          <HStack justify="between" align="center" wrap="wrap" gap={2}>
                            <HStack gap={1.5} align="center">
                              <Icon icon={PushPin} size="xsm" color="secondary" />
                              <Text size="sm" color="secondary" weight="semibold">
                                Pinned · 1h ago
                              </Text>
                            </HStack>
                            <Badge label="Public" variant="neutral" />
                          </HStack>
                          <Text weight="semibold">
                            Morning mobility flow + Q&amp;A slots open this week
                          </Text>
                          <Text size="sm" color="secondary">
                            You can now book 1:1 30-minute video or audio calls
                            directly from my page.
                          </Text>
                        </VStack>
                      </Card>
                    </VStack>
                  </Section>
                </Grid>
              </VStack>
            </VStack>
          </Card>

          {isCompact && <Card padding={5}>{customizerContent}</Card>}
        </VStack>
      </LayoutContent>
    </Layout>
  );
}
