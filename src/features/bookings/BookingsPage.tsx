import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Dialog } from '@astryxdesign/core/Dialog';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Layout, LayoutContent, LayoutPanel } from '@astryxdesign/core/Layout';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Text } from '@astryxdesign/core/Text';
import { useToast } from '@astryxdesign/core/Toast';
import { useMediaQuery } from '../../shared/hooks/useMediaQuery';
import { VStack } from '@astryxdesign/core/VStack';
import { Calendar, Handshake } from '@phosphor-icons/react';
import { AvailabilityView } from '../availability/AvailabilityView';
import { INITIAL_AVAILABILITY } from '../availability/mockData';
import type { AvailabilityState } from '../availability/types';
import { UnsavedChangesModal } from '../availability/UnsavedChangesModal';
import type { CallNotificationPhase } from '../../shared/types';
import { BookingsIntroView } from './BookingsIntroView';
import { CallsLandingView } from './CallsLandingView';
import { DeclineCallModal } from './DeclineCallModal';
import { FanRequestPanel } from './FanRequestPanel';
import { INITIAL_CALLS } from './mockData';
import type { BookingCall, CallAudience } from './types';

type BookingsTab = 'intro' | 'calls' | 'availability';

interface BookingsPageProps {
  showIntroByDefault: boolean;
  notificationPhase: CallNotificationPhase;
  onTriggerNotificationPhase: (phase: CallNotificationPhase) => void;
}

