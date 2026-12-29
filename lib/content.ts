// All the text, images and links on the landing page live here.

const CLOUD = "https://res.cloudinary.com/dxfhxtp0c";
const image = (id: string) => `${CLOUD}/image/upload/${id}`;
const video = (id: string) => `${CLOUD}/video/upload/${id}`;

// The Cloudinary logo (logo_l4s6kn) cropped to the mark, with its black
// background made transparent so it can sit on the hero video.
export const LOGO = {
  src: "/logo.webp",
  width: 452,
  height: 440,
};

// TODO: replace with the real store listing URLs once the apps are published.
export const STORE_LINKS = {
  googlePlay: "https://play.google.com/store/apps",
  appStore: "https://www.apple.com/app-store/",
};

export const NAV_ITEMS = [
  { label: "Why us", href: "#why-us" },
  { label: "Services", href: "#services" },
  { label: "Cities", href: "#cities" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact us", href: "#contact" },
];

export const HERO_VIDEOS = [
  video("v1798522409/hero-video-1_kuogp2.mp4"),
  video("v1798522414/hero-video-2_bnivlw.mp4"),
  video("v1798522415/hero-video-3_pp76md.mp4"),
  video("v1798522413/hero-video-4_fyimcp.mp4"),
];

export type Service = {
  name: string;
  description: string;
  image: string;
};

export const SERVICES: Service[] = [
  {
    name: "Caretaker",
    description:
      "Living in another city? We look after your parents at home and take them to hospital visits and checkups.",
    image: image("v1798549820/care-taker_jciyzd.png"),
  },
  {
    name: "Babysitter",
    description:
      "Both of you work? A patient, attentive sitter keeps your child safe, fed and busy until you are home.",
    image: image("v1798549814/babysitter_juupiq.png"),
  },
  {
    name: "Maid",
    description:
      "Sweeping, mopping, dusting, dishes and laundry, done daily or only on the days you need it.",
    image: image("v1798549830/maid_fzaolq.png"),
  },
  {
    name: "Electrician",
    description:
      "Fans, lights, switchboards, wiring and inverter faults, fixed safely by someone who knows the job.",
    image: image("v1798549833/electrician_l7h4nt.png"),
  },
  {
    name: "Chef",
    description:
      "Home-style meals cooked in your own kitchen, every day or for a family get-together.",
    image: image("v1798549832/chef_tnifll.png"),
  },
  {
    name: "Plumber",
    description:
      "Leaking taps, blocked drains, tanks, geysers and bathroom fittings, repaired or installed.",
    image: image("v1798549830/plumber_owsdb4.png"),
  },
  {
    name: "Driver",
    description:
      "An experienced driver for your own car: office runs, school drops, hospital trips or a full day out.",
    image: image("v1798549828/driver_m6al1t.png"),
  },
  {
    name: "Deep cleaning",
    description:
      "A top-to-bottom clean of floors, kitchen and bathrooms before a festival, a move or a party.",
    image: video("so_1/v1798522413/hero-video-4_fyimcp.jpg"),
  },
  {
    name: "Errands and pickups",
    description:
      "Groceries, medicines and parcels collected and brought to your door, or to your parents' door.",
    image: video("so_1/v1798522414/hero-video-2_bnivlw.jpg"),
  },
];

export const MORE_SERVICES = [
  "Carpenter",
  "Painter",
  "AC and appliance repair",
  "Gardener",
  "Pest control",
  "Patient attendant",
];

export const ALL_SERVICE_NAMES = [
  ...SERVICES.map((service) => service.name),
  ...MORE_SERVICES,
];

export const CITY_REGIONS = [
  {
    region: "Delhi NCR",
    cities: ["Delhi", "Noida", "Gurgaon", "Ghaziabad", "Faridabad"],
  },
  {
    region: "North and Central",
    cities: ["Lucknow", "Jaipur", "Chandigarh", "Indore", "Bhopal"],
  },
  {
    region: "West",
    cities: ["Mumbai", "Pune", "Ahmedabad", "Surat", "Nagpur"],
  },
  {
    region: "South and East",
    cities: ["Bengaluru", "Hyderabad", "Chennai", "Kochi", "Kolkata"],
  },
];

export const ALL_CITIES = CITY_REGIONS.flatMap((group) => group.cities);

export type Testimonial = {
  name: string;
  city: string;
  service: string;
  rating: number;
  review: string;
  /** Customer photo URL. Initials are shown until one is added. */
  photo?: string;
};

// TODO: SAMPLE reviews for layout only. Replace with real customer reviews
// (and photos) before the site goes live.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ritu Sharma",
    city: "Bengaluru",
    service: "Caretaker",
    rating: 5,
    review:
      "My parents live in Lucknow and I am in Bengaluru. Their caretaker takes Papa for his checkups and calls me from the hospital.",
  },
  {
    name: "Arjun Mehta",
    city: "Gurgaon",
    service: "Babysitter",
    rating: 5,
    review:
      "We both work full time. Our daughter now asks when her didi is coming, which tells you everything.",
  },
  {
    name: "Sana Khan",
    city: "Mumbai",
    service: "Maid",
    rating: 4.5,
    review:
      "I took the subscription so I don't have to rebook every week. Same person, same time, and the house stays clean.",
  },
  {
    name: "Vikram Reddy",
    city: "Hyderabad",
    service: "Electrician",
    rating: 5,
    review:
      "Half the flat had no power. He found the fault, explained it, and I paid only for the hours he worked.",
  },
  {
    name: "Neha Kulkarni",
    city: "Pune",
    service: "Chef",
    rating: 4.5,
    review:
      "Booked for my mother's birthday, twelve people at home. The food was excellent and the kitchen was left spotless.",
  },
];

export const FAQS = [
  {
    question: "How do you verify the people you send?",
    answer:
      "Everyone goes through a background verification before their first booking. We only send people who have cleared it and who have experience in the work you are booking them for.",
  },
  {
    question: "Can I book someone for just a few hours?",
    answer:
      "Yes. You can book on an hourly basis for any service, so a two-hour job is booked as two hours.",
  },
  {
    question: "How does the subscription work?",
    answer:
      "Choose a service and how often you need it, for example a maid every morning or a caretaker on weekdays. The visits then repeat on that schedule without you booking each one.",
  },
  {
    question: "Can I book for my parents in another city?",
    answer:
      "Yes. Enter their address and city when you book. A caretaker can help them at home and go with them to hospital visits and checkups.",
  },
  {
    question: "Which cities do you serve?",
    answer:
      "Delhi NCR, Bengaluru, Hyderabad, Chennai, Mumbai, Pune, Lucknow and other large cities. The full list is in the Cities section. If yours is missing, send us a message.",
  },
  {
    question: "How do I make a booking?",
    answer:
      "Book in the huisgo app, or press Book now on any service here and send us your details through the contact form.",
  },
];
