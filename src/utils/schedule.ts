import { Schedule, Mode, Settings } from '../types';

// Default schedule (from TZ)
export const DEFAULT_SCHEDULE: Schedule[] = [
  { dayOfWeek: 3, startTime: '19:00', endTime: '01:00', enabled: true }, // Wednesday
  { dayOfWeek: 4, startTime: '19:00', endTime: '01:00', enabled: true }, // Thursday
  { dayOfWeek: 6, startTime: '08:00', endTime: '18:00', enabled: true }, // Saturday
  { dayOfWeek: 0, startTime: '08:00', endTime: '18:00', enabled: true }, // Sunday
];

export const DEFAULT_SETTINGS: Settings = {
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  schedule: DEFAULT_SCHEDULE,
  currentPlatform: 'stripchat',
};

// Parse time string to minutes
function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

// Get current date/time in user's timezone
export function getCurrentDateTime(): Date {
  return new Date();
}

// Get current day of week (0 = Sunday)
export function getCurrentDayOfWeek(): number {
  return getCurrentDateTime().getDay();
}

// Get current time in HH:MM format
export function getCurrentTime(): string {
  const now = getCurrentDateTime();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

// Check if currently in stream time
export function isInStreamTime(schedule: Schedule[]): boolean {
  const currentDay = getCurrentDayOfWeek();
  const currentTime = getCurrentTime();
  const currentMinutes = timeToMinutes(currentTime);

  const todaySchedule = schedule.find(
    s => s.dayOfWeek === currentDay && s.enabled
  );

  if (!todaySchedule) return false;

  const startMinutes = timeToMinutes(todaySchedule.startTime);
  const endMinutes = timeToMinutes(todaySchedule.endTime);

  // Handle overnight streams (e.g., 19:00 - 01:00)
  if (endMinutes < startMinutes) {
    // Stream crosses midnight
    return currentMinutes >= startMinutes || currentMinutes < endMinutes;
  } else {
    // Normal stream time
    return currentMinutes >= startMinutes && currentMinutes < endMinutes;
  }
}

// Check if before stream (within 2 hours)
export function isBeforeStream(schedule: Schedule[]): boolean {
  const currentDay = getCurrentDayOfWeek();
  const currentTime = getCurrentTime();
  const currentMinutes = timeToMinutes(currentTime);

  const todaySchedule = schedule.find(
    s => s.dayOfWeek === currentDay && s.enabled
  );

  if (!todaySchedule) return false;

  const startMinutes = timeToMinutes(todaySchedule.startTime);
  const hoursBefore = 120; // 2 hours

  // Check if current time is within 2 hours before stream start
  const timeUntilStart = startMinutes - currentMinutes;
  return timeUntilStart > 0 && timeUntilStart <= hoursBefore;
}

// Check if after stream (within 1 hour after end)
export function isAfterStream(schedule: Schedule[]): boolean {
  const currentDay = getCurrentDayOfWeek();
  const currentTime = getCurrentTime();
  const currentMinutes = timeToMinutes(currentTime);

  // Check today's schedule
  const todaySchedule = schedule.find(
    s => s.dayOfWeek === currentDay && s.enabled
  );

  if (todaySchedule) {
    const endMinutes = timeToMinutes(todaySchedule.endTime);
    
    // Handle overnight streams
    if (endMinutes < timeToMinutes(todaySchedule.startTime)) {
      // Stream ended after midnight, check if we're in the hour after
      const timeAfterEnd = currentMinutes - endMinutes;
      return timeAfterEnd >= 0 && timeAfterEnd <= 60;
    } else {
      const timeAfterEnd = currentMinutes - endMinutes;
      return timeAfterEnd >= 0 && timeAfterEnd <= 60;
    }
  }

  // Check yesterday's schedule (for overnight streams)
  const yesterdayDay = currentDay === 0 ? 6 : currentDay - 1;
  const yesterdaySchedule = schedule.find(
    s => s.dayOfWeek === yesterdayDay && s.enabled
  );

  if (yesterdaySchedule) {
    const endMinutes = timeToMinutes(yesterdaySchedule.endTime);
    if (endMinutes < timeToMinutes(yesterdaySchedule.startTime)) {
      // Overnight stream, check if we're in the hour after end
      const timeAfterEnd = currentMinutes - endMinutes;
      return timeAfterEnd >= 0 && timeAfterEnd <= 60;
    }
  }

  return false;
}

// Determine current mode based on schedule
export function determineMode(schedule: Schedule[]): Mode {
  if (isInStreamTime(schedule)) return 'live';
  if (isBeforeStream(schedule)) return 'before_stream';
  if (isAfterStream(schedule)) return 'offline'; // After stream is offline mode
  return 'offline';
}

// Get next stream info
export function getNextStream(schedule: Schedule[]): {
  day: string;
  startTime: string;
  endTime: string;
  minutesUntil: number;
} | null {
  const currentDay = getCurrentDayOfWeek();
  const currentTime = getCurrentTime();
  const currentMinutes = timeToMinutes(currentTime);

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Check next 7 days
  for (let i = 0; i < 7; i++) {
    const checkDay = (currentDay + i) % 7;
    const daySchedule = schedule.find(s => s.dayOfWeek === checkDay && s.enabled);

    if (daySchedule) {
      const startMinutes = timeToMinutes(daySchedule.startTime);
      
      if (i === 0) {
        // Today
        if (startMinutes > currentMinutes) {
          return {
            day: dayNames[checkDay],
            startTime: daySchedule.startTime,
            endTime: daySchedule.endTime,
            minutesUntil: startMinutes - currentMinutes,
          };
        }
      } else {
        // Future day
        const minutesUntil = (i * 24 * 60) + startMinutes - currentMinutes;
        return {
          day: dayNames[checkDay],
          startTime: daySchedule.startTime,
          endTime: daySchedule.endTime,
          minutesUntil,
        };
      }
    }
  }

  return null;
}

// Format minutes until stream
export function formatTimeUntil(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${mins}m`;
}

// Save settings
export function saveSettings(settings: Settings): void {
  localStorage.setItem('fm_settings', JSON.stringify(settings));
}

// Load settings
export function loadSettings(): Settings {
  try {
    const data = localStorage.getItem('fm_settings');
    return data ? JSON.parse(data) : DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Failed to load settings:', error);
    return DEFAULT_SETTINGS;
  }
}
