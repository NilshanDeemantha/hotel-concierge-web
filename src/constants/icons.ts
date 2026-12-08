/**
 * Centralized 24x24 stroke-based SVG icon path definitions.
 * Keeps vector paths out of components and content objects.
 */
export const ICON_PATHS = {
  arrowLeft: ["M19 12H5M11 6l-6 6 6 6"],
  arrowRight: ["M5 12h14M13 6l6 6-6 6"],
  chevronLeft: ["M15 6l-6 6 6 6"],
  chevronRight: ["M9 6l6 6-6 6"],
  close: ["M6 6l12 12M18 6L6 18"],
  menu: ["M4 7h16M4 12h16M4 17h16"],
  chat: ["M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"],
  document: ["M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z", "M14 3v5h5M9 13h6M9 17h6"],
  pin: ["M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"],
  phone: ["M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"],
  email: ["M3 6h18v12H3zM3 7l9 6 9-6"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2"],
  calendarCheck: [
    "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM3 10h18M8 3v4M16 3v4M8.5 15.5l2.3 2.3 4.7-4.7",
  ],
  priceTag: ["M3 12V4h8l10 10-8 8zM7.5 8.5h.01"],
  clipboard: [
    "M9 4h6v3H9zM7 5.5H5.5A1.5 1.5 0 0 0 4 7v12.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V7a1.5 1.5 0 0 0-1.5-1.5H17M8 12h8M8 16h5",
  ],
  bell: ["M4 18h16M5 18a7 7 0 0 1 14 0M12 8V6M10 6h4"],
  dining: ["M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 2-3 4.5-3 8h3zM17 11v10"],
  spa: ["M12 20c-3-1-5-4-5-8 3 0 5 2 5 4 0-2 2-4 5-4 0 4-2 7-5 8zM12 4c2 2 3 4 3 7M12 4c-2 2-3 4-3 7"],
  pool: [
    "M8 14V5a2 2 0 0 1 4 0M14 14V5a2 2 0 0 1 4 0M8 9h6M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5S16 18 18 18s2-1.5 4-1.5M2 22c2 0 2-1.5 4-1.5S8 22 10 22s2-1.5 4-1.5S16 22 18 22s2-1.5 4-1.5",
  ],
  boat: ["M4 16h16l-2.5 4h-11zM12 3v13M12 4c3 2 5 5 5 9h-5M12 7c-2 1.5-3.5 3.5-4 6h4"],
  whale: ["M2 14c0-4 4-7 9-7s8 3 9 6l2-3v8l-2-3c-1 3-4 5-9 5s-9-2-9-6zM7 12h.01M9 7c0-2 1-3 2-4M9 7c0-2-1-3-2-4"],
  lighthouse: ["M9 21l1.5-13h3L15 21zM10 8l2-4 2 4M5 21h14M12 4V2M8 3L6 2M16 3l2-1"],
  surf: ["M3 19c4 0 6-2 6-6 0-3-2-5-5-6 6-2 13 2 13 9 0 2-1 3-3 3H3z"],
  cooking: ["M7 11a4 4 0 1 1 2-7 4 4 0 0 1 6 0 4 4 0 1 1 2 7v8H7zM7 16h10"],
} as const;

export type IconName = keyof typeof ICON_PATHS;
