import { ROOM_TYPE_DEFAULT_AMENITIES, RoomTypeEnum } from "@/constants/domain";
import type { IconName } from "@/constants/icons";
import type { Amenity, RoomType } from "@/types/room";

export const HERO = {
  title: "Slow days on the Galle coast",
  intro:
    "Coastal rooms, sunlit suites, and a private palm villa between frangipani gardens and the Indian Ocean. Xenia, our 24/7 AI concierge, checks live availability, shares real room photos, and reserves your stay in moments.",
  chatCta: "Chat with Xenia",
  roomsCta: "Explore stays",
  photoBadge: "9 stay tiers · Breakfast included · Direct beachfront",
  conciergePill: "Xenia AI Concierge · Live 24/7",
  highlights: [
    { value: "9 Tiers", label: "Rooms, suites & private villa", icon: "bed" as IconName },
    { value: "10 min", label: "Tuk-tuk to Galle Fort", icon: "lighthouse" as IconName },
    { value: "À la carte", label: "Terrace breakfast included", icon: "dining" as IconName },
    { value: "24 / 7", label: "Instant Xenia concierge", icon: "sparkles" as IconName },
  ],
} as const;

export const INQUIRY_BAR = {
  title: "Check live availability with Xenia",
  checkInLabel: "Check-in",
  checkOutLabel: "Check-out",
  roomLabel: "Room type",
  anyRoom: "Any room type",
  adultsLabel: "Adults",
  childrenLabel: "Children",
  submitCta: "Ask Xenia",
  hint: "Xenia confirms live availability, exact LKR rates, and sends a secure one-time Stripe payment link when you're ready.",
} as const;

export const GALLERY_SECTION = {
  eyebrow: "Around the hotel",
  title: "A look around",
  description: "The beach, the pool, the spa and the rooms, all within a few steps of each other.",
  regionLabel: "Photos of the hotel",
  previous: "Previous photo",
  next: "Next photo",
  expand: "View fullscreen photo",
  closeLightbox: "Close photo viewer",
  autoSlideMs: 5000,
} as const;

// Add a photo here (and put the file in public/images) and it joins the slider and lightbox.
export const GALLERY = [
  {
    src: "/images/hotel-front.jpg",
    caption: "Seafront Sanctuary",
    alt: "A white seafront hotel among palm trees above a sandy cove",
  },
  {
    src: "/images/hero-beach.jpg",
    caption: "Galle Headland & Bay",
    alt: "Palm trees on a red-earth headland above a turquoise sea",
  },
  {
    src: "/images/exp-pool.jpg",
    caption: "Palm-Shaded Pool",
    alt: "A swimming pool surrounded by palm trees",
  },
  {
    src: "/images/exp-spa.jpg",
    caption: "Coastal Spa Sanctuary",
    alt: "A massage bed prepared with towels and flowers",
  },
  {
    src: "/images/exp-dining.jpg",
    caption: "Dining by the Sea",
    alt: "A table set for a meal beside the ocean",
  },
  {
    src: "/images/room-luxury-suite.jpg",
    caption: "Beachfront Luxury Suite",
    alt: "Expansive Luxury Suite with vaulted timber ceiling, freestanding bath, and beachfront deck",
  },
  {
    src: "/images/room-villa.jpg",
    caption: "Private Palm Villa",
    alt: "Standalone whitewashed coastal Villa nestled in a tropical frangipani and palm garden",
  },
] as const;

export type RoomCategory = "room" | "suite" | "villa";

export type RoomFilterKey = "all" | "rooms" | "suites" | "couples" | "family" | "sea" | "garden";

export type RoomViewMode = "cards" | "compare";

export type RoomShowcaseItem = {
  id: string;
  name: RoomType;
  category: RoomCategory;
  featured?: boolean;
  badge: string;
  tagline: string;
  detail: string;
  fullDescription: string;
  bed: string;
  occupancy: string;
  maxGuests: number;
  view: "garden" | "sea";
  tags: readonly string[];
  amenities: readonly Amenity[];
  image: string;
  alt: string;
  prompt: string;
};

