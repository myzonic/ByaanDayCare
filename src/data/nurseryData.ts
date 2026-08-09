import { ChildcareProgram, FeatureItem, GalleryItem, TimelineEvent, FAQItem } from '../types';

import heroChildImg from '../assets/images/byaan_hero_child_1786238896490.jpg';
import nurseryInteriorImg from '../assets/images/byaan_nursery_interior_1786238915919.jpg';
import woodenToysImg from '../assets/images/byaan_wooden_toys_1786238932810.jpg';
import outdoorPlayImg from '../assets/images/byaan_outdoor_play_1786238949175.jpg';

export const IMAGES = {
  heroChild: heroChildImg,
  nurseryInterior: nurseryInteriorImg,
  woodenToys: woodenToysImg,
  outdoorPlay: outdoorPlayImg,
};

export const NURSERY_INFO = {
  name: "Byaan Daycare",
  tagline: "Private Nursery School",
  provider: "Bushra Daycare Ltd.",
  address: {
    street: "12 Brunswick Street",
    city: "Leicester",
    postcode: "LE1 2LP",
    full: "12 Brunswick Street, Leicester, LE1 2LP"
  },
  contact: {
    phone: "0116 251 2530",
    email: "byaandaycare@gmail.com",
    formattedPhone: "+44 116 251 2530"
  },
  hours: "Monday–Friday, 08:30–16:00",
  scheduleType: "Term Time Only",
  capacity: "Up to 57 children",
  careType: "Sessional day care, mixed gender"
};

export const QUICK_STATS = [
  {
    num: "01",
    label: "9 Months+",
    sublabel: "Early Years Care",
    icon: "Baby",
    bg: "bg-[#FCECE6]",
    textColor: "text-[#D96B50]"
  },
  {
    num: "02",
    label: "Monday–Friday",
    sublabel: "08:30–16:00",
    icon: "Clock",
    bg: "bg-[#FDF3D6]",
    textColor: "text-[#B8860B]"
  },
  {
    num: "03",
    label: "57 Children",
    sublabel: "Maximum Capacity",
    icon: "Users",
    bg: "bg-[#E2EFE5]",
    textColor: "text-[#3D684A]"
  },
  {
    num: "04",
    label: "Term Time",
    sublabel: "Only",
    icon: "BookOpen",
    bg: "bg-[#EAE4F5]",
    textColor: "text-[#6B5299]"
  }
];

export const FEATURES: FeatureItem[] = [
  {
    number: "01",
    title: "Nurturing Environment",
    subtitle: "Warm, supportive & secure setting",
    description: "A warm and supportive setting where children can learn, explore, and develop natural self-confidence in a secure nursery environment.",
    iconName: "HeartHandshake",
    bgLight: "bg-[#FCECE6]",
    iconColor: "text-[#D96B50]",
    image: heroChildImg
  },
  {
    number: "02",
    title: "Early Years Care",
    subtitle: "Tailored to developmental milestones",
    description: "Age-appropriate care supporting children's physical, emotional, and cognitive development during their most foundational early years.",
    iconName: "Sparkles",
    bgLight: "bg-[#E2EFE5]",
    iconColor: "text-[#3D684A]",
    image: nurseryInteriorImg
  },
  {
    number: "03",
    title: "Convenient Location",
    subtitle: "Leicester city centre accessibility",
    description: "Located at 12 Brunswick Street in Leicester city centre (LE1 2LP), offering easy drop-offs and pick-ups for local working families.",
    iconName: "MapPin",
    bgLight: "bg-[#FDF3D6]",
    iconColor: "text-[#B8860B]",
    image: woodenToysImg
  },
  {
    number: "04",
    title: "Flexible Funded Options",
    subtitle: "15 & 30 Free Hours entitlements",
    description: "Access to government-funded childcare options for eligible 9 months–2 years, 2-year-olds, and 3–4-year-olds including 15 and 30 free hours.",
    iconName: "GraduationCap",
    bgLight: "bg-[#EAE4F5]",
    iconColor: "text-[#6B5299]",
    image: outdoorPlayImg
  }
];

