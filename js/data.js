/**
 * Forge — Smart Timetable
 * data.js — Sample data & constants
 */

// ── Event types & colors ─────────────────────────────────────
const EVENT_TYPES = {
  class:    { label: 'Class',    color: '#0A84FF', icon: '📚' },
  study:    { label: 'Study',    color: '#BF5AF2', icon: '✏️' },
  meal:     { label: 'Meal',     color: '#FF9F0A', icon: '🍽️' },
  sleep:    { label: 'Sleep',    color: '#1E3A5F', icon: '😴' },
  travel:   { label: 'Travel',   color: '#5AC8FA', icon: '🚌' },
  personal: { label: 'Personal', color: '#34C759', icon: '🙂' },
};

// ── Demo events (recurring weekly baseline) ─────────────────
// dayOfWeek: 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri, 5=Sat, 6=Sun
const DEMO_EVENTS = [
  // ── MONDAY
  { id: 1,  title: 'Morning Run',      type: 'personal', dayOfWeek: 0, start: '06:30', end: '07:15', location: 'Park',       recurrence: 'Weekly' },
  { id: 2,  title: 'Breakfast',        type: 'meal',     dayOfWeek: 0, start: '07:30', end: '08:00', location: 'Home',       recurrence: 'Daily' },
  { id: 3,  title: 'Data Structures',  type: 'class',    dayOfWeek: 0, start: '09:00', end: '10:30', location: 'Room 204',   recurrence: 'Weekly' },
  { id: 4,  title: 'Travel to Campus', type: 'travel',   dayOfWeek: 0, start: '08:30', end: '09:00', location: 'Bus 14',     recurrence: 'Weekly' },
  { id: 5,  title: 'Calculus Study',   type: 'study',    dayOfWeek: 0, start: '11:00', end: '13:00', location: 'Library',    recurrence: 'Weekly' },
  { id: 6,  title: 'Lunch',            type: 'meal',     dayOfWeek: 0, start: '13:00', end: '13:45', location: 'Canteen',    recurrence: 'Daily' },
  { id: 7,  title: 'Linear Algebra',   type: 'class',    dayOfWeek: 0, start: '14:00', end: '15:30', location: 'Hall B',     recurrence: 'Weekly' },
  { id: 8,  title: 'Review Notes',     type: 'study',    dayOfWeek: 0, start: '16:00', end: '17:30', location: 'Home',       recurrence: 'Weekly' },
  { id: 9,  title: 'Dinner',           type: 'meal',     dayOfWeek: 0, start: '18:30', end: '19:15', location: 'Home',       recurrence: 'Daily' },
  { id: 10, title: 'Sleep',            type: 'sleep',    dayOfWeek: 0, start: '23:00', end: '06:30', location: 'Home',       recurrence: 'Daily' },

  // ── TUESDAY
  { id: 11, title: 'Breakfast',        type: 'meal',     dayOfWeek: 1, start: '07:30', end: '08:00', location: 'Home',       recurrence: 'Daily' },
  { id: 12, title: 'Algorithms',       type: 'class',    dayOfWeek: 1, start: '10:00', end: '11:30', location: 'Room 101',   recurrence: 'Weekly' },
  { id: 13, title: 'DS Problem Set',   type: 'study',    dayOfWeek: 1, start: '12:00', end: '14:00', location: 'Library',    recurrence: 'Weekly' },
  { id: 14, title: 'Lunch',            type: 'meal',     dayOfWeek: 1, start: '14:00', end: '14:45', location: 'Canteen',    recurrence: 'Daily' },
  { id: 15, title: 'OOP Lab',          type: 'class',    dayOfWeek: 1, start: '15:00', end: '17:00', location: 'Lab 3',      recurrence: 'Weekly' },
  { id: 16, title: 'Dinner',           type: 'meal',     dayOfWeek: 1, start: '18:30', end: '19:15', location: 'Home',       recurrence: 'Daily' },
  { id: 17, title: 'Sleep',            type: 'sleep',    dayOfWeek: 1, start: '23:00', end: '06:30', location: 'Home',       recurrence: 'Daily' },

  // ── WEDNESDAY
  { id: 18, title: 'Breakfast',        type: 'meal',     dayOfWeek: 2, start: '07:30', end: '08:00', location: 'Home',       recurrence: 'Daily' },
  { id: 19, title: 'Probability',      type: 'class',    dayOfWeek: 2, start: '09:00', end: '10:30', location: 'Room 301',   recurrence: 'Weekly' },
  { id: 20, title: 'Algo Study',       type: 'study',    dayOfWeek: 2, start: '11:00', end: '13:00', location: 'Quiet Zone', recurrence: 'Weekly' },
  { id: 21, title: 'Lunch',            type: 'meal',     dayOfWeek: 2, start: '13:00', end: '13:45', location: 'Canteen',    recurrence: 'Daily' },
  { id: 22, title: 'Project Meeting',  type: 'class',    dayOfWeek: 2, start: '14:30', end: '16:00', location: 'Room 202',   recurrence: 'Weekly' },
  { id: 23, title: 'Dinner',           type: 'meal',     dayOfWeek: 2, start: '18:30', end: '19:15', location: 'Home',       recurrence: 'Daily' },
  { id: 24, title: 'Sleep',            type: 'sleep',    dayOfWeek: 2, start: '22:30', end: '06:30', location: 'Home',       recurrence: 'Daily' },

  // ── THURSDAY
  { id: 25, title: 'Breakfast',        type: 'meal',     dayOfWeek: 3, start: '07:30', end: '08:00', location: 'Home',       recurrence: 'Daily' },
  { id: 26, title: 'Data Structures',  type: 'class',    dayOfWeek: 3, start: '09:00', end: '10:30', location: 'Room 204',   recurrence: 'Weekly' },
  { id: 27, title: 'Nap',              type: 'sleep',    dayOfWeek: 3, start: '11:30', end: '12:00', location: 'Home',       recurrence: 'Weekly' },
  { id: 28, title: 'Lunch',            type: 'meal',     dayOfWeek: 3, start: '12:00', end: '12:45', location: 'Canteen',    recurrence: 'Daily' },
  { id: 29, title: 'Calculus',         type: 'class',    dayOfWeek: 3, start: '13:00', end: '14:30', location: 'Hall A',     recurrence: 'Weekly' },
  { id: 30, title: 'Linear Alg Study', type: 'study',    dayOfWeek: 3, start: '15:00', end: '17:00', location: 'Library',    recurrence: 'Weekly' },
  { id: 31, title: 'Dinner',           type: 'meal',     dayOfWeek: 3, start: '18:30', end: '19:15', location: 'Home',       recurrence: 'Daily' },
  { id: 32, title: 'Sleep',            type: 'sleep',    dayOfWeek: 3, start: '23:00', end: '06:30', location: 'Home',       recurrence: 'Daily' },

  // ── FRIDAY
  { id: 33, title: 'Breakfast',        type: 'meal',     dayOfWeek: 4, start: '07:30', end: '08:00', location: 'Home',       recurrence: 'Daily' },
  { id: 34, title: 'Algorithms',       type: 'class',    dayOfWeek: 4, start: '09:00', end: '10:30', location: 'Room 101',   recurrence: 'Weekly' },
  { id: 35, title: 'Free Study',       type: 'study',    dayOfWeek: 4, start: '11:00', end: '13:00', location: 'Library',    recurrence: 'Weekly' },
  { id: 36, title: 'Lunch',            type: 'meal',     dayOfWeek: 4, start: '13:00', end: '14:00', location: 'Canteen',    recurrence: 'Daily' },
  { id: 37, title: 'Review Week',      type: 'study',    dayOfWeek: 4, start: '14:30', end: '16:30', location: 'Home',       recurrence: 'Weekly' },
  { id: 38, title: 'Dinner',           type: 'meal',     dayOfWeek: 4, start: '18:30', end: '19:15', location: 'Home',       recurrence: 'Daily' },
  { id: 39, title: 'Sleep',            type: 'sleep',    dayOfWeek: 4, start: '23:30', end: '07:30', location: 'Home',       recurrence: 'Daily' },

  // ── SATURDAY
  { id: 40, title: 'Breakfast',        type: 'meal',     dayOfWeek: 5, start: '08:30', end: '09:00', location: 'Home',       recurrence: 'Weekly' },
  { id: 41, title: 'Deep Study Block', type: 'study',    dayOfWeek: 5, start: '09:30', end: '12:30', location: 'Library',    recurrence: 'Weekly' },
  { id: 42, title: 'Lunch',            type: 'meal',     dayOfWeek: 5, start: '12:30', end: '13:15', location: 'Home',       recurrence: 'Weekly' },
  { id: 43, title: 'Rest',             type: 'personal', dayOfWeek: 5, start: '14:00', end: '16:00', location: 'Home',       recurrence: 'Weekly' },
  { id: 44, title: 'Dinner',           type: 'meal',     dayOfWeek: 5, start: '18:30', end: '19:15', location: 'Home',       recurrence: 'Weekly' },
  { id: 45, title: 'Sleep',            type: 'sleep',    dayOfWeek: 5, start: '23:00', end: '07:30', location: 'Home',       recurrence: 'Weekly' },

  // ── SUNDAY
  { id: 46, title: 'Breakfast',        type: 'meal',     dayOfWeek: 6, start: '09:00', end: '09:30', location: 'Home',       recurrence: 'Weekly' },
  { id: 47, title: 'Weekly Review',    type: 'study',    dayOfWeek: 6, start: '10:00', end: '12:00', location: 'Home',       recurrence: 'Weekly' },
  { id: 48, title: 'Lunch',            type: 'meal',     dayOfWeek: 6, start: '12:30', end: '13:15', location: 'Home',       recurrence: 'Weekly' },
  { id: 49, title: 'Personal Time',    type: 'personal', dayOfWeek: 6, start: '14:00', end: '17:00', location: 'Home',       recurrence: 'Weekly' },
  { id: 50, title: 'Dinner',           type: 'meal',     dayOfWeek: 6, start: '18:30', end: '19:15', location: 'Home',       recurrence: 'Weekly' },
  { id: 51, title: 'Sleep',            type: 'sleep',    dayOfWeek: 6, start: '22:30', end: '06:30', location: 'Home',       recurrence: 'Weekly' },
];