export const ROOMS_SECTION = {
  eyebrow: "Stay",
  title: "Rooms, suites & villa",
  description:
    "Every stay includes à la carte breakfast on the terrace, check-in from 2:00 pm, and check-out until 11:00 am. Ask Xenia for live LKR rates and room photos.",
  filterLabel: "Filter rooms by preference",
  viewModeLabel: "Choose accommodation layout",
  viewCards: "Cards",
  viewCompare: "Compare tiers",
  filters: [
    { value: "all" as RoomFilterKey, label: "All stays" },
    { value: "rooms" as RoomFilterKey, label: "Rooms" },
    { value: "suites" as RoomFilterKey, label: "Suites & Villa" },
    { value: "couples" as RoomFilterKey, label: "Couples (2)" },
    { value: "family" as RoomFilterKey, label: "Families (4)" },
    { value: "sea" as RoomFilterKey, label: "Sea view" },
    { value: "garden" as RoomFilterKey, label: "Garden view" },
  ],
  detailsCta: "Quick look",
  askXeniaCta: "Check rates",
  modalClose: "Close room details",
  modalPrev: "Previous stay",
  modalNext: "Next stay",
  modalAmenitiesHeading: "Signature features & included amenities",
  modalStayTimes: "Check-in from 2:00 pm · Check-out until 11:00 am",
  modalPolicyNote: "Free cancellation 30+ days before check-in. Prices quoted live in LKR by Xenia.",
  modalActionCta: "Ask Xenia for dates, photos & rates",
} as const;

