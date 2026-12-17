export type AppScreen =
  | 'landing'
  | 'auth'
  | 'profile-completion'
  | 'website-preview'
  | 'dashboard';

export type DashboardPage =
  | 'home'
  | 'bookings'
  | 'messages'
  | 'analytics'
  | 'brands-and-work'
  | 'dm-automation'
  | 'scheduling-posts'
  | 'wallet-and-earnings'
  | 'learn-and-earn';

export type WebsiteAccent = 'neutral' | 'purple' | 'emerald' | 'amber';

export interface CreatorProfile {
  firstName: string;
  lastName: string;
  username: string;
  bio: string;
  avatarUrl: string | null;
  accent: WebsiteAccent;
  isWebsitePublished: boolean;
}

export interface AuthSession {
  identifier: string;
  method: 'email' | 'phone';
  isNewAccount: boolean;
  isAuthenticated: boolean;
}

export type CallNotificationPhase = 'none' | 'join-window' | 'started';