// ── Priorities / Subjects ────────────────────────────────────
const DEMO_PRIORITIES = [
  { id: 1, name: 'Data Structures',  score: 9, reason: 'Exam in 2 weeks, complex topics', rank: 'high' },
  { id: 2, name: 'Linear Algebra',   score: 8, reason: 'Struggling with eigenvectors',     rank: 'high' },
  { id: 3, name: 'Algorithms',       score: 7, reason: 'Need more practice problems',      rank: 'med'  },
  { id: 4, name: 'Probability',      score: 6, reason: 'Good understanding, need revision', rank: 'med' },
  { id: 5, name: 'OOP / Java',       score: 4, reason: 'Comfortable, just need practice',  rank: 'low'  },
  { id: 6, name: 'Calculus',         score: 5, reason: 'Average, steady improvement',       rank: 'med'  },
];

// ── AI Timetable Versions ────────────────────────────────────
const AI_VERSIONS = [
  {
    id: 'balanced',
    icon: '⚖️',
    name: 'Balanced Energy',
    badge: 'Recommended',
    badgeClass: 'badge-green',
    studyHours: 5.5,
    sleepHours: 7.5,
    freeHours: 3,
    rationale: 'Distributes study sessions throughout the day with energy peaks in mind. Includes 20-min power naps after lunch and travel buffers. Prioritizes Data Structures and Linear Algebra in the morning when focus is highest.',
    preview: [
      [{ color: '#0A84FF', h: 1 }, { color: '#BF5AF2', h: 2 }, { color: '#FF9F0A', h: 0.5 }],
      [{ color: '#BF5AF2', h: 1.5 }, { color: '#0A84FF', h: 1 }, { color: '#FF9F0A', h: 0.5 }],
      [{ color: '#0A84FF', h: 1 }, { color: '#BF5AF2', h: 2 }, { color: '#34C759', h: 1 }],
      [{ color: '#1E3A5F', h: 0.5 }, { color: '#0A84FF', h: 1.5 }, { color: '#BF5AF2', h: 2 }],
      [{ color: '#BF5AF2', h: 2 }, { color: '#0A84FF', h: 1 }, { color: '#34C759', h: 1.5 }],
      [{ color: '#BF5AF2', h: 3 }, { color: '#34C759', h: 2 }],
      [{ color: '#34C759', h: 2 }, { color: '#BF5AF2', h: 1.5 }],
    ],
  },
  {
    id: 'intense',
    icon: '🔥',
    name: 'Intense Focus',
    badge: 'High Output',
    badgeClass: 'badge-blue',
    studyHours: 8,
    sleepHours: 7,
    freeHours: 1.5,
    rationale: 'Maximizes study time with longer uninterrupted blocks (3–4 hrs). Uses the Pomodoro technique at 90-min intervals. Best for exam prep weeks. Meals and travel are tightly optimized to reclaim an extra 2.5 hours.',
    preview: [
      [{ color: '#BF5AF2', h: 3 }, { color: '#0A84FF', h: 1.5 }],
      [{ color: '#0A84FF', h: 2 }, { color: '#BF5AF2', h: 2.5 }],
      [{ color: '#BF5AF2', h: 3 }, { color: '#0A84FF', h: 1 }],
      [{ color: '#0A84FF', h: 1.5 }, { color: '#BF5AF2', h: 3 }],
      [{ color: '#BF5AF2', h: 2.5 }, { color: '#0A84FF', h: 2 }],
      [{ color: '#BF5AF2', h: 4 }, { color: '#0A84FF', h: 1 }],
      [{ color: '#0A84FF', h: 2 }, { color: '#BF5AF2', h: 2 }],
    ],
  },
  {
    id: 'deepwork',
    icon: '🧠',
    name: 'Custom Deep Work',
    badge: 'Flow State',
    badgeClass: 'badge-purple',
    studyHours: 6.5,
    sleepHours: 8,
    freeHours: 2,
    rationale: 'Designed around your personal energy peaks (9–11am, 3–5pm). Protects 8h sleep. Zero social media during deep work windows. Includes 30-min "transition buffers" between different subjects to prevent context switching overhead.',
    preview: [
      [{ color: '#BF5AF2', h: 2 }, { color: '#0A84FF', h: 1 }, { color: '#34C759', h: 1 }],
      [{ color: '#0A84FF', h: 2 }, { color: '#BF5AF2', h: 1.5 }, { color: '#34C759', h: 0.5 }],
      [{ color: '#BF5AF2', h: 2 }, { color: '#0A84FF', h: 1.5 }, { color: '#34C759', h: 1 }],
      [{ color: '#34C759', h: 1 }, { color: '#BF5AF2', h: 2 }, { color: '#0A84FF', h: 1.5 }],
      [{ color: '#0A84FF', h: 2 }, { color: '#BF5AF2', h: 2 }, { color: '#34C759', h: 1 }],
      [{ color: '#BF5AF2', h: 2.5 }, { color: '#34C759', h: 2 }],
      [{ color: '#34C759', h: 2.5 }, { color: '#0A84FF', h: 1 }],
    ],
  },
];

// State
const appState = {
  currentWeekOffset: 0,
  selectedDay: null,
  selectedAIVersion: null,
  priorities: [...DEMO_PRIORITIES],
  events: [...DEMO_EVENTS],
  isRecording: false,
  calMode: 'baseline',  // 'baseline' | 'ai'
  theme: 'dark',
};