export const ROOMS: readonly RoomShowcaseItem[] = [
  {
    id: "standard-room",
    name: RoomTypeEnum.STANDARD_ROOM,
    category: "room",
    badge: "Serene Retreat",
    tagline: "Palm-shaded garden terrace",
    detail: "Queen bed and a peaceful private terrace tucked among frangipani and coconut palms.",
    fullDescription:
      "Quietly set on the garden side of the hotel, our Standard Rooms offer airy coastal comfort and open onto a shaded private terrace ideal for slow mornings with Ceylon tea and tropical birdsong.",
    bed: "Queen bed",
    occupancy: "Sleeps 2",
    maxGuests: 2,
    view: "garden",
    tags: ["Queen bed", "Private terrace", "Garden view"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.STANDARD_ROOM],
    image: "/images/room-standard.jpg",
    alt: "Bright coastal Standard Room with a queen bed opening onto a palm garden terrace",
    prompt: "Hi Xenia, could you tell me about your Standard Rooms, show me photos, and share prices?",
  },
  {
    id: "deluxe-room",
    name: RoomTypeEnum.DELUXE_ROOM,
    category: "room",
    featured: true,
    badge: "Most Popular",
    tagline: "Elevated balcony overlooking the bay",
    detail: "King bed, rain shower, and a breezy coastal balcony with views across Thambili Bay.",
    fullDescription:
      "Wake to the sound of the Indian Ocean in our Deluxe Rooms. Designed for couples seeking ocean breezes, golden-hour balcony views, rain showers, and generous indoor comfort.",
    bed: "King bed",
    occupancy: "Sleeps 2",
    maxGuests: 2,
    view: "sea",
    tags: ["King bed", "Sea-view balcony", "Rain shower"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.DELUXE_ROOM],
    image: "/images/room-deluxe.jpg",
    alt: "Sunlit Deluxe Room with a king bed and open balcony doors overlooking the Indian Ocean",
    prompt: "Hi Xenia, could you tell me about your Deluxe Rooms, show me photos, and share prices?",
  },
  {
    id: "deluxe-suite",
    name: RoomTypeEnum.DELUXE_SUITE,
    category: "suite",
    badge: "Extra Space",
    tagline: "Coastal bedroom with sunlit living area",
    detail: "King bed, separate living area, soaking tub, and a wide balcony facing the sea.",
    fullDescription:
      "Our Deluxe Suites expand on coastal living with a dedicated living area alongside a plush king bedroom, bathtub, bathrobes, and soundproofed comfort between swims and sunset strolls.",
    bed: "King bed",
    occupancy: "Sleeps 2",
    maxGuests: 2,
    view: "sea",
    tags: ["Living area", "Bathtub & bathrobe", "Sea-view balcony"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.DELUXE_SUITE],
    image: "/images/room-deluxe-suite.jpg",
    alt: "Spacious Deluxe Suite with a king bed, sunlit rattan lounge area, and sea-facing balcony",
    prompt: "Hi Xenia, could you tell me about your Deluxe Suites, show me photos, and share prices?",
  },
  {
    id: "premium-room",
    name: RoomTypeEnum.PREMIUM_ROOM,
    category: "room",
    badge: "Elevated View",
    tagline: "Upper-floor panorama & soaking tub",
    detail: "Spacious upper-floor king room with soaking tub, coffee machine, and sweeping bay views.",
    fullDescription:
      "Perched on our upper level for unobstructed vistas of the Galle coastline, Premium Rooms pair warm timber interiors with a deep soaking bathtub, espresso coffee machine, minibar, and quiet soundproofing.",
    bed: "King bed",
    occupancy: "Sleeps 2",
    maxGuests: 2,
    view: "sea",
    tags: ["Soaking bathtub", "Coffee machine", "Minibar"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.PREMIUM_ROOM],
    image: "/images/room-premium.jpg",
    alt: "Upper-floor Premium Room with a king bed, freestanding bathtub, and panoramic coastal view",
    prompt: "Hi Xenia, could you tell me about your Premium Rooms, show me photos, and share prices?",
  },
  {
    id: "premium-suite",
    name: RoomTypeEnum.PREMIUM_SUITE,
    category: "suite",
    badge: "Sunset Salon",
    tagline: "Living salon & golden-hour terrace",
    detail: "Generous coastal suite with living salon, soaking tub, coffee machine, and sunset terrace.",
    fullDescription:
      "Designed for unhurried island stays, our Premium Suites offer a breezy living salon opening onto a wide private terrace, complete with Bluetooth audio, minibar, and space for an extra bed.",
    bed: "King bed",
    occupancy: "Sleeps 3",
    maxGuests: 3,
    view: "sea",
    tags: ["Living area", "Private terrace", "Coffee machine"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.PREMIUM_SUITE],
    image: "/images/room-premium-suite.jpg",
    alt: "Airy Premium Suite living salon with linen sofa and open terrace facing a golden-hour ocean",
    prompt: "Hi Xenia, could you tell me about your Premium Suites, show me photos, and share prices?",
  },
  {
    id: "luxury-room",
    name: RoomTypeEnum.LUXURY_ROOM,
    category: "room",
    badge: "Oceanfront",
    tagline: "Bespoke teak interiors & direct beach access",
    detail: "Refined oceanfront king room with crafted teak details, veranda, and beach access.",
    fullDescription:
      "Just steps from the shoreline, our Luxury Rooms showcase handcrafted Sri Lankan teak, flowing white linens, direct beach access, coffee machine, minibar, and wide louvered doors onto an oceanfront veranda.",
    bed: "King bed",
    occupancy: "Sleeps 2",
    maxGuests: 2,
    view: "sea",
    tags: ["Beach access", "Four-poster king", "Minibar & bathrobes"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.LUXURY_ROOM],
    image: "/images/room-luxury.jpg",
    alt: "Oceanfront Luxury Room with a four-poster teak king bed and open louvered veranda doors",
    prompt: "Hi Xenia, could you tell me about your Luxury Rooms, show me photos, and share prices?",
  },
  {
    id: "luxury-suite",
    name: RoomTypeEnum.LUXURY_SUITE,
    category: "suite",
    badge: "Indulgent Stay",
    tagline: "Beachfront suite, plunge pool & butler service",
    detail: "Grand suite with vaulted timber ceilings, private plunge pool, outdoor shower, and butler service.",
    fullDescription:
      "Our flagship beachfront suite blends indoor-outdoor island architecture with indulgent comfort—featuring a spacious living and dining area, private plunge pool, stone soaking tub, outdoor shower, direct beach access, and dedicated butler service.",
    bed: "King bed",
    occupancy: "Sleeps 4",
    maxGuests: 4,
    view: "sea",
    tags: ["Private plunge pool", "Butler service", "Beach access"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.LUXURY_SUITE],
    image: "/images/room-luxury-suite.jpg",
    alt: "Grand beachfront Luxury Suite with vaulted timber ceiling, soaking tub, and private deck over the bay",
    prompt: "Hi Xenia, could you tell me about your Luxury Suites, show me photos, and share prices?",
  },
  {
    id: "family-suite",
    name: RoomTypeEnum.FAMILY_SUITE,
    category: "suite",
    badge: "Best for Families",
    tagline: "Two connected rooms & family living lounge",
    detail: "Two connecting bedrooms plus living and dining space for up to four guests.",
    fullDescription:
      "Our spacious Family Suites pair two connecting bedrooms with a welcoming living and dining area, giving parents and children generous space to unwind together under one coastal roof.",
    bed: "King bed + 2 single beds",
    occupancy: "Sleeps 4",
    maxGuests: 4,
    view: "sea",
    tags: ["Connecting rooms", "Living & dining", "Sleeps 4"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.FAMILY_SUITE],
    image: "/images/room-suite.jpg",
    alt: "A bright hotel bedroom with a large bed",
    prompt: "Hi Xenia, could you tell me about the Family Suite for a family stay, show me photos, and share prices?",
  },
  {
    id: "villa",
    name: RoomTypeEnum.VILLA,
    category: "villa",
    featured: true,
    badge: "Private Sanctuary",
    tagline: "Standalone villa with plunge pool & private garden",
    detail: "Secluded tropical villa with private garden, plunge pool, kitchenette, and butler service.",
    fullDescription:
      "Tucked away in its own walled frangipani and palm garden steps from the cove, our standalone Villa offers complete privacy with a private plunge pool, outdoor shower, open-air living and dining veranda, kitchenette, beach access, and dedicated butler service.",
    bed: "King bed + 2 single beds",
    occupancy: "Sleeps 4",
    maxGuests: 4,
    view: "garden",
    tags: ["Private plunge pool", "Private garden", "Butler service"],
    amenities: ROOM_TYPE_DEFAULT_AMENITIES[RoomTypeEnum.VILLA],
    image: "/images/room-villa.jpg",
    alt: "Private whitewashed tropical coastal Villa surrounded by palms with an open-air veranda and courtyard",
    prompt: "Hi Xenia, could you tell me about your Villa, show me photos, and share prices?",
  },
];