export const CHILDCARE_PROGRAMS: ChildcareProgram[] = [
  {
    id: "infants",
    ageRange: "9 Months–2 Years",
    title: "Infant & Toddler Care",
    subtitle: "Gentle beginnings & sensory discovery",
    description: "Nurturing care tailored to infants and young toddlers. Our cozy spaces offer sensory play, physical exploration, and primary caregiver bonding.",
    highlights: [
      "Low key worker to child ratio",
      "Sensory exploration & soft play area",
      "Routine alignment with home schedule",
      "Early speech & language stimulation"
    ],
    fundingOptions: "15 hours funding available for eligible working parents from 9 months+",
    iconName: "Baby",
    color: "#D96B50",
    accentBg: "bg-[#FCECE6]"
  },
  {
    id: "toddlers",
    ageRange: "Eligible 2-Year-Olds",
    title: "Toddler Discovery",
    subtitle: "Fostering independence & creative play",
    description: "Government-funded and private places for active two-year-olds. We focus on building communication skills, social sharing, and curious outdoor play.",
    highlights: [
      "Government-funded 15 hours places available",
      "Messy play, painting & music sessions",
      "Potty training support & independence building",
      "Interactive storytelling & song circles"
    ],
    fundingOptions: "15 Free Hours available for eligible 2-year-old families",
    iconName: "Palette",
    color: "#3D684A",
    accentBg: "bg-[#E2EFE5]"
  },
  {
    id: "preschool",
    ageRange: "3–4 Years",
    title: "Pre-School Readiness",
    subtitle: "Universal 15 & Extended 30 Hours",
    description: "Comprehensive early years curriculum preparing children for primary school. Emphasizes phonics readiness, early maths, problem solving, and social confidence.",
    highlights: [
      "Universal 15 Free Hours for ALL 3–4 year olds",
      "Extended 30 Free Hours for qualifying working parents",
      "Early literacy, numbers & nature studies",
      "School readiness & self-care development"
    ],
    fundingOptions: "Universal 15 Hours & Extended 30 Hours Funding Options",
    iconName: "GraduationCap",
    color: "#6B5299",
    accentBg: "bg-[#EAE4F5]"
  }
];

export const FUNDING_OPTIONS = [
  {
    title: "15 Free Hours",
    badge: "Universal Offer",
    targetAge: "All 3 & 4 Year Olds",
    description: "Available to ALL 3 and 4-year-old children starting the term after their 3rd birthday, regardless of family income.",
    hours: "15 Hours / Week",
    termType: "38 Weeks (Term Time)",
    requirements: "No income check required. Automatically available for all families."
  },
  {
    title: "30 Free Hours",
    badge: "Extended Entitlement",
    targetAge: "Qualifying 3 & 4 Year Olds",
    description: "Double your funded childcare hours if both parents (or a single parent) earn equivalent to 16 hours at National Minimum Wage.",
    hours: "30 Hours / Week",
    termType: "38 Weeks (Term Time)",
    requirements: "Apply via Childcare Choices online system to generate your 30-hour code."
  },
  {
    title: "2-Year-Old Funding",
    badge: "Eligible 2s & Working Parents",
    targetAge: "Children Aged 2",
    description: "Funded childcare for eligible 2-year-olds receiving support benefits or working families meeting national guidelines.",
    hours: "15 Hours / Week",
    termType: "38 Weeks (Term Time)",
    requirements: "Check eligibility via Leicester City Council or HMRC Gateway."
  },
  {
    title: "9 Months+ Working Families",
    badge: "New National Expansion",
    targetAge: "Infants 9–23 Months",
    description: "Government funded care for eligible working parents of infants from 9 months of age.",
    hours: "15 Hours / Week",
    termType: "38 Weeks (Term Time)",
    requirements: "Working parents earning over £9,518/yr each."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Montessori Wooden Play Area",
    category: "Learning",
    imageUrl: nurseryInteriorImg,
    aspect: "aspect-[4/3]",
    caption: "Sunlit room with natural wooden furniture designed for child independence."
  },
  {
    id: "g2",
    title: "Creative Stacking & Fine Motor Skills",
    category: "Playing",
    imageUrl: heroChildImg,
    aspect: "aspect-[3/4]",
    caption: "Engaging in problem solving and hand-eye coordination with wooden toys."
  },
  {
    id: "g3",
    title: "Natural Wooden Toys & Rainbow Stacker",
    category: "Exploring",
    imageUrl: woodenToysImg,
    aspect: "aspect-square",
    caption: "Open-ended natural play materials encouraging imagination."
  },
  {
    id: "g4",
    title: "Outdoor Sensory Garden & Play",
    category: "Growing",
    imageUrl: outdoorPlayImg,
    aspect: "aspect-[16/9]",
    caption: "Safe outdoor space for physical movement and fresh air activity."
  },
  {
    id: "g5",
    title: "Storytelling & Group Circle",
    category: "Learning",
    imageUrl: nurseryInteriorImg,
    aspect: "aspect-[4/3]",
    caption: "Daily interactive reading circles building vocabulary and attention."
  },
  {
    id: "g6",
    title: "Expressive Arts & Messy Painting",
    category: "Playing",
    imageUrl: heroChildImg,
    aspect: "aspect-square",
    caption: "Exploring colors and tactile textures through guided art."
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    time: "08:30",
    title: "Arrival & Warm Welcome",
    subtitle: "Transition & Morning Greeting",
    description: "Children arrive, hang up their coats, register with their key worker, and transition smoothly into gentle free choice activities.",
    iconName: "Sun",
    color: "#D96B50"
  },
  {
    time: "09:15",
    title: "Circle Time & Morning Discussion",
    subtitle: "Story, Songs & Calendar",
    description: "Whole group gathering to welcome friends, check the weather, sing nursery rhymes, and introduce the day's learning theme.",
    iconName: "MessageCircle",
    color: "#3D684A"
  },
  {
    time: "09:45",
    title: "Focused Learning & Outdoor Discovery",
    subtitle: "Key Worker Activities & Play",
    description: "Small group activities focusing on early literacy, math games, fine motor tasks, or free exploration in our garden area.",
    iconName: "Sparkles",
    color: "#B8860B"
  },
  {
    time: "11:30",
    title: "Midday Meal & Social Time",
    subtitle: "Nutritious Lunch & Hygiene",
    description: "Hand washing, eating together at child-sized dining tables, encouraging table manners, self-feeding, and relaxed conversation.",
    iconName: "Utensils",
    color: "#6B5299"
  },
  {
    time: "12:30",
    title: "Quiet Rest or Nap & Free Play",
    subtitle: "Recharging Energy",
    description: "Younger children rest in cozy sleeping spaces while older children enjoy calm story time, puzzles, or quiet building activities.",
    iconName: "Moon",
    color: "#3D684A"
  },
  {
    time: "14:00",
    title: "Creative Arts, Science & Movement",
    subtitle: "Hands-on Expression",
    description: "Messy art experiments, music and movement, sensory tray play, or collaborative group building projects.",
    iconName: "Palette",
    color: "#D96B50"
  },
  {
    time: "15:30",
    title: "Afternoon Snack & Reflection",
    subtitle: "Story & Day Recap",
    description: "Fresh fruit and healthy snack followed by a closing story session where children share their favorite moments of the day.",
    iconName: "Apple",
    color: "#B8860B"
  },
  {
    time: "16:00",
    title: "Home Collection & Parent Handover",
    subtitle: "Daily Feedback & Farewell",
    description: "Parents collect children and receive a friendly daily update from key workers on meals, naps, and special highlights.",
    iconName: "Heart",
    color: "#6B5299"
  }
];

