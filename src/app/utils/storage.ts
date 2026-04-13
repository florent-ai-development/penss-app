import { Event, StressRecord } from '../types';

const EVENTS_KEY = 'penss_events';
const STRESS_KEY = 'penss_stress';

export const storage = {
  // Events
  getEvents: (): Event[] => {
    const data = localStorage.getItem(EVENTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveEvent: (event: Event): void => {
    const events = storage.getEvents();
    const existingIndex = events.findIndex(e => e.id === event.id);
    
    if (existingIndex >= 0) {
      events[existingIndex] = event;
    } else {
      events.unshift(event);
    }
    
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  },

  getEvent: (id: string): Event | undefined => {
    const events = storage.getEvents();
    return events.find(e => e.id === id);
  },

  deleteEvent: (id: string): void => {
    const events = storage.getEvents();
    const filtered = events.filter(e => e.id !== id);
    localStorage.setItem(EVENTS_KEY, JSON.stringify(filtered));
  },

  // Stress records
  getStressRecords: (): StressRecord[] => {
    const data = localStorage.getItem(STRESS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveStressRecord: (record: StressRecord): void => {
    const records = storage.getStressRecords();
    records.push(record);
    localStorage.setItem(STRESS_KEY, JSON.stringify(records));
  },
};