export type MealKey = "breakfast" | "lunch" | "dinner";

export type MenuHighlightDish = {
  name: string;
  course: string;
  priceLKR: number;
  description: string;
  labels: readonly string[];
};

export type MealShowcase = {
  key: MealKey;
  label: string;
  served: string;
  prep: string;
  note: string;
  dishes: readonly MenuHighlightDish[];
};

export const DINING_SECTION = {
  eyebrow: "À la carte dining",
  title: "Fresh coastal plates, never a buffet",
  description:
    "Every dish is cooked to order from our à la carte menu—enjoyed at our seafront terrace or delivered straight to your room during your stay.",
  image: "/images/exp-dining.jpg",
  imageAlt: "A table set for a meal beside the ocean",
  imageBadge: "Restaurant & Room Service",
  mealTabsLabel: "Preview à la carte menu by meal",
  menuCta: "Ask Xenia for the full PDF menu",
  menuPrompt: "Hi Xenia, could you send me the à la carte menu PDF?",
  meals: [
    {
      key: "breakfast",
      label: "Breakfast",
      served: "7:00 am – 10:30 am",
      prep: "20–30 min prep",
      note: "Included on the terrace with every room. Sri Lankan classics and crisp bakery favourites.",
      dishes: [
        {
          name: "String hoppers with dhal and sambol",
          course: "Main",
          priceLKR: 1400,
          description: "Steamed rice-flour noodles, yellow dhal curry and coconut sambol.",
          labels: ["vegan", "gluten-free"],
        },
        {
          name: "Egg hoppers (2)",
          course: "Main",
          priceLKR: 1200,
          description: "Crisp bowl-shaped hoppers with a soft egg, served with lunu miris.",
          labels: ["vegetarian", "spicy", "gluten-free"],
        },
        {
          name: "Pol roti and chicken curry",
          course: "Main",
          priceLKR: 1600,
          description: "Coconut flatbreads with a mild home-style chicken curry.",
          labels: [],
        },
        {
          name: "Eggs Benedict",
          course: "Main",
          priceLKR: 2300,
          description: "Poached eggs and ham on a toasted muffin with hollandaise.",
          labels: [],
        },
      ],
    },
    {
      key: "lunch",
      label: "Lunch",
      served: "12:00 pm – 3:30 pm",
      prep: "30–40 min prep",
      note: "Bright coastal salads, home-style rice and curry, and island comfort plates by the sea.",
      dishes: [
        {
          name: "Prawn salad",
          course: "Starter",
          priceLKR: 2400,
          description: "Grilled prawns, mango, cucumber and lime dressing.",
          labels: ["seafood", "gluten-free"],
        },
        {
          name: "Coconut and lentil soup",
          course: "Starter",
          priceLKR: 1300,
          description: "Red lentils simmered with coconut milk and curry leaf.",
          labels: ["vegan", "gluten-free"],
        },
        {
          name: "Rice and curry",
          course: "Main",
          priceLKR: 2800,
          description: "Rice with chicken, fish or vegetable curry, dhal, two sides, papadam and sambol.",
          labels: ["spicy", "gluten-free"],
        },
        {
          name: "Lamprais",
          course: "Main",
          priceLKR: 3000,
          description: "Rice baked in a banana leaf with meat curry, frikkadel, eggplant moju and sambol.",
          labels: ["spicy"],
        },
      ],
    },
    {
      key: "dinner",
      label: "Dinner",
      served: "6:30 pm – 10:00 pm",
      prep: "35–45 min prep",
      note: "Candlelit coastal dining featuring Jaffna mud crab, slow-cooked curries, and fresh catch.",
      dishes: [
        {
          name: "Crab cakes",
          course: "Starter",
          priceLKR: 2900,
          description: "Pan-fried crab cakes with lime mayonnaise and herb salad.",
          labels: ["seafood"],
        },
        {
          name: "Devilled cashew nuts",
          course: "Starter",
          priceLKR: 1600,
          description: "Wok-tossed cashews with peppers and onion in a sweet-hot sauce.",
          labels: ["vegan", "spicy"],
        },
        {
          name: "Jaffna crab curry",
          course: "Main",
          priceLKR: 6200,
          description: "Whole mud crab in a roasted-spice curry, served with rice.",
          labels: ["spicy", "seafood", "gluten-free"],
        },
        {
          name: "Black pork curry",
          course: "Main",
          priceLKR: 3600,
          description: "Slow-cooked pork in dark roasted spices, with yellow rice and sambol.",
          labels: ["spicy", "gluten-free"],
        },
      ],
    },
  ] as readonly MealShowcase[],
} as const;

