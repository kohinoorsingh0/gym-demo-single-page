// ============================================================
// IRONFIT — content for the Single Page demo (repo 1 of 4).
// Every value below is from the Figma spec — never invent.
// ============================================================

export type Billing = "monthly" | "quarterly" | "yearly";

export const billingLabels: Record<Billing, string> = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  yearly: "Yearly",
};

export interface Plan {
  name: string;
  tag?: string;
  popular?: boolean;
  prices: Record<Billing, { amount: number; per: string }>;
  features: string[];
}

export const plans: Plan[] = [
  {
    name: "Basic",
    prices: {
      monthly: { amount: 1499, per: "/month" },
      quarterly: { amount: 3999, per: "/quarter" },
      yearly: { amount: 13999, per: "/year" },
    },
    features: [
      "Gym floor access",
      "Locker & shower access",
      "1 group class/week",
      "Fitness assessment",
    ],
  },
  {
    name: "Pro",
    tag: "MOST POPULAR",
    popular: true,
    prices: {
      monthly: { amount: 2499, per: "/month" },
      quarterly: { amount: 6699, per: "/quarter" },
      yearly: { amount: 22999, per: "/year" },
    },
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "Diet plan included",
      "Ladies' batch access",
      "Monthly progress review",
    ],
  },
  {
    name: "Premium",
    prices: {
      monthly: { amount: 4499, per: "/month" },
      quarterly: { amount: 11999, per: "/quarter" },
      yearly: { amount: 41999, per: "/year" },
    },
    features: [
      "Everything in Pro",
      "Personal training (8 sessions/month)",
      "Custom diet + supplements",
      "Priority support",
      "Guest passes (2/month)",
    ],
  },
];

/** Compare table rows: "—" means the plan does not include it. */
export const compareRows: { label: string; values: [string, string, string] }[] = [
  { label: "Gym floor access", values: ["✓", "✓", "✓"] },
  { label: "Group classes", values: ["—", "Unlimited", "Unlimited"] },
  { label: "Diet plan", values: ["—", "✓", "✓"] },
  { label: "Personal training", values: ["—", "—", "8 sessions"] },
  { label: "Ladies' batch access", values: ["—", "✓", "✓"] },
  { label: "Guest passes", values: ["—", "—", "2 per month"] },
];

export interface Program {
  name: string;
  category: string;
  duration: string;
  intensity: number;
  coach: string;
  batch: string;
  fromPrice: string;
  image: string;
  detail: string;
}

export const programs: Program[] = [
  {
    name: "Strength Training",
    category: "Strength",
    duration: "60 min",
    intensity: 80,
    coach: "Arjun Malik",
    batch: "Mon–Sat 6:00 AM",
    fromPrice: "₹1,499/mo",
    image: "/images/program-0.webp",
    detail:
      "Build raw strength with progressive barbell, dumbbell and machine training. Coached sets, safe technique and a plan that grows with you.",
  },
  {
    name: "Cardio Blast",
    category: "Cardio",
    duration: "45 min",
    intensity: 70,
    coach: "Priya Nair",
    batch: "Mon–Fri 7:00 AM",
    fromPrice: "₹1,499/mo",
    image: "/images/program-1.webp",
    detail:
      "High-energy cardio sessions that burn calories, build stamina and keep your heart strong — with music and a coach pushing you on.",
  },
  {
    name: "Yoga & Mobility",
    category: "Mind & Body",
    duration: "60 min",
    intensity: 40,
    coach: "Neha Sharma",
    batch: "Mon–Sat 7:30 AM",
    fromPrice: "₹1,499/mo",
    image: "/images/program-2.webp",
    detail:
      "Breathe, stretch and move better. Yoga and mobility work that builds flexibility, balance and calm strength for every body.",
  },
  {
    name: "Zumba Fitness",
    category: "Cardio",
    duration: "50 min",
    intensity: 65,
    coach: "Simran Kaur",
    batch: "Tue / Thu / Sat 6:30 PM",
    fromPrice: "₹1,499/mo",
    image: "/images/program-3.webp",
    detail:
      "Dance your way fitter. Zumba classes that feel like a party — great music, simple moves and a serious calorie burn.",
  },
  {
    name: "CrossFit",
    category: "Strength",
    duration: "60 min",
    intensity: 90,
    coach: "Rohit Kumar",
    batch: "Mon / Wed / Fri 6:30 PM",
    fromPrice: "₹2,499/mo",
    image: "/images/program-4.webp",
    detail:
      "Functional training at full intensity. Varied daily workouts, coached technique and a community that never lets you quit.",
  },
  {
    name: "Personal Training",
    category: "Personal",
    duration: "60 min",
    intensity: 85,
    coach: "Arjun Malik",
    batch: "Flexible",
    fromPrice: "₹4,499/mo",
    image: "/images/program-5.webp",
    detail:
      "One coach, one plan, all about you. Personal training built around your goals, your schedule and your body.",
  },
];

