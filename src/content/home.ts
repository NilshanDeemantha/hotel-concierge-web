import type { IconName } from "@/constants/icons";

export const HERO = {
  title: "Slow days on the Galle coast",
  intro:
    "Eighteen rooms between the palms and the sea. Xenia, our AI concierge, answers questions, checks rooms and books your stay, at any hour.",
  chatCta: "Chat with Xenia",
  roomsCta: "See the rooms",
} as const;

export const GALLERY_SECTION = {
  eyebrow: "Around the hotel",
  title: "A look around",
  description: "The beach, the pool, the spa and the rooms, all within a few steps of each other.",
  regionLabel: "Photos of the hotel",
  previous: "Previous photo",
  next: "Next photo",
  autoSlideMs: 4000,
} as const;

// Add a photo here (and put the file in public/images) and it joins the slider.
export const GALLERY = [
  { src: "/images/hotel-front.jpg", alt: "A white seafront hotel among palm trees above a sandy cove" },
  { src: "/images/hero-beach.jpg", alt: "Palm trees on a red-earth headland above a turquoise sea" },
  { src: "/images/exp-pool.jpg", alt: "A swimming pool surrounded by palm trees" },
  { src: "/images/exp-spa.jpg", alt: "A massage bed prepared with towels and flowers" },
  { src: "/images/exp-dining.jpg", alt: "A table set for a meal beside the ocean" },
  { src: "/images/room-seaview.jpg", alt: "Open balcony doors looking out over the sea" },
  { src: "/images/room-garden.jpg", alt: "White tables and chairs on a terrace in a tropical garden" },
] as const;

export const ROOMS_SECTION = {
  eyebrow: "Stay",
  title: "Three kinds of room",
  description: "Every room comes with breakfast. Ask Xenia for prices for your dates.",
} as const;

export const ROOMS = [
  {
    name: "Garden Room",
    detail: "Queen bed and a private terrace among the palms.",
    tags: ["Sleeps 2", "Terrace", "Breakfast"],
    image: "/images/room-garden.jpg",
    alt: "White tables and chairs on a terrace in a tropical garden",
  },
  {
    name: "Sea View Deluxe",
    detail: "King bed and a balcony that looks over the bay.",
    tags: ["Sleeps 2", "Balcony", "Breakfast"],
    image: "/images/room-seaview.jpg",
    alt: "Open balcony doors looking out over the sea",
  },
  {
    name: "Family Suite",
    detail: "Two connected rooms with space for the whole family.",
    tags: ["Sleeps 4", "Two rooms", "Breakfast"],
    image: "/images/room-suite.jpg",
    alt: "A bright hotel bedroom with a large bed",
  },
] as const;

export const CONCIERGE_SECTION = {
  eyebrow: "Meet Xenia, our AI concierge",
  title: "What Xenia can do for you",
  chatCta: "Chat with Xenia",
} as const;

export const CONCIERGE: ReadonlyArray<{ title: string; text: string; icon: IconName }> = [
  {
    title: "Check rooms and book",
    text: "Tell her your dates. She shows what is free, and nothing is booked until you tap Confirm.",
    icon: "calendarCheck",
  },
  {
    title: "Prices for your dates",
    text: "Ask what a room costs for the nights you have in mind and get the total for the stay.",
    icon: "priceTag",
  },
  {
    title: "Manage your booking",
    text: "Look up a booking with its reference and email, or cancel it if your plans change.",
    icon: "clipboard",
  },
  {
    title: "Help during your stay",
    text: "Order room service, ask for housekeeping or report a problem in your room, without calling the desk.",
    icon: "bell",
  },
  {
    title: "Dining, spa and activities",
    text: "Ask about the restaurant, the spa, the pool, boat rides and anything else there is to do.",
    icon: "dining",
  },
  {
    title: "Getting here and hotel rules",
    text: "Directions, check-in and check-out times, and the hotel's policies, answered straight away.",
    icon: "pin",
  },
];

export const EXPERIENCES_SECTION = {
  eyebrow: "During your stay",
  title: "More than a room",
  description: "Ask Xenia for times, prices and how to join any of these.",
} as const;

export const EXPERIENCES: ReadonlyArray<{ id: string; title: string; text: string; icon: IconName }> = [
  {
    id: "dining",
    title: "Dining",
    text: "Breakfast on the terrace comes with every room. Lunch and dinner are served by the sea.",
    icon: "dining",
  },
  {
    id: "spa",
    title: "Spa",
    text: "Massages and treatments in a quiet garden room, for slowing down after the beach.",
    icon: "spa",
  },
  {
    id: "pool",
    title: "Pool",
    text: "A pool among the palms with loungers and shade, a few steps from the sand.",
    icon: "pool",
  },
  {
    id: "boat",
    title: "Boat rides",
    text: "Morning and sunset rides along the coast, leaving from the bay in front of the hotel.",
    icon: "boat",
  },
  {
    id: "whale",
    title: "Whale watching",
    text: "Early trips out to sea in season, with a chance to see whales and dolphins.",
    icon: "whale",
  },
  {
    id: "fort",
    title: "Galle Fort walk",
    text: "A guided walk through the old fort: ramparts, the lighthouse and narrow streets of cafes.",
    icon: "lighthouse",
  },
  {
    id: "surf",
    title: "Surf lessons",
    text: "Lessons for beginners on the gentle breaks nearby, with boards provided.",
    icon: "surf",
  },
  {
    id: "cooking",
    title: "Cooking class",
    text: "Learn to cook a Sri Lankan rice and curry with our kitchen team, then eat it for lunch.",
    icon: "cooking",
  },
];

export const CONTACT_SECTION = {
  eyebrow: "Find us",
  title: "Visit Thambili Bay",
  description: "On the Galle coast, a short ride from the fort. Ask Xenia for directions at any hour.",
  addressLabel: "Address",
  phoneLabel: "Phone",
  emailLabel: "Email",
  timesLabel: "Times",
  checkInLabel: "Check-in",
  checkOutLabel: "Check-out",
  receptionLabel: "Reception",
  directionsCta: "Open in Maps",
  gettingHereTitle: "Getting here",
  demoNote: "Demo details: this hotel is fictional, so the phone number and email are placeholders.",
} as const;

export const GETTING_HERE = [
  { place: "Galle Fort", how: "10 minutes by tuk-tuk" },
  { place: "Galle railway station", how: "15 minutes by car" },
  { place: "Colombo airport", how: "About 2 hours by the Southern Expressway" },
] as const;

export const FOOTER = {
  contactTitle: "Contact",
  copyright: "© 2026 Thambili Bay. All rights reserved.",
  disclaimer:
    "Thambili Bay is a fictional hotel. This site is a portfolio demo, so please don't enter real personal details. Photos from Unsplash.",
} as const;
