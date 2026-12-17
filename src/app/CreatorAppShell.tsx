import type { ReactNode } from 'react';
import { AppShell } from '@astryxdesign/core/AppShell';
import { Avatar } from '@astryxdesign/core/Avatar';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import {
  SideNav,
  SideNavHeading,
  SideNavItem,
  SideNavSection,
} from '@astryxdesign/core/SideNav';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import {
  BookOpen,
  Calendar,
  ChartBar,
  ChatCircleDots,
  Handshake,
  House,
  Images,
  Lightning,
  SignOut,
  Sparkle,
  Wallet,
} from '@phosphor-icons/react';
import type { CreatorProfile, DashboardPage } from '../shared/types';

interface CreatorAppShellProps {
  profile: CreatorProfile;
  activePage: DashboardPage;
  pendingCount: number;
  onSelectPage: (page: DashboardPage) => void;
  onPreviewWebsite: () => void;
  onSignOut: () => void;
  children: ReactNode;
}

export function CreatorAppShell({
  profile,
  activePage,
  pendingCount,
  onSelectPage,
  onPreviewWebsite,
  onSignOut,
  children,
}: CreatorAppShellProps) {
  const fullName =
    `${profile.firstName} ${profile.lastName}`.trim() || 'Aanya Kapoor';
  const sitePath = `creators.app/${profile.username || 'aanya'}`;

  return (
    <AppShell
      mobileNav={{ hasToggle: true, breakpoint: 'md' }}
      sideNav={
        <SideNav
          header={
            <SideNavHeading
              heading="Creators.app"
              icon={<Icon icon={Sparkle} size="sm" />}
            />
          }
          topContent={
            <VStack gap={1.5} padding={2}>
              <Text size="sm" color="secondary" weight="medium">
                YOUR WEBSITE
              </Text>
              <Card padding={2} onClick={onPreviewWebsite}>
                <HStack gap={2} align="center">
                  <Avatar
                    name={fullName}
                    src={profile.avatarUrl ?? undefined}
                    size="sm"
                    tooltip={false}
                  />
                  <Text size="sm" weight="medium">
                    {sitePath}
                  </Text>
                </HStack>
              </Card>
            </VStack>
          }
          footer={
            <Button
              label="Sign out"
              variant="ghost"
              size="sm"
              width="100%"
              icon={<Icon icon={SignOut} size="sm" />}
              onClick={onSignOut}
            />
          }
        >
          <SideNavSection title="OVERVIEW">
            <SideNavItem
              label="Home"
              icon={<Icon icon={House} size="sm" />}
              isSelected={activePage === 'home'}
              onClick={() => onSelectPage('home')}
            />
            <SideNavItem
              label="Bookings"
              icon={<Icon icon={Calendar} size="sm" />}
              isSelected={activePage === 'bookings'}
              endContent={
                pendingCount > 0 ? (
                  <Badge label={String(pendingCount)} />
                ) : undefined
              }
              onClick={() => onSelectPage('bookings')}
            />
            <SideNavItem
              label="Messages"
              icon={<Icon icon={ChatCircleDots} size="sm" />}
              isSelected={activePage === 'messages'}
              onClick={() => onSelectPage('messages')}
            />
            <SideNavItem
              label="Analytics"
              icon={<Icon icon={ChartBar} size="sm" />}
              isSelected={activePage === 'analytics'}
              onClick={() => onSelectPage('analytics')}
            />
          </SideNavSection>

          <SideNavSection title="MAIN">
            <SideNavItem
              label="Brands & Work"
              icon={<Icon icon={Handshake} size="sm" />}
              isSelected={activePage === 'brands-and-work'}
              endContent={<Badge label="3" />}
              onClick={() => onSelectPage('brands-and-work')}
            />
            <SideNavItem
              label="DM Automation"
              icon={<Icon icon={Lightning} size="sm" />}
              isSelected={activePage === 'dm-automation'}
              onClick={() => onSelectPage('dm-automation')}
            />
            <SideNavItem
              label="Scheduling Posts"
              icon={<Icon icon={Images} size="sm" />}
              isSelected={activePage === 'scheduling-posts'}
              onClick={() => onSelectPage('scheduling-posts')}
            />
          </SideNavSection>

          <SideNavSection title="MORE">
            <SideNavItem
              label="Wallet & Earnings"
              icon={<Icon icon={Wallet} size="sm" />}
              isSelected={activePage === 'wallet-and-earnings'}
              onClick={() => onSelectPage('wallet-and-earnings')}
            />
            <SideNavItem
              label="Learn & Earn"
              icon={<Icon icon={BookOpen} size="sm" />}
              isSelected={activePage === 'learn-and-earn'}
              onClick={() => onSelectPage('learn-and-earn')}
            />
          </SideNavSection>
        </SideNav>
      }
    >
      {children}
    </AppShell>
  );
}

export function PlaceholderDashboardPage({
  title,
  description,
  onGoToBookings,
}: {
  title: string;
  description: string;
  onGoToBookings: () => void;
}) {
  return (
    <VStack padding={6} width="100%">
      <Card padding={6} width="100%">
        <VStack gap={3}>
          <Icon icon={ChartBar} size="lg" color="secondary" />
          <Text weight="semibold" size="lg">
            {title}
          </Text>
          <Text color="secondary">{description}</Text>
          <HStack>
            <Button
              label="Go to Bookings"
              variant="primary"
              onClick={onGoToBookings}
            />
          </HStack>
        </VStack>
      </Card>
    </VStack>
  );
}