export const PARENT_FAQS: FAQItem[] = [
  {
    id: "faq-hours",
    question: "What are Byaan Daycare's opening hours and schedule?",
    category: "Sessions & Hours",
    answer: "Byaan Daycare operates Monday to Friday from 08:30 to 16:00 during Term Time Only (38 weeks per year). We offer both full-day and sessional sessions tailored to family needs."
  },
  {
    id: "faq-term-time",
    question: "What does 'Term Time Only' mean for parents?",
    category: "Sessions & Hours",
    answer: "Our nursery calendar aligns with Leicester school term dates. This means we are open during term time (approx 38 weeks) and closed during major school holidays, making it ideal for teachers, parents with school-aged siblings, or those taking family holidays."
  },
  {
    id: "faq-admissions",
    question: "How do I register or apply for a place at Byaan Daycare?",
    category: "Admissions",
    answer: "You can enquire directly via our website form, call us at 0116 251 2530, or email byaandaycare@gmail.com. We will schedule a private tour of 12 Brunswick Street and guide you through the registration documents and funding application."
  },
  {
    id: "faq-funding",
    question: "How do 15 and 30 Free Hours funded places work?",
    category: "Funded Childcare",
    answer: "All 3 & 4-year-olds automatically qualify for 15 Free Hours per week. Eligible working parents can apply for 30 Free Hours via the Childcare Choices HMRC portal. We also offer funded places for eligible 2-year-olds and 9+ month infants. Contact us with your eligibility code to confirm your place."
  },
  {
    id: "faq-what-to-bring",
    question: "What should my child bring to nursery each day?",
    category: "Parent Info",
    answer: "Please bring a change of clothes (labeled), outdoor coat and wellies for garden play, any daily nappies/wipes if applicable, a named water bottle, and a comfort object if your child is settling in."
  },
  {
    id: "faq-capacity",
    question: "What is Byaan Daycare's capacity and provider status?",
    category: "About Byaan",
    answer: "Byaan Daycare is operated by Bushra Daycare Ltd. as a private nursery school registered for up to 57 children, ensuring small key worker groups and attentive care."
  }
];
