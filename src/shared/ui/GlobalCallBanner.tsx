import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';
import { VideoCamera } from '@phosphor-icons/react';
import type { CallNotificationPhase } from '../types';

interface GlobalCallBannerProps {
  phase: CallNotificationPhase;
  onJoinNow: () => void;
  onDismiss: () => void;
}

export function GlobalCallBanner({
  phase,
  onJoinNow,
  onDismiss,
}: GlobalCallBannerProps) {
  if (phase === 'none') return null;

  const isStarted = phase === 'started';

  return (
    <Banner
      status={isStarted ? 'success' : 'info'}
      container="section"
      collapsible={false}
      isDismissable
      title={
        isStarted
          ? 'Your 30-min video call with Ananya Verma has started.'
          : 'Upcoming call with Ananya Verma starts in 10 minutes (5:00 PM).'
      }
      endContent={
        <Button
          label={isStarted ? 'Join now' : 'Open call'}
          variant="primary"
          size="sm"
          icon={<Icon icon={VideoCamera} size="sm" />}
          onClick={onJoinNow}
        />
      }
      onDismiss={onDismiss}
    />
  );
}