export const CONCIERGE_SECTION = {
  eyebrow: "Meet Xenia, our AI concierge",
  title: "What Xenia can do for you",
  subtitle: "Instant answers, live room availability, secure Stripe checkout links, and in-stay dining orders—available any hour.",
  quickPromptsLabel: "Try asking Xenia:",
  quickPrompts: [
    "Which rooms are free next weekend for 2 adults and no children?",
    "Show me photos of the Deluxe Room",
    "Send me the dinner menu PDF",
    "What is your cancellation and refund policy?",
  ],
  chatCta: "Chat with Xenia",
} as const;

export const CONCIERGE: ReadonlyArray<{ title: string; text: string; icon: IconName }> = [
  {
    title: "Live availability & booking",
    text: "Share your dates and party size. Xenia checks live nights, reads back every detail, and holds your room with a secure Stripe link.",
    icon: "calendarCheck",
  },
  {
    title: "Exact LKR stay pricing",
    text: "See nightly rates and full stay totals in Sri Lankan rupees, plus real photos of every available room before you decide.",
    icon: "priceTag",
  },
  {
    title: "Transparent cancellations",
    text: "Quote your exact refund amount under our policy and cancel directly in chat with automatic card refunds if plans change.",
    icon: "clipboard",
  },
  {
    title: "In-stay dining orders",
    text: "Browse the à la carte PDF menu and send custom dish orders to the kitchen for room delivery or restaurant service.",
    icon: "dining",
  },
  {
    title: "Personal preferences",
    text: "Mention a dietary need, arrival time, or special occasion—Xenia remembers it for your stay and alerts our human team when needed.",
    icon: "bell",
  },
  {
    title: "Local tips & hotel guide",
    text: "Check-in times, expressway transfers from Colombo airport, Galle Fort walks, whale watching, and spa details answered immediately.",
    icon: "pin",
  },
];

