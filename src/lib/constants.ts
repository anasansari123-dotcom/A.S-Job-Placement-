export const SITE = {
  name: "AS JOB PLACEMENT & FINANCE",
  shortName: "AS Job Placement",
  tagline: "Your Career, Our Support",
  description:
    "Trusted visa consultant, passport agent & work permit services in Muzaffarnagar, UP — Canada, Germany, Gulf & Europe overseas jobs, student visas and immigration consultation.",
  phone: "+91 9027898507",
  phoneRaw: "919027898507",
  email: "placementasjob@gmail.com",
  address: {
    line1: "Mapple Complex, Office No.11",
    line2: "Ansari Road",
    city: "Muzaffarnagar",
    state: "Uttar Pradesh",
    pincode: "251002",
    country: "India",
    full: "Mapple Complex, Office No.11, Ansari Road, Muzaffarnagar, Uttar Pradesh 251002",
  },
  workingHours: "Mon – Sat: 10:00 AM – 7:00 PM",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    youtube: "https://youtube.com",
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.8!2d77.708!3d29.472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDI4JzE5LjIiTiA3N8KwNDInMjguOCJF!5e0!3m2!1sen!2sin!4v1700000000000",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Visa Assistance", href: "/visa-assistance" },
      { label: "Passport Services", href: "/passport-services" },
      { label: "Work Permit", href: "/work-permit" },
      { label: "Permanent Residency", href: "/permanent-residency" },
    ],
  },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
] as const;

export const STATS = [
  { value: 5000, suffix: "+", label: "Applications Processed" },
  { value: 98, suffix: "%", label: "Success Rate" },
  { value: 15, suffix: "+", label: "Visa Categories" },
  { value: 24, suffix: "/7", label: "Customer Support" },
] as const;

export const WHY_CHOOSE = [
  {
    title: "Professional Experts",
    description:
      "Experienced immigration consultants guiding you at every step of your journey.",
    icon: "Users",
  },
  {
    title: "Fast Processing",
    description:
      "Streamlined documentation and filing for quicker application turnaround.",
    icon: "Zap",
  },
  {
    title: "Transparent Fees",
    description:
      "Clear pricing with no hidden charges — know exactly what you pay for.",
    icon: "BadgeIndianRupee",
  },
  {
    title: "Reliable Support",
    description:
      "Dedicated support from consultation through approval and travel.",
    icon: "ShieldCheck",
  },
  {
    title: "Affordable Pricing",
    description:
      "Premium consultancy services designed to fit your budget.",
    icon: "Wallet",
  },
  {
    title: "Customer Satisfaction",
    description:
      "Thousands of satisfied clients who achieved their global career goals.",
    icon: "HeartHandshake",
  },
  {
    title: "High Visa Success Rate",
    description:
      "Proven track record with a 98% success rate across visa categories.",
    icon: "Trophy",
  },
] as const;