export interface Trainer {
  name: string;
  role: string;
  speciality: string;
  experience: string;
  certification: string;
  photo: string;
  bio?: string;
  classes?: string;
}

export const trainers: Trainer[] = [
  {
    name: "Arjun Malik",
    role: "Head Coach",
    speciality: "Strength Training",
    experience: "12 years",
    certification: "NASM Certified",
    photo: "/images/trainer-0.webp",
  },
  {
    name: "Neha Sharma",
    role: "Yoga & Mobility",
    speciality: "Yoga & Mobility",
    experience: "7 years",
    certification: "RYT 500 · Yoga Alliance",
    photo: "/images/trainer-1.webp",
    bio: "Yoga & Mobility coach with 7 years of experience. I help members build flexibility, breath control and calm strength — from first-timers to advanced practitioners.",
    classes: "Mon–Sat 7:30 AM",
  },
  {
    name: "Rohit Kumar",
    role: "CrossFit Coach",
    speciality: "CrossFit",
    experience: "8 years",
    certification: "CF-L2 Certified",
    photo: "/images/trainer-2.webp",
  },
  {
    name: "Priya Nair",
    role: "Cardio & HIIT",
    speciality: "Cardio & HIIT",
    experience: "6 years",
    certification: "ACE Certified",
    photo: "/images/trainer-3.webp",
  },
  {
    name: "Simran Kaur",
    role: "Zumba Instructor",
    speciality: "Zumba",
    experience: "5 years",
    certification: "Zumba B1 Certified",
    photo: "/images/trainer-4.webp",
  },
  {
    name: "Vikram Singh",
    role: "Strength & Conditioning",
    speciality: "Strength & Conditioning",
    experience: "9 years",
    certification: "CSCS Certified",
    photo: "/images/trainer-5.webp",
  },
];

export interface ScheduleClass {
  time: string;
  program: string;
  trainer: string;
  status: "seats" | "full" | "soon";
  seats?: number;
}

export const schedule: Record<string, ScheduleClass[]> = {
  Mon: [
    { time: "6:00 AM", program: "Strength", trainer: "Arjun", status: "full" },
    { time: "7:30 AM", program: "Yoga", trainer: "Neha", status: "seats", seats: 4 },
    { time: "6:30 PM", program: "CrossFit", trainer: "Rohit", status: "seats", seats: 5 },
  ],
  Tue: [
    { time: "6:00 AM", program: "Strength", trainer: "Arjun", status: "seats", seats: 4 },
    { time: "7:30 AM", program: "Yoga", trainer: "Neha", status: "seats", seats: 5 },
    { time: "6:30 PM", program: "Zumba", trainer: "Simran", status: "seats", seats: 6 },
  ],
  Wed: [
    { time: "6:00 AM", program: "Strength", trainer: "Arjun", status: "seats", seats: 5 },
    { time: "7:30 AM", program: "Yoga", trainer: "Neha", status: "seats", seats: 6 },
    { time: "6:30 PM", program: "CrossFit", trainer: "Rohit", status: "soon" },
  ],
  Thu: [
    { time: "6:00 AM", program: "Strength", trainer: "Arjun", status: "seats", seats: 6 },
    { time: "7:30 AM", program: "Yoga", trainer: "Neha", status: "seats", seats: 7 },
    { time: "6:30 PM", program: "Zumba", trainer: "Simran", status: "full" },
  ],
  Fri: [
    { time: "6:00 AM", program: "Strength", trainer: "Arjun", status: "seats", seats: 7 },
    { time: "7:30 AM", program: "Yoga", trainer: "Neha", status: "full" },
    { time: "6:30 PM", program: "CrossFit", trainer: "Rohit", status: "seats", seats: 9 },
  ],
  Sat: [
    { time: "6:00 AM", program: "Strength", trainer: "Arjun", status: "full" },
    { time: "7:30 AM", program: "Yoga", trainer: "Neha", status: "seats", seats: 9 },
    { time: "6:30 PM", program: "Zumba", trainer: "Simran", status: "seats", seats: 3 },
  ],
  Sun: [
    { time: "8:00 AM", program: "Yoga", trainer: "Neha", status: "seats", seats: 9 },
    { time: "10:00 AM", program: "Cardio", trainer: "Priya", status: "seats", seats: 3 },
  ],
};

