import { afterEach, describe, expect, it } from 'vitest';
import { readDemoState, resetDemoState, updateDemoState } from './demo-storage';

describe('demo storage', () => {
  afterEach(() => localStorage.clear());

  it('seeds a versioned prototype state and persists updates', () => {
    expect(readDemoState().version).toBe(2);
    expect(updateDemoState({ saved: ['resort-one'] })).toBe(true);
    expect(readDemoState().saved).toEqual(['resort-one']);
  });

  it('migrates version one state and preserves its saved favorites', () => {
    localStorage.setItem('resortescape.demo-state', JSON.stringify({ version: 1, saved: ['resort-one'], bookings: [] }));
    const migrated = readDemoState();
    expect(migrated.version).toBe(2);
    expect(migrated.saved).toEqual(['resort-one']);
    expect(JSON.parse(localStorage.getItem('resortescape.demo-state') ?? '{}').version).toBe(2);
  });

  it('falls back from invalid data and supports controlled reset', () => {
    localStorage.setItem('resortescape.demo-state', '{broken');
    expect(readDemoState().profile.name).toBe('Sample guest');
    resetDemoState();
    expect(localStorage.getItem('resortescape.demo-state')).toBeNull();
  });
});