export const SERVICES = [
  {
    slug: "air-ticket",
    title: "Air Ticket Booking",
    description:
      "Best fares on domestic and international flights with flexible booking options.",
    icon: "Plane",
    href: "/services#air-ticket",
  },
  {
    slug: "visa-assistance",
    title: "Visa Assistance",
    description:
      "End-to-end support for tourist, student, business, and employment visas.",
    icon: "Stamp",
    href: "/visa-assistance",
  },
  {
    slug: "passport",
    title: "Passport Services",
    description:
      "New passport, renewal, Tatkal, corrections, and lost passport assistance.",
    icon: "BookOpen",
    href: "/passport-services",
  },
  {
    slug: "work-permit",
    title: "Work Permit",
    description:
      "Overseas work permit guidance for Canada, Germany, Gulf, and Europe.",
    icon: "Briefcase",
    href: "/work-permit",
  },
  {
    slug: "permanent-residency",
    title: "Permanent Residency",
    description:
      "PR pathways, eligibility assessment, and complete documentation support.",
    icon: "Home",
    href: "/permanent-residency",
  },
  {
    slug: "tourist-visa",
    title: "Tourist Visa",
    description:
      "Hassle-free tourist visa processing for popular destinations worldwide.",
    icon: "Palmtree",
    href: "/visa-assistance#tourist",
  },
  {
    slug: "student-visa",
    title: "Student Visa",
    description:
      "Study abroad counseling, university guidance, and student visa filing.",
    icon: "GraduationCap",
    href: "/visa-assistance#student",
  },
  {
    slug: "business-visa",
    title: "Business Visa",
    description:
      "Business travel visas for meetings, conferences, and trade opportunities.",
    icon: "Building2",
    href: "/visa-assistance#business",
  },
  {
    slug: "hotel-booking",
    title: "Hotel Booking",
    description:
      "Curated hotel reservations worldwide to complement your travel plans.",
    icon: "Hotel",
    href: "/services#hotel-booking",
  },
  {
    slug: "visa-stamping",
    title: "Visa Stamping",
    description:
      "Professional visa stamping assistance for employment and travel visas.",
    icon: "FileCheck",
    href: "/services#visa-stamping",
  },
  {
    slug: "emigration",
    title: "Emigration Services",
    description:
      "Complete emigration clearance and documentation for overseas relocation.",
    icon: "Globe2",
    href: "/services#emigration",
  },
  {
    slug: "umrah-visa",
    title: "Umrah Visa",
    description:
      "Dedicated Umrah visa and travel package support with guided assistance.",
    icon: "Moon",
    href: "/services#umrah-visa",
  },
  {
    slug: "gamca",
    title: "GAMCA Appointment",
    description:
      "Quick GAMCA medical appointment booking for Gulf country employment.",
    icon: "CalendarCheck",
    href: "/services#gamca",
  },
] as const;