export function BookingsPage({
  showIntroByDefault,
  notificationPhase,
  onTriggerNotificationPhase,
}: BookingsPageProps) {
  const showToast = useToast();
  const isCompact = useMediaQuery('(max-width: 960px)');
  const [activeTab, setActiveTab] = useState<BookingsTab>(
    showIntroByDefault ? 'intro' : 'calls'
  );
  const [pendingTab, setPendingTab] = useState<BookingsTab | null>(null);
  const [audience, setAudience] = useState<CallAudience>('fan');

  const [calls, setCalls] = useState<BookingCall[]>(INITIAL_CALLS);
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);
  const [declineTarget, setDeclineTarget] = useState<BookingCall | null>(null);
  const [refundBanner, setRefundBanner] = useState<string | null>(null);

  const [savedAvailability, setSavedAvailability] =
    useState<AvailabilityState>(INITIAL_AVAILABILITY);
  const [draftAvailability, setDraftAvailability] =
    useState<AvailabilityState>(INITIAL_AVAILABILITY);
  const [hasSavedAvailability, setHasSavedAvailability] = useState(false);
  const [isSavingAvailability, setIsSavingAvailability] = useState(false);

  const isAvailabilityDirty =
    JSON.stringify(savedAvailability) !== JSON.stringify(draftAvailability);

  const selectedCall = calls.find((c) => c.id === selectedCallId) ?? null;

  const handleTabChange = (nextTab: string) => {
    const target = nextTab as BookingsTab;
    if (
      activeTab === 'availability' &&
      isAvailabilityDirty &&
      target !== activeTab
    ) {
      setPendingTab(target);
      return;
    }
    setActiveTab(target);
  };

  const handleSaveAvailability = (afterSave?: () => void) => {
    setIsSavingAvailability(true);
    window.setTimeout(() => {
      setSavedAvailability(draftAvailability);
      setHasSavedAvailability(true);
      setIsSavingAvailability(false);
      showToast({ body: 'Changes saved', type: 'info' });
      afterSave?.();
    }, 500);
  };

  const handleAcceptCall = (callId: string) => {
    const accepted = calls.find((c) => c.id === callId);
    setCalls((prev) =>
      prev.map((c) => (c.id === callId ? { ...c, status: 'upcoming' } : c))
    );
    if (accepted) {
      showToast({
        body: `Accepted ${accepted.fanName}'s call for ${accepted.scheduledLabel}`,
        type: 'info',
      });
    }
    if (selectedCallId === callId) {
      setSelectedCallId(null);
    }
  };

  const handleConfirmDecline = (call: BookingCall) => {
    setCalls((prev) =>
      prev.map((c) => (c.id === call.id ? { ...c, status: 'declined' } : c))
    );
    setDeclineTarget(null);
    if (selectedCallId === call.id) {
      setSelectedCallId(null);
    }
    const msg = `${call.fanName} was notified and refunded ₹${call.priceInr.toLocaleString('en-IN')}.`;
    setRefundBanner(msg);
    showToast({ body: `${call.fanName} refunded`, type: 'info' });
  };

  const handleJoinCall = (call: BookingCall) => {
    showToast({
      body: `Joining ${call.format} call with ${call.fanName}…`,
      type: 'info',
    });
  };

  return (
    <Layout
      padding={5}
      end={
        selectedCall && !isCompact ? (
          <LayoutPanel width={380} hasDivider isScrollable>
            <FanRequestPanel
              call={selectedCall}
              onClose={() => setSelectedCallId(null)}
              onAccept={handleAcceptCall}
              onRequestDecline={(c) => setDeclineTarget(c)}
            />
          </LayoutPanel>
        ) : undefined
      }
    >
      <LayoutContent>
        <VStack gap={5}>
          <HStack justify="between" align="center" wrap="wrap" gap={3}>
            <VStack gap={0.5}>
              <Heading level={2}>Bookings</Heading>
              <Text size="sm" color="secondary">
                Manage 1:1 call requests from fans and brands, and your upcoming
                calls.
              </Text>
            </VStack>
            <HStack gap={2} wrap="wrap">
              <Button
                label="Manage availability & Pricing"
                variant="secondary"
                size="sm"
                icon={<Icon icon={Calendar} size="sm" />}
                onClick={() => handleTabChange('availability')}
              />
              <Button
                label="Schedule a brand call"
                variant="primary"
                size="sm"
                icon={<Icon icon={Handshake} size="sm" />}
                onClick={() => {
                  setAudience('brand');
                  handleTabChange('calls');
                }}
              />
            </HStack>
          </HStack>

          <TabList value={activeTab} onChange={handleTabChange} hasDivider>
            <Tab value="calls" label="Calls" />
            <Tab value="availability" label="Availability & pricing" />
            <Tab value="intro" label="Getting started" />
          </TabList>

          {activeTab === 'intro' && (
            <BookingsIntroView
              hasSavedAvailability={hasSavedAvailability}
              onSetUpAvailability={() => setActiveTab('availability')}
              onViewCalls={() => setActiveTab('calls')}
            />
          )}

          {activeTab === 'calls' && (
            <CallsLandingView
              calls={calls}
              audience={audience}
              selectedCallId={selectedCallId}
              refundBannerMessage={refundBanner}
              notificationPhase={notificationPhase}
              onAudienceChange={(next) => {
                setAudience(next);
                setSelectedCallId(null);
              }}
              onDismissRefundBanner={() => setRefundBanner(null)}
              onSelectCall={(call) => setSelectedCallId(call.id)}
              onAcceptCall={handleAcceptCall}
              onRequestDecline={(call) => setDeclineTarget(call)}
              onTriggerNotificationPhase={onTriggerNotificationPhase}
              onJoinCall={handleJoinCall}
            />
          )}

          {activeTab === 'availability' && (
            <AvailabilityView
              value={draftAvailability}
              isDirty={isAvailabilityDirty}
              isSaving={isSavingAvailability}
              onChange={setDraftAvailability}
              onSave={() => handleSaveAvailability()}
            />
          )}
        </VStack>
      </LayoutContent>

      {selectedCall && isCompact && (
        <Dialog
          isOpen={true}
          onOpenChange={(open) => {
            if (!open) setSelectedCallId(null);
          }}
          width={420}
        >
          <FanRequestPanel
            call={selectedCall}
            onClose={() => setSelectedCallId(null)}
            onAccept={handleAcceptCall}
            onRequestDecline={(c) => setDeclineTarget(c)}
          />
        </Dialog>
      )}

      <DeclineCallModal
        call={declineTarget}
        onClose={() => setDeclineTarget(null)}
        onConfirmDecline={(call) => handleConfirmDecline(call)}
      />

      <UnsavedChangesModal
        isOpen={pendingTab !== null}
        onKeepEditing={() => setPendingTab(null)}
        onDiscard={() => {
          setDraftAvailability(savedAvailability);
          if (pendingTab) setActiveTab(pendingTab);
          setPendingTab(null);
        }}
        onSaveAndContinue={() => {
          const target = pendingTab;
          setPendingTab(null);
          handleSaveAvailability(() => {
            if (target) setActiveTab(target);
          });
        }}
      />
    </Layout>
  );
}
