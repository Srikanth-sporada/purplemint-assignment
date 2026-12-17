export type CallFormat = 'video' | 'audio';
export type CallAudience = 'fan' | 'brand';

export type CallStatus =
  | 'pending'
  | 'upcoming'
  | 'join-window'
  | 'started'
  | 'completed'
  | 'declined';

export interface BookingCall {
  id: string;
  audience: CallAudience;
  fanName: string;
  fanHandle: string;
  fanBadge: string;
  format: CallFormat;
  durationMinutes: number;
  priceInr: number;
  scheduledLabel: string;
  expiresInLabel?: string;
  slotConflictNote?: string;
  topic: string;
  status: CallStatus;
}
