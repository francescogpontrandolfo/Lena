// Lena Type Definitions

export type RelationshipType =
  | 'close_friend'
  | 'friend'
  | 'family'
  | 'colleague'
  | 'acquaintance';

export type FriendTier = 'top' | 'close' | 'cordialities' | 'other';

export interface Friend {
  id: string;
  name: string;
  photo?: string;           // URI to local image
  birthday?: string;        // ISO date string (YYYY-MM-DD)
  phone?: string;
  city?: string;
  relationshipType: RelationshipType;
  tier: FriendTier;              // Priority tier for contact suggestions
  isStarred: boolean;            // Starred/favorite friends
  contactFrequencyDays: number;  // How often to remind (e.g., 14 = every 2 weeks)
  lastContactedAt?: string;      // ISO datetime
  createdAt: string;             // ISO datetime
  updatedAt: string;             // ISO datetime
  contactId?: string;            // Link to iPhone Contacts
}

export interface Interaction {
  id: string;
  friendId: string;
  note: string;
  timestamp: string;        // ISO datetime
}

export type ReminderType =
  | 'birthday'
  | 'check_in'
  | 'custom';

export interface Reminder {
  id: string;
  friendId: string;
  type: ReminderType;
  date: string;             // ISO date string
  message: string;
  isCompleted: boolean;
  createdAt: string;
}

// Timeline item for home screen
export type TimelineItemType =
  | 'birthday_today'
  | 'birthday_upcoming'
  | 'check_in_suggestion'
  | 'custom_reminder';

export interface TimelineItem {
  id: string;
  type: TimelineItemType;
  friend: Friend;
  title: string;
  subtitle: string;
  date: string;
  priority: number;         // Higher = more important
}

// For Contacts import
export interface ImportedContact {
  id: string;
  name: string;
  phone?: string;
  birthday?: string;
  photo?: string;
}

// App settings
export interface Settings {
  notificationsEnabled: boolean;
  birthdayReminderTime: string;   // HH:mm format
  dailyReminderTime: string;      // HH:mm format for check-in reminders
  tierFrequencies: Record<FriendTier, number>; // days per tier
  checkInReminderEnabled: boolean;
  weeklyDigestEnabled: boolean;
  weeklyDigestWeekday: number;    // 1-7, 1 = Sunday (expo-notifications convention)
  weeklyDigestTime: string;       // HH:mm format
  hasCompletedOnboarding: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  notificationsEnabled: true,
  birthdayReminderTime: '09:00',
  dailyReminderTime: '10:00',
  tierFrequencies: { top: 14, close: 14, cordialities: 14, other: 14 },
  checkInReminderEnabled: true,
  weeklyDigestEnabled: false,
  weeklyDigestWeekday: 1, // Sunday
  weeklyDigestTime: '10:00',
  hasCompletedOnboarding: false,
};

// Weekday labels (expo-notifications convention: 1 = Sunday ... 7 = Saturday)
export const WEEKDAY_LABELS: Record<number, string> = {
  1: 'Sunday',
  2: 'Monday',
  3: 'Tuesday',
  4: 'Wednesday',
  5: 'Thursday',
  6: 'Friday',
  7: 'Saturday',
};

// Relationship type display labels
export const RELATIONSHIP_LABELS: Record<RelationshipType, string> = {
  close_friend: 'Close Friend',
  friend: 'Friend',
  family: 'Family',
  colleague: 'Colleague',
  acquaintance: 'Acquaintance',
};

// Relationship type colors (for badges) - Elegant Sunset palette
export const RELATIONSHIP_COLORS: Record<RelationshipType, string> = {
  close_friend: '#D9853B',  // golden orange - warm, close
  friend: '#C4956C',        // dusty amber - friendly warmth
  family: '#9B8FAA',        // muted lavender - family connection
  colleague: '#A67A52',     // deep amber - professional
  acquaintance: '#8E7F76',  // warm brown - casual
};

// Friend tier labels
export const TIER_LABELS: Record<FriendTier, string> = {
  top: 'Clique',
  close: 'Good friends',
  cordialities: 'Catch-up',
  other: 'Other',
};

// Friend tier colors - Elegant Sunset palette
export const TIER_COLORS: Record<FriendTier, string> = {
  top: '#D9853B',           // golden orange - most important
  close: '#C4956C',         // dusty amber - close connections
  cordialities: '#9B8FAA',  // muted lavender - casual friendships
  other: '#8E7F76',         // warm brown - other contacts
};

// Canonical tier order
export const TIER_ORDER: FriendTier[] = ['top', 'close', 'cordialities', 'other'];

// Contact frequency options
export const FREQUENCY_OPTIONS = [
  { value: 7, label: '1 week' },
  { value: 14, label: '2 weeks' },
  { value: 30, label: '1 month' },
  { value: 60, label: '2 months' },
  { value: 90, label: '3 months' },
];
