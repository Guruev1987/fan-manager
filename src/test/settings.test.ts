import { describe, it, expect, beforeEach, vi } from 'vitest';
import { saveSettings, loadSettings, DEFAULT_SETTINGS } from '../utils/schedule';
import { Settings } from '../types';

describe('Settings Persistence', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('saveSettings', () => {
    it('should save settings to localStorage', () => {
      const testSettings: Settings = {
        timezone: 'America/New_York',
        schedule: [
          { dayOfWeek: 1, startTime: '10:00', endTime: '18:00', enabled: true }
        ],
        currentPlatform: 'chaturbate'
      };

      saveSettings(testSettings);

      const stored = localStorage.getItem('fm_settings');
      expect(stored).toBeTruthy();
      
      const parsed = JSON.parse(stored!);
      expect(parsed).toEqual(testSettings);
    });

    it('should overwrite existing settings', () => {
      const firstSettings: Settings = {
        ...DEFAULT_SETTINGS,
        currentPlatform: 'stripchat'
      };
      saveSettings(firstSettings);

      const secondSettings: Settings = {
        ...DEFAULT_SETTINGS,
        currentPlatform: 'myfreecams'
      };
      saveSettings(secondSettings);

      const loaded = loadSettings();
      expect(loaded.currentPlatform).toBe('myfreecams');
    });
  });

  describe('loadSettings', () => {
    it('should load settings from localStorage', () => {
      const testSettings: Settings = {
        timezone: 'Europe/London',
        schedule: [
          { dayOfWeek: 2, startTime: '14:00', endTime: '22:00', enabled: true }
        ],
        currentPlatform: 'custom'
      };

      localStorage.setItem('fm_settings', JSON.stringify(testSettings));

      const loaded = loadSettings();
      expect(loaded).toEqual(testSettings);
    });

    it('should return DEFAULT_SETTINGS when nothing is saved', () => {
      const loaded = loadSettings();
      expect(loaded).toEqual(DEFAULT_SETTINGS);
    });

    it('should handle corrupted JSON gracefully', () => {
      localStorage.setItem('fm_settings', 'invalid json');
      
      // Should not throw, should return DEFAULT_SETTINGS
      expect(() => loadSettings()).not.toThrow();
      const loaded = loadSettings();
      expect(loaded).toEqual(DEFAULT_SETTINGS);
    });
  });

  describe('Settings persistence across "reload"', () => {
    it('should persist settings after simulated reload', () => {
      const testSettings: Settings = {
        timezone: 'Asia/Tokyo',
        schedule: [
          { dayOfWeek: 5, startTime: '20:00', endTime: '02:00', enabled: true },
          { dayOfWeek: 6, startTime: '12:00', endTime: '20:00', enabled: true }
        ],
        currentPlatform: 'chaturbate'
      };

      // Save settings
      saveSettings(testSettings);

      // Simulate reload by clearing memory but keeping localStorage
      // (localStorage persists in jsdom environment)

      // Load settings again
      const loaded = loadSettings();
      
      expect(loaded).toEqual(testSettings);
      expect(loaded.timezone).toBe('Asia/Tokyo');
      expect(loaded.schedule).toHaveLength(2);
      expect(loaded.currentPlatform).toBe('chaturbate');
    });

    it('should preserve complex schedule configurations', () => {
      const complexSettings: Settings = {
        timezone: 'UTC',
        schedule: [
          { dayOfWeek: 0, startTime: '08:00', endTime: '18:00', enabled: true },
          { dayOfWeek: 1, startTime: '19:00', endTime: '01:00', enabled: true },
          { dayOfWeek: 2, startTime: '19:00', endTime: '01:00', enabled: true },
          { dayOfWeek: 3, startTime: '10:00', endTime: '22:00', enabled: false },
          { dayOfWeek: 4, startTime: '15:00', endTime: '23:00', enabled: true },
          { dayOfWeek: 5, startTime: '20:00', endTime: '02:00', enabled: true },
          { dayOfWeek: 6, startTime: '08:00', endTime: '18:00', enabled: true }
        ],
        currentPlatform: 'stripchat'
      };

      saveSettings(complexSettings);
      const loaded = loadSettings();

      expect(loaded.schedule).toHaveLength(7);
      expect(loaded.schedule[3].enabled).toBe(false);
      expect(loaded.schedule[1].startTime).toBe('19:00');
      expect(loaded.schedule[1].endTime).toBe('01:00');
    });
  });

  describe('Settings structure validation', () => {
    it('should maintain Settings type structure', () => {
      const testSettings: Settings = {
        timezone: 'America/Los_Angeles',
        schedule: [],
        currentPlatform: 'myfreecams'
      };

      saveSettings(testSettings);
      const loaded = loadSettings();

      expect(loaded).toHaveProperty('timezone');
      expect(loaded).toHaveProperty('schedule');
      expect(loaded).toHaveProperty('currentPlatform');
      expect(typeof loaded.timezone).toBe('string');
      expect(Array.isArray(loaded.schedule)).toBe(true);
      expect(typeof loaded.currentPlatform).toBe('string');
    });

    it('should preserve empty schedule array', () => {
      const testSettings: Settings = {
        ...DEFAULT_SETTINGS,
        schedule: []
      };

      saveSettings(testSettings);
      const loaded = loadSettings();

      expect(loaded.schedule).toEqual([]);
    });
  });
});