export const scheduleDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export interface GalleryItem {
  title: string;
  category: string;
  photo: string;
}

export const gallery: GalleryItem[] = [
  { title: "Free weights zone", category: "Gym Floor", photo: "/images/trainer-1.webp" },
  { title: "Cardio corner", category: "Gym Floor", photo: "/images/program-1.webp" },
  { title: "Morning yoga flow", category: "Classes", photo: "/images/program-2.webp" },
  { title: "Zumba in full swing", category: "Classes", photo: "/images/program-3.webp" },
  { title: "Conditioning workshop", category: "Events", photo: "/images/program-4.webp" },
  { title: "Personal coaching", category: "Trainers", photo: "/images/program-5.webp" },
  { title: "Meet the coaches", category: "Trainers", photo: "/images/trainer-0.webp" },
  { title: "Community open day", category: "Events", photo: "/images/hero.webp" },
];

export interface Review {
  name: string;
  detail: string;
  text: string;
}

export const reviews: Review[] = [
  {
    name: "Rahul Verma",
    detail: "Pro member",
    text: "The coaches actually watch your form. I lost 8 kg in four months without crash diets.",
  },
  {
    name: "Mehak A.",
    detail: "Member since 2024",
    text: "The ladies' batch made me comfortable from day one. I can finally do a full yoga flow.",
  },
  {
    name: "Arjun S.",
    detail: "Premium member",
    text: "Flexible timings, honest pricing and a great floor. Best gym in Karnal for serious training.",
  },
];

export const faqs = [
  {
    q: "How do I book a free trial?",
    a: "Book a free trial on this page or WhatsApp us. We will confirm your slot and a coach will meet you at the front desk.",
  },
  {
    q: "What are the gym timings?",
    a: "Our usual hours are 5:30 AM–10:00 PM Monday to Saturday and 7:00 AM–1:00 PM Sunday. Check Contact for current hours.",
  },
  {
    q: "Do you have a ladies-only batch?",
    a: "Yes. We have ladies-only batches in the morning and evening with a women coach.",
  },
  {
    q: "Is a diet plan included?",
    a: "Pro and Premium plans include a diet plan. Premium includes a custom diet and supplement guidance from your coach.",
  },
  {
    q: "What is the refund policy?",
    a: "Memberships are generally non-refundable once activated; speak to the front desk about exceptional circumstances before purchasing.",
  },
];

export const stats = [
  { value: 300, suffix: "+", label: "Active Members" },
  { value: 4.8, suffix: "", decimals: 1, label: "Google Rating" },
  { value: 6, suffix: "", label: "Expert Trainers" },
  { value: 5, suffix: "+", label: "Years Strong" },
];

export const marqueeItems = [
  "STRENGTH",
  "CARDIO",
  "YOGA",
  "ZUMBA",
  "CROSSFIT",
  "PERSONAL TRAINING",
];

export const offers = [
  {
    title: "Annual Plan",
    discount: "20% OFF",
    valid: "Valid till 1 Jan 2027",
    detail: "Save 20% when you commit to a full year of training.",
  },
  {
    title: "Bring a Training Partner",
    discount: "₹500 OFF",
    valid: "Valid till 21 Dec 2026",
    detail: "Join with a friend and both of you save ₹500 on membership.",
  },
];

export const results = [
  { stat: "10% body fat down", name: "Rahul", time: "12 weeks" },
  { stat: "5 kg muscle gained", name: "Simran", time: "16 weeks" },
  { stat: "First 5K run", name: "Mehak", time: "8 weeks" },
];

export interface QuizQuestion {
  q: string;
  options: string[];
}

export const quizQuestions: QuizQuestion[] = [
  { q: "What is your main goal?", options: ["Build strength", "Lose weight", "Build a habit"] },
  { q: "Do you want group classes?", options: ["Yes", "No"] },
  { q: "Do you want personal coaching?", options: ["Yes", "No"] },
];

/** Quiz recommendation: personal coaching → Premium; group classes → Pro; else Basic. */
export function quizResult(answers: string[]): "Basic" | "Pro" | "Premium" {
  if (answers[2] === "Yes") return "Premium";
  if (answers[1] === "Yes") return "Pro";
  return "Basic";
}