export const COUNTRIES = [
  {
    slug: "canada",
    name: "Canada",
    code: "ca",
    description:
      "Study, work, and PR pathways with world-class opportunities and quality of life.",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&q=80",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    code: "gb",
    description:
      "Student and skilled worker visas for education and career growth in the UK.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
  },
  {
    slug: "germany",
    name: "Germany",
    code: "de",
    description:
      "Job seeker and work visas in Europe’s strongest economy and innovation hub.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80",
  },
  {
    slug: "poland",
    name: "Poland",
    code: "pl",
    description:
      "Affordable work and study options with growing demand for skilled professionals.",
    image:
      "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800&q=80",
  },
  {
    slug: "romania",
    name: "Romania",
    code: "ro",
    description:
      "Work permit opportunities with competitive packages across multiple sectors.",
    image:
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80",
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    code: "sa",
    description:
      "Employment visas, Umrah support, and GAMCA assistance for Gulf careers.",
    image:
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=800&q=80",
  },
  {
    slug: "uae",
    name: "UAE",
    code: "ae",
    description:
      "Dubai & Abu Dhabi work visas, visit visas, and business relocation support.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
  },
  {
    slug: "qatar",
    name: "Qatar",
    code: "qa",
    description:
      "Employment and visit visa services for one of the Gulf’s fastest-growing hubs.",
    image:
      "https://images.unsplash.com/photo-1683194247996-43897678c94c?w=800&q=80",
  },
  {
    slug: "oman",
    name: "Oman",
    code: "om",
    description:
      "Work and visit visa assistance with reliable documentation support.",
    image:
      "https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=800&q=80",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    code: "my",
    description:
      "Student, tourist, and employment visa options in Southeast Asia’s vibrant hub.",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Free Consultation",
    description: "Discuss your goals with our experts and get a clear roadmap.",
  },
  {
    step: 2,
    title: "Document Verification",
    description: "We review and prepare all required documents accurately.",
  },
  {
    step: 3,
    title: "Application Submission",
    description: "Professional filing of your visa or service application.",
  },
  {
    step: 4,
    title: "Processing",
    description: "We track your case and keep you updated at every stage.",
  },
  {
    step: 5,
    title: "Approval",
    description: "Receive confirmation and guidance for next travel steps.",
  },
  {
    step: 6,
    title: "Travel",
    description: "Tickets, hotels, and final support for a smooth departure.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    role: "Canada Work Permit",
    rating: 5,
    comment:
      "AS Job Placement guided me through every document. My Canada work permit was approved without stress. Highly professional team!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "Priya Verma",
    role: "UK Student Visa",
    rating: 5,
    comment:
      "Transparent fees and excellent counseling. Got my UK student visa on time. Thank you for making my dream possible.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Amit Kumar",
    role: "UAE Employment Visa",
    rating: 5,
    comment:
      "Fast processing and reliable support. The team handled GAMCA and visa stamping perfectly. Recommend to everyone.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    name: "Sneha Gupta",
    role: "Passport & Tourist Visa",
    rating: 5,
    comment:
      "Got my passport renewed and Schengen tourist visa done smoothly. Very polite staff and clear communication throughout.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    name: "Vikram Singh",
    role: "Germany Job Seeker",
    rating: 5,
    comment:
      "Best consultancy in Muzaffarnagar. Professional advice for Germany job seeker visa. Success rate speaks for itself.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
] as const;

export const FAQS = [
  {
    category: "General",
    question: "What services does AS Job Placement & Finance offer?",
    answer:
      "We provide Visa Assistance, Passport Services, Work Permits, Permanent Residency guidance, Air Ticket Booking, Hotel Reservations, Emigration Services, Umrah Visa, GAMCA appointments, and Finance Support.",
  },
  {
    category: "Visa",
    question: "How long does visa processing take?",
    answer:
      "Processing time varies by country and visa type — typically from a few days to several weeks. During consultation we provide an accurate timeline for your specific case.",
  },
  {
    category: "Visa",
    question: "Do you guarantee visa approval?",
    answer:
      "No ethical consultancy can guarantee approval. We maximize your chances with correct documentation, eligibility assessment, and professional filing — reflected in our high success rate.",
  },
  {
    category: "Passport",
    question: "Can you help with Tatkal passport?",
    answer:
      "Yes. We assist with new passports, renewals, Tatkal applications, corrections, and lost passport cases with complete document guidance.",
  },
  {
    category: "Work Permit",
    question: "Which countries do you cover for work permits?",
    answer:
      "We support work permit applications for Canada, Germany, Poland, Romania, Saudi Arabia, UAE, Qatar, Oman, Malaysia, and other destinations based on eligibility.",
  },
  {
    category: "Fees",
    question: "Are your fees transparent?",
    answer:
      "Absolutely. We believe in clear, upfront pricing with no hidden charges. You receive a detailed fee breakdown before we begin any process.",
  },
  {
    category: "General",
    question: "Where is your office located?",
    answer:
      "Mapple Complex, Office No.11, Ansari Road, Muzaffarnagar, Uttar Pradesh 251002. Visit us Mon–Sat, 10:00 AM – 7:00 PM.",
  },
  {
    category: "General",
    question: "How can I book a free consultation?",
    answer:
      "Call +91 9027898507, WhatsApp us, fill the inquiry form on our website, or visit our Muzaffarnagar office. Consultations are free with no obligation.",
  },
] as const;

export const BLOG_POSTS = [
  {
    slug: "canada-work-permit-guide-2026",
    title: "Canada Work Permit Guide 2026: Eligibility & Documents",
    excerpt:
      "Everything you need to know about applying for a Canada work permit — eligibility, documents, and timelines.",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&q=80",
    date: "2026-06-12",
    category: "Work Permit",
  },
  {
    slug: "schengen-tourist-visa-tips",
    title: "Top Tips for a Successful Schengen Tourist Visa",
    excerpt:
      "Avoid common rejection reasons and prepare a stronger Schengen tourist visa application.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80",
    date: "2026-05-28",
    category: "Visa",
  },
  {
    slug: "passport-tatkal-process",
    title: "How to Apply for a Tatkal Passport in India",
    excerpt:
      "Step-by-step Tatkal passport process, required documents, and expected timelines.",
    image:
      "https://images.unsplash.com/photo-1540339832862-474599807836?w=800&q=80",
    date: "2026-05-10",
    category: "Passport",
  },
] as const;

export const VALUES = [
  {
    title: "Integrity",
    description: "Honest advice and transparent processes in every engagement.",
  },
  {
    title: "Excellence",
    description: "Premium service quality matching global consultancy standards.",
  },
  {
    title: "Client First",
    description: "Your career and travel goals drive every recommendation we make.",
  },
  {
    title: "Accountability",
    description: "We own every application from consultation to successful travel.",
  },
] as const;

export const TEAM = [
  {
    name: "AS Leadership",
    role: "Founder & Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    name: "Visa Desk",
    role: "Senior Visa Consultant",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "Documentation Team",
    role: "Document Specialist",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
] as const;
