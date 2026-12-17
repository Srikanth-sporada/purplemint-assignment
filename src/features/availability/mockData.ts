import type { AvailabilityState } from './types';

export const INITIAL_AVAILABILITY: AvailabilityState = {
  timezone: 'Asia/Kolkata (IST, UTC+05:30)',
  videoPriceInr: '1500',
  audioPriceInr: '750',
  unavailableDays: [
    { id: 'unavail-1', dateLabel: 'Oct 15, 2026', reason: 'Studio retreat' },
  ],
  days: [
    {
      day: 'Monday',
      enabled: true,
      blocks: [
        { id: 'mon-1', start: '10:00 AM', end: '1:00 PM' },
        { id: 'mon-2', start: '3:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Tuesday',
      enabled: true,
      blocks: [
        { id: 'tue-1', start: '10:00 AM', end: '1:00 PM' },
        { id: 'tue-2', start: '2:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Wednesday',
      enabled: true,
      blocks: [{ id: 'wed-1', start: '10:00 AM', end: '6:00 PM' }],
    },
    {
      day: 'Thursday',
      enabled: true,
      blocks: [
        { id: 'thu-1', start: '11:00 AM', end: '1:00 PM' },
        { id: 'thu-2', start: '2:00 PM', end: '6:00 PM' },
      ],
    },
    {
      day: 'Friday',
      enabled: true,
      blocks: [{ id: 'fri-1', start: '10:00 AM', end: '4:00 PM' }],
    },
    {
      day: 'Saturday',
      enabled: true,
      blocks: [{ id: 'sat-1', start: '11:00 AM', end: '2:00 PM' }],
    },
    {
      day: 'Sunday',
      enabled: false,
      blocks: [],
    },
  ],
};
