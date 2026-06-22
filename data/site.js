import {
  Accessibility,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarCheck,
  ClipboardCheck,
  Code2,
  Download,
  ExternalLink,
  FileQuestion,
  FileText,
  Globe2,
  GraduationCap,
  HandHelping,
  HeartHandshake,
  Languages,
  Laptop,
  LayoutTemplate,
  LifeBuoy,
  MonitorCog,
  PenLine,
  School,
  ShieldCheck,
  Sparkles,
  Tags,
  UsersRound
} from "lucide-react";

export const siteConfig = {
  name: "Community Support & Digital Services Hub",
  title: "Community Support, Education & Digital Services",
  description:
    "Helping individuals, families, newcomers, seniors, students, and people with disabilities access information, education, technology, and community resources.",
  contactEmail: "hello@example.com",
  requestSupportPath: "/contact"
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Who We Help", href: "#who-we-help" },
  { label: "Services", href: "#services" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/contact" }
];

export const heroSlides = [
  {
    id: "community-government-support",
    image: "/images/community-wheelchair-support.png",
    alt: "Wheelchair user receiving government and community support at a community center",
    label: "Community Support & Government Services",
    text: "Helping individuals and families access information, programs, benefits, resources, and community support."
  },
  {
    id: "education-training-tutoring",
    image: "/images/community-digital-literacy.png",
    alt: "Community members learning computer and digital skills together",
    label: "Education, Training & Tutoring",
    text: "Supporting literacy, mathematics, computer skills, digital literacy, technology training, and lifelong learning."
  },
  {
    id: "translation-language-services",
    image: "/images/community-translation-family.png",
    alt: "Family receiving translation and language support with documents",
    label: "Translation & Language Services",
    text: "Providing practical language support in English, Somali, and Arabic."
  },
  {
    id: "digital-technology-services",
    image: "/images/community-digital-literacy.png",
    alt: "Technology consultant supporting community members with digital services",
    label: "Digital & Technology Services",
    text: "Website development, digital solutions, technology support, and online systems for organizations and small businesses."
  }
];

export const whoWeHelp = [
  {
    title: "Individuals & Families",
    description: "Personal support with forms, documents, technology, learning, and resource navigation.",
    icon: UsersRound
  },
  {
    title: "People with Disabilities",
    description: "Accessible digital help, patient support, and practical assistance with online services.",
    icon: Accessibility
  },
  {
    title: "Newcomers & Immigrants",
    description: "Language support, information guidance, and help understanding community services.",
    icon: Globe2
  },
  {
    title: "Seniors",
    description: "Friendly technology help, online account support, and everyday digital literacy.",
    icon: HeartHandshake
  },
  {
    title: "Students & Learners",
    description: "Tutoring, study skills, computer training, language learning, and coding basics.",
    icon: GraduationCap
  },
  {
    title: "Community Organizations",
    description: "Administrative, website, communication, and information management support.",
    icon: Building2
  },
  {
    title: "Small Businesses",
    description: "Website, content, online systems, and practical technology consulting.",
    icon: BriefcaseBusiness
  }
];

export const serviceCategories = [
  {
    title: "Government & Community Support",
    icon: ClipboardCheck,
    items: [
      "Government forms assistance",
      "Benefits and program navigation",
      "Online government account support",
      "Document preparation assistance",
      "Community resource guidance",
      "Administrative support"
    ]
  },
  {
    title: "Education, Training & Tutoring",
    icon: School,
    items: [
      "Reading and writing support",
      "Language learning support",
      "Mathematics tutoring",
      "Computer training",
      "Digital literacy",
      "Technology skills",
      "Study skills",
      "Coding fundamentals"
    ]
  },
  {
    title: "Translation & Language Services",
    icon: Languages,
    items: [
      "English support",
      "Somali support",
      "Arabic support",
      "Language assistance",
      "Document translation support",
      "Interpretation support"
    ]
  },
  {
    title: "Digital & Technology Services",
    icon: MonitorCog,
    items: [
      "Website development",
      "Community websites",
      "Small business websites",
      "Online systems",
      "Technology consulting",
      "Technical support",
      "Content management"
    ]
  }
];

export const impactStats = [
  { label: "Community Focused", icon: HandHelping },
  { label: "Multilingual Support", icon: Languages },
  { label: "Education & Training", icon: BookOpen },
  { label: "Digital Assistance", icon: Laptop },
  { label: "Website Solutions", icon: Code2 }
];

export const trustIndicators = [
  {
    title: "Multilingual Support",
    description: "Future-ready support for English, Somali, and Arabic language needs.",
    icon: Languages
  },
  {
    title: "Community-Focused Services",
    description: "Practical help centered on access, inclusion, and local community needs.",
    icon: HeartHandshake
  },
  {
    title: "Education & Training Support",
    description: "Tutoring, digital learning, study skills, and confidence-building guidance.",
    icon: BookOpen
  },
  {
    title: "Digital Literacy Assistance",
    description: "Step-by-step help with online tools, accounts, forms, and everyday technology.",
    icon: Laptop
  },
  {
    title: "Technology & Website Services",
    description: "Websites, online systems, content management, and technical support.",
    icon: MonitorCog
  },
  {
    title: "Inclusive & Accessible Approach",
    description: "Respectful support for seniors, newcomers, learners, and people with disabilities.",
    icon: Accessibility
  }
];

export const supportSteps = [
  {
    step: "Step 1",
    title: "Submit a Request",
    description: "Use the request form to share the service category, contact method, and preferred date.",
    icon: FileText
  },
  {
    step: "Step 2",
    title: "Discuss Your Needs",
    description: "We clarify your goals, timeline, language needs, and the best way to support you.",
    icon: UsersRound
  },
  {
    step: "Step 3",
    title: "Receive Guidance or Service",
    description: "You receive practical support, tutoring, technology help, translation assistance, or project service.",
    icon: HandHelping
  },
  {
    step: "Step 4",
    title: "Follow-Up Support",
    description: "Follow-up helps confirm next steps, answer questions, and keep progress moving.",
    icon: CalendarCheck
  }
];

export const pricingOptions = [
  { service: "Consultation", price: "Starting from Free", icon: FileQuestion },
  { service: "Translation Support", price: "Starting from $15", icon: Languages },
  { service: "Tutoring Services", price: "Starting from $25/hour", icon: Calculator },
  { service: "Digital Support", price: "Starting from $25", icon: Laptop },
  { service: "Website Services", price: "Custom Quote", icon: Globe2 }
];

export const languages = [
  { code: "en", name: "English", status: "Coming Soon" },
  { code: "so", name: "Somali", status: "Coming Soon" },
  { code: "ar", name: "Arabic", status: "Coming Soon" }
];

export const disclaimer =
  "This platform provides information, educational support, translation assistance, administrative assistance, tutoring, and digital services. It does not provide legal advice, immigration advice, accounting services, tax advice, medical services, or government representation. Users remain responsible for information submitted to government agencies and organizations.";

export const adminSections = [
  {
    title: "Services",
    href: "/dashboard/services",
    description: "Manage service categories, descriptions, and displayed support options."
  },
  {
    title: "Testimonials",
    href: "/dashboard/testimonials",
    description: "Review and publish testimonials from community members and clients."
  },
  {
    title: "FAQs",
    href: "/dashboard/faqs",
    description: "Manage common questions shown in the homepage FAQ accordion."
  },
  {
    title: "Resources",
    href: "/dashboard/resources",
    description: "Manage resource categories, downloads, and external links."
  },
  {
    title: "Blog Posts",
    href: "/dashboard/blog-posts",
    description: "Manage knowledge hub categories, posts, tags, and featured content."
  },
  {
    title: "Appointments",
    href: "/dashboard/appointments",
    description: "Manage appointment bookings and preferred dates."
  },
  {
    title: "Consultations",
    href: "/dashboard/consultations",
    description: "Manage consultation requests and follow-up status."
  },
  {
    title: "Service Requests",
    href: "/dashboard/service-requests",
    description: "Track incoming requests for community, education, language, and digital support."
  },
  {
    title: "Contact Messages",
    href: "/dashboard/contact-messages",
    description: "Review general contact messages and follow-up needs."
  }
];

export const dashboardWidgets = [
  { label: "Total Requests", value: "0", icon: ClipboardCheck },
  { label: "New Appointments", value: "0", icon: CalendarCheck },
  { label: "Recent Messages", value: "0", icon: FileText },
  { label: "Popular Services", value: "4", icon: BadgeCheck },
  { label: "Resource Downloads", value: "0", icon: Download }
];

export const profileHighlights = [
  "Community support and resource navigation",
  "Education, tutoring, and digital literacy",
  "Translation and language assistance",
  "Technology consulting and website development"
];

export const resourceCategories = [
  "Government Resources",
  "Community Resources",
  "Disability Resources",
  "Newcomer Resources",
  "Education Resources",
  "Language Learning Resources",
  "Technology Learning Resources",
  "Mathematics Resources"
];

export const resources = [
  {
    title: "Government Forms Support Guide",
    category: "Government Resources",
    type: "Download",
    description: "A starter checklist for preparing information before completing common forms.",
    href: "#",
    icon: Download
  },
  {
    title: "Community Resource Navigation",
    category: "Community Resources",
    type: "External Link",
    description: "Helpful places to start when looking for local programs and community services.",
    href: "#",
    icon: ExternalLink
  },
  {
    title: "Accessibility and Disability Support",
    category: "Disability Resources",
    type: "External Link",
    description: "Resource pathways for accessibility, daily living, and support services.",
    href: "#",
    icon: Accessibility
  },
  {
    title: "Newcomer Services Checklist",
    category: "Newcomer Resources",
    type: "Download",
    description: "A practical checklist for language support, documents, and local settlement needs.",
    href: "#",
    icon: Download
  },
  {
    title: "Digital Literacy Starter Lessons",
    category: "Technology Learning Resources",
    type: "Download",
    description: "Beginner-friendly topics for online accounts, forms, email, and computer confidence.",
    href: "#",
    icon: Laptop
  },
  {
    title: "Mathematics Practice Resources",
    category: "Mathematics Resources",
    type: "External Link",
    description: "Learning supports for numeracy, study practice, and tutoring preparation.",
    href: "#",
    icon: Calculator
  }
];

export const blogCategories = [
  "Community Support",
  "Government Services",
  "Education",
  "Technology",
  "Translation",
  "Digital Literacy",
  "Web Development",
  "Resources"
];

export const blogPosts = [
  {
    title: "How to Prepare Before Requesting Form Support",
    category: "Government Services",
    tags: ["forms", "documents", "support"],
    excerpt: "A simple checklist for gathering information before starting online or paper forms.",
    featured: true
  },
  {
    title: "Digital Literacy Skills That Help Every Day",
    category: "Digital Literacy",
    tags: ["technology", "learning"],
    excerpt: "Small technology skills that make online services, email, and accounts easier to manage.",
    featured: true
  },
  {
    title: "When Translation Support Can Help",
    category: "Translation",
    tags: ["language", "documents"],
    excerpt: "How practical language assistance can support documents, appointments, and communication.",
    featured: false
  },
  {
    title: "Planning a Community Organization Website",
    category: "Web Development",
    tags: ["websites", "content"],
    excerpt: "What community groups should prepare before building or improving a website.",
    featured: false
  }
];

export const languageFiles = [
  { locale: "en", file: "locales/en.json", status: "Coming Soon" },
  { locale: "so", file: "locales/so.json", status: "Coming Soon" },
  { locale: "ar", file: "locales/ar.json", status: "Coming Soon" }
];

export const services = [
  {
    title: "Translation and language support",
    icon: Languages
  },
  {
    title: "Document formatting and preparation",
    icon: FileText
  },
  {
    title: "Website design and development",
    icon: Globe2
  },
  {
    title: "Online forms and applications",
    icon: LayoutTemplate
  },
  {
    title: "Digital literacy assistance",
    icon: Laptop
  },
  {
    title: "Administrative support",
    icon: BriefcaseBusiness
  },
  {
    title: "Community organization support",
    icon: UsersRound
  },
  {
    title: "Technology consulting",
    icon: LifeBuoy
  },
  {
    title: "Content creation and information management",
    icon: PenLine
  }
];

export const audiences = [
  {
    title: "Individuals & Families",
    text: "Clear language help, prepared documents, and practical digital guidance.",
    icon: UsersRound
  },
  {
    title: "Organizations",
    text: "Communication, administration, and technology support for community work.",
    icon: Building2
  },
  {
    title: "Small Businesses",
    text: "Web presence, content, forms, and information systems that are easier to manage.",
    icon: BriefcaseBusiness
  }
];

export const trustPoints = [
  {
    title: "Practical and respectful support",
    text: "Services are designed to meet people where they are, with clear steps and patient guidance.",
    icon: ShieldCheck
  },
  {
    title: "Education-first approach",
    text: "The goal is not only to complete tasks, but to help people build confidence and skills.",
    icon: Sparkles
  },
  {
    title: "Community and technology together",
    text: "Support connects language, learning, administration, and digital tools in one place.",
    icon: LifeBuoy
  }
];