export type ExperienceCategory = "all" | "wellness" | "ocean" | "culture";

export type ExperienceItem = {
  id: string;
  title: string;
  category: Exclude<ExperienceCategory, "all">;
  categoryLabel: string;
  timing: string;
  text: string;
  icon: IconName;
  image: string;
  alt: string;
  prompt: string;
};

export const EXPERIENCES_SECTION = {
  eyebrow: "During your stay",
  title: "More than a room",
  description: "Slow coastal mornings, ocean excursions, and Galle heritage—ask Xenia to help plan any of these.",
  filterLabel: "Filter experiences by category",
  filters: [
    { value: "all" as ExperienceCategory, label: "All experiences" },
    { value: "wellness" as ExperienceCategory, label: "Wellness & leisure" },
    { value: "ocean" as ExperienceCategory, label: "Ocean & coast" },
    { value: "culture" as ExperienceCategory, label: "Culture & culinary" },
  ],
  askCta: "Ask Xenia",
} as const;

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: "dining",
    title: "Seafront dining",
    category: "culture",
    categoryLabel: "Culinary",
    timing: "7:00 am – 10:00 pm",
    text: "À la carte breakfast on the terrace with every room, followed by fresh Sri Lankan and coastal plates by the sea.",
    icon: "dining",
    image: "/images/exp-dining.jpg",
    alt: "A table set for a meal beside the ocean",
    prompt: "Hi Xenia, tell me about dining at Thambili Bay and send me the menu.",
  },
  {
    id: "spa",
    title: "Coastal spa",
    category: "wellness",
    categoryLabel: "Wellness",
    timing: "Private treatment sanctuary",
    text: "Restorative massages and herbal treatments in a serene coastal spa sanctuary after a day in the sun.",
    icon: "spa",
    image: "/images/exp-spa.jpg",
    alt: "A massage bed prepared with towels and flowers",
    prompt: "Hi Xenia, what treatments are available at the spa?",
  },
  {
    id: "pool",
    title: "Palm-shaded pool",
    category: "wellness",
    categoryLabel: "Leisure",
    timing: "Steps from the sand",
    text: "A tranquil freshwater pool framed by coconut palms, cushioned loungers, and cool shade just steps from the cove.",
    icon: "pool",
    image: "/images/exp-pool.jpg",
    alt: "A swimming pool surrounded by palm trees",
    prompt: "Hi Xenia, tell me about the swimming pool at the hotel.",
  },
  {
    id: "boat",
    title: "Coastal boat rides",
    category: "ocean",
    categoryLabel: "Ocean",
    timing: "Morning & sunset",
    text: "Calm morning and golden-hour boat rides tracing the southern shoreline directly from the bay in front of the hotel.",
    icon: "boat",
    image: "/images/exp-boat.jpg",
    alt: "A boat gliding across clear coastal water",
    prompt: "Hi Xenia, how can we arrange a morning or sunset boat ride?",
  },
  {
    id: "whale",
    title: "Whale watching",
    category: "ocean",
    categoryLabel: "Ocean",
    timing: "Early morning · Seasonal",
    text: "Early excursions out into deeper waters in season for a chance to spot blue whales and spinner dolphins.",
    icon: "whale",
    image: "/images/exp-whale.jpg",
    alt: "A whale tail rising above the deep blue Indian Ocean",
    prompt: "Hi Xenia, tell me about whale watching trips during our stay.",
  },
  {
    id: "fort",
    title: "Galle Fort walk",
    category: "culture",
    categoryLabel: "Heritage",
    timing: "10 min by tuk-tuk",
    text: "A guided stroll across the historic Dutch ramparts, iconic lighthouse, and cobbled lanes lined with cafés and galleries.",
    icon: "lighthouse",
    image: "/images/exp-fort.jpg",
    alt: "Historic lighthouse and coastal ramparts of Galle Fort",
    prompt: "Hi Xenia, can you tell me about the guided Galle Fort walk?",
  },
  {
    id: "surf",
    title: "Surf lessons",
    category: "ocean",
    categoryLabel: "Ocean",
    timing: "Beginner friendly",
    text: "Unhurried lessons for first-time and improver surfers on the gentle nearby beach breaks, with boards provided.",
    icon: "surf",
    image: "/images/exp-surf.jpg",
    alt: "Surfboards ready along a warm tropical sandy shore",
    prompt: "Hi Xenia, how do beginner surf lessons work near the hotel?",
  },
  {
    id: "cooking",
    title: "Sri Lankan cooking class",
    category: "culture",
    categoryLabel: "Culinary",
    timing: "Cook & enjoy for lunch",
    text: "Step into our kitchen to roast spices and prepare a traditional Sri Lankan rice and curry, then enjoy it for lunch.",
    icon: "cooking",
    image: "/images/exp-cooking.jpg",
    alt: "Colourful Sri Lankan curries and spices freshly prepared",
    prompt: "Hi Xenia, tell me more about the Sri Lankan cooking class.",
  },
];

