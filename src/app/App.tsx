import { useState } from 'react';
import { Card } from '@astryxdesign/core/Card';
import { useToast } from '@astryxdesign/core/Toast';
import { VStack } from '@astryxdesign/core/VStack';
import { AuthFlow } from '../features/auth/AuthFlow';
import { BookingsPage } from '../features/bookings/BookingsPage';
import { LandingPage } from '../features/landing/LandingPage';
import { ProfileCompletionStep } from '../features/onboarding/ProfileCompletionStep';
import { WebsitePreviewStep } from '../features/onboarding/WebsitePreviewStep';
import type {
  AppScreen,
  AuthSession,
  CallNotificationPhase,
  CreatorProfile,
  DashboardPage,
} from '../shared/types';
import { GlobalCallBanner } from '../shared/ui/GlobalCallBanner';
import {
  CreatorAppShell,
  PlaceholderDashboardPage,
} from './CreatorAppShell';

const EMPTY_PROFILE: CreatorProfile = {
  firstName: '',
  lastName: '',
  username: '',
  bio: '',
  avatarUrl: null,
  accent: 'neutral',
  isWebsitePublished: false,
};

const EXISTING_PROFILE: CreatorProfile = {
  firstName: 'Aanya',
  lastName: 'Kapoor',
  username: 'aanya',
  bio: 'Yoga teacher & wellness coach · slow living advocate.',
  avatarUrl: null,
  accent: 'neutral',
  isWebsitePublished: true,
};

export function App() {
  const showToast = useToast();
  const [screen, setScreen] = useState<AppScreen>('landing');
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);
  const [profile, setProfile] = useState<CreatorProfile>(EMPTY_PROFILE);
  const [dashboardPage, setDashboardPage] = useState<DashboardPage>('bookings');
  const [notificationPhase, setNotificationPhase] =
    useState<CallNotificationPhase>('none');

  const handleAuthComplete = (session: AuthSession) => {
    setAuthSession(session);
    if (session.isNewAccount) {
      setProfile(EMPTY_PROFILE);
      setScreen('profile-completion');
    } else {
      setProfile(EXISTING_PROFILE);
      setDashboardPage('bookings');
      setScreen('dashboard');
    }
  };

  if (screen === 'landing' || screen === 'auth' || screen === 'profile-completion') {
    const isOverlayOpen = screen === 'auth' || screen === 'profile-completion';

    return (
      <>
        <VStack
          width="100%"
          style={
            isOverlayOpen
              ? { filter: 'blur(6px)', opacity: 0.45, pointerEvents: 'none' }
              : undefined
          }
        >
          <LandingPage onStartAuth={() => setScreen('auth')} />
        </VStack>

        {isOverlayOpen && (
          <VStack
            align="center"
            justify="center"
            padding={4}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              backgroundColor: 'rgba(255, 255, 255, 0.72)',
              backdropFilter: 'blur(6px)',
              overflowY: 'auto',
            }}
          >
            <Card
              elevation="high"
              width="100%"
              style={{
                maxWidth: screen === 'profile-completion' ? 440 : 540,
                borderRadius: 'var(--radius-lg)',
              }}
            >
              {screen === 'auth' ? (
                <AuthFlow
                  onBackToLanding={() => setScreen('landing')}
                  onCompleteAuth={handleAuthComplete}
                />
              ) : (
                <ProfileCompletionStep
                  initialProfile={profile}
                  onBack={() => setScreen('auth')}
                  onComplete={(updated) => {
                    setProfile(updated);
                    setScreen('website-preview');
                  }}
                />
              )}
            </Card>
          </VStack>
        )}
      </>
    );
  }

  if (screen === 'website-preview') {
    return (
      <WebsitePreviewStep
        profile={profile}
        onUpdateAccent={(accent) =>
          setProfile((prev) => ({ ...prev, accent }))
        }
        onBack={() => setScreen('profile-completion')}
        onPublish={() => {
          setProfile((prev) => ({ ...prev, isWebsitePublished: true }));
          setDashboardPage('bookings');
          setScreen('dashboard');
          showToast({
            body: `creators.app/${profile.username || 'aanya'} is live!`,
            type: 'info',
          });
        }}
      />
    );
  }

  return (
    <CreatorAppShell
      profile={profile}
      activePage={dashboardPage}
      pendingCount={2}
      onSelectPage={setDashboardPage}
      onPreviewWebsite={() => setScreen('website-preview')}
      onSignOut={() => {
        setAuthSession(null);
        setNotificationPhase('none');
        setScreen('landing');
      }}
    >
      <VStack gap={0} width="100%">
        <GlobalCallBanner
          phase={notificationPhase}
          onJoinNow={() => {
            setDashboardPage('bookings');
            showToast({ body: 'Joining call with Ananya Verma…', type: 'info' });
          }}
          onDismiss={() => setNotificationPhase('none')}
        />

        {dashboardPage === 'bookings' && (
          <BookingsPage
            showIntroByDefault={Boolean(authSession?.isNewAccount)}
            notificationPhase={notificationPhase}
            onTriggerNotificationPhase={setNotificationPhase}
          />
        )}

        {dashboardPage === 'home' && (
          <PlaceholderDashboardPage
            title="Creator Home"
            description="Your overview metrics, recent posts, and quick actions live here."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}

        {dashboardPage === 'messages' && (
          <PlaceholderDashboardPage
            title="Messages"
            description="Direct messages from fans and brand partners appear here."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}

        {dashboardPage === 'analytics' && (
          <PlaceholderDashboardPage
            title="Analytics"
            description="Audience growth, booking conversion, and page views."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}

        {dashboardPage === 'brands-and-work' && (
          <PlaceholderDashboardPage
            title="Brands & Work"
            description="Active brand partnerships, AI agent call summaries, and deliverables."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}

        {dashboardPage === 'dm-automation' && (
          <PlaceholderDashboardPage
            title="DM Automation"
            description="Keyword triggers and automated replies for Instagram and WhatsApp."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}

        {dashboardPage === 'scheduling-posts' && (
          <PlaceholderDashboardPage
            title="Scheduling Posts"
            description="Plan and schedule exclusive and public posts for your creator page."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}

        {dashboardPage === 'wallet-and-earnings' && (
          <PlaceholderDashboardPage
            title="Wallet & Earnings"
            description="Payouts, call revenue, and refund history."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}

        {dashboardPage === 'learn-and-earn' && (
          <PlaceholderDashboardPage
            title="Learn & Earn"
            description="Creator playbooks, workshops, and referral rewards."
            onGoToBookings={() => setDashboardPage('bookings')}
          />
        )}
      </VStack>
    </CreatorAppShell>
  );
}
