import { formatCurrency } from "@/utils/format";

export const DINING_TEXT = {
  empty: "No dining requests yet.",
  emptyFilter: "No dining requests match your current filter.",
  filterLabel: "Filter by status",
  searchPlaceholder: "Search ref, guest, room, or dish…",
  searchLabel: "Search dining requests",
  statTotal: "Total requests",
  statNew: "Waiting to serve",
  statServed: "Served orders",
  statRoomService: "Room deliveries",
  dishCount: (count: number) => `${count} ${count === 1 ? "dish" : "dishes"}`,
  all: "All",
  statuses: {
    requested: "New",
    served: "Served",
    cancelled: "Cancelled",
  } as Record<string, string>,
  meals: {
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
  } as Record<string, string>,
  courses: {
    starter: "Starter",
    main: "Main course",
    side: "Side",
    dessert: "Dessert",
    drink: "Drink",
  } as Record<string, string>,
  placed: (when: string) => `Placed ${when}`,
  room: (number: string) => `To room ${number}`,
  restaurant: "At the restaurant",
  forRoom: (number: string) => `Room ${number}`,
  specialRequest: "Special request",
  total: formatCurrency,
  booking: (reference: string) => `Booking ${reference}`,
} as const;
