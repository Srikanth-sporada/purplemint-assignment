export interface TimeBlock {
  id: string;
  start: string;
  end: string;
}

export interface DaySchedule {
  day: string;
  enabled: boolean;
  blocks: TimeBlock[];
}

export interface UnavailableDay {
  id: string;
  dateLabel: string;
  reason?: string;
}

export interface AvailabilityState {
  timezone: string;
  days: DaySchedule[];
  unavailableDays: UnavailableDay[];
  videoPriceInr: string;
  audioPriceInr: string;
}