export const CANCELLATION_POLICY = {
  title: "Clear, fair cancellation & refund policy",
  subtitle: "Paid bookings are refunded automatically back to your original card in 5–10 business days.",
  unpaidNote: "Reservations not paid within the 30-minute checkout window cancel automatically with nothing charged.",
  tiers: [
    { window: "30+ days before check-in", refund: "100% refund", note: "Full refund, 0% deducted" },
    { window: "21 – 29 days before", refund: "90% refund", note: "10% deducted" },
    { window: "14 – 20 days before", refund: "75% refund", note: "25% deducted" },
    { window: "7 – 13 days before", refund: "50% refund", note: "50% deducted" },
    { window: "Within 7 days of check-in", refund: "25% refund", note: "75% deducted" },
  ],
} as const;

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
  { place: "Galle Fort", time: "10 min", how: "by tuk-tuk" },
  { place: "Galle railway station", time: "15 min", how: "by car" },
  { place: "Colombo airport", time: "~2 hrs", how: "via the Southern Expressway" },
] as const;

export const FOOTER = {
  contactTitle: "Contact",
  exploreTitle: "Explore",
  copyright: "© 2026 Thambili Bay. All rights reserved.",
  disclaimer:
    "Thambili Bay is a fictional hotel. This site is a portfolio demo, so please don't enter real personal details. Photos from Unsplash.",
} as const;
