// First aid course for driving licence applicants (Nothelferkurs / cours de
// premiers secours / corso di primo soccorso). Rules follow the ASTRA/OFROU
// instructions of 30 October 2026, in force from 1 January 2027.

// Publish the official recognition claims only once ASTRA's written approval
// has arrived. Until then they show in dev only, so the draft can be reviewed.
export const ASTRA_RECOGNISED = false;

export const drivingLicenceCourse = {
  slug: "driving-licence",
  price: 120,
  hours: 10,
  maximumParticipants: 12,
  validityYears: 6,
};

type Language = "en" | "fr" | "de" | "it";

interface DrivingLicenceCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  facts: { value: string; label: string }[];
  ctaDates: string;
  ctaWhatsApp: string;
  ctaCall: string;
  whatsAppMessage: string;
  recognitionTitle: string;
  recognition: string;
  whoTitle: string;
  who: string[];
  scheduleTitle: string;
  schedule: string[];
  contentTitle: string;
  contentIntro: string;
  content: string[];
  practiceTitle: string;
  practice: string[];
  whyTitle: string;
  why: string[];
  groupsTitle: string;
  groups: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  closingTitle: string;
  closing: string;
  tagline: string;
  trainingTeaserTitle: string;
  trainingTeaser: string;
  trainingTeaserLink: string;
  enquiryCourseName: string;
}

const en: DrivingLicenceCopy = {
  metaTitle: "First aid course for driving licence applicants in Switzerland",
  metaDescription:
    "10-hour weekend first aid course for your Swiss learner's permit. Small groups of up to 12, 70% hands-on practice, CHF 120. Ask for the next course dates.",
  eyebrow: "Learner driver first aid course",
  title: "First aid course for driving licence applicants",
  subtitle: "Your first step towards your Swiss driving licence",
  intro:
    "Learning how to react in an emergency is more than a requirement for your driving licence. It is a life-saving skill that stays with you for life. Swiss Defibrillator offers practical, interactive first aid courses designed for driving licence applicants in Switzerland.",
  facts: [
    { value: "10 hours", label: "over one weekend" },
    { value: "Max. 12", label: "participants per course" },
    { value: "70%", label: "hands-on practice" },
    { value: "CHF 120.–", label: "per participant, confirmation included" },
  ],
  ctaDates: "Request course dates",
  ctaWhatsApp: "WhatsApp us",
  ctaCall: "Call us",
  whatsAppMessage:
    "Hello, I would like information about the next first aid course for driving licence applicants.",
  recognitionTitle: "Officially recognised",
  recognition:
    "Our first aid courses for driving licence applicants are recognised by the Swiss Federal Roads Office (FEDRO / ASTRA / OFROU / USTRA) and meet the Swiss training and quality assurance requirements. After the course, your attendance is confirmed officially. The confirmation is valid throughout Switzerland for six years from the end of the course.",
  whoTitle: "Who needs this course?",
  who: [
    "You need a recognised first aid course before you can obtain a learner's permit for a car (category B, B1) or motorcycle (A, A1).",
    "You do not need it if you already hold a licence in one of these categories. Some medical and healthcare professionals are also exempt.",
    "Your course confirmation stays valid for six years, so you can take the course well before you apply.",
  ],
  scheduleTitle: "How the weekend works",
  schedule: [
    "Saturday: 5 hours of training",
    "Sunday: 5 hours of training",
    "Breaks are included, with a longer break in the middle of each day",
    "In person, in a small group of up to 12 participants",
  ],
  contentTitle: "What you will learn",
  contentIntro:
    "You will learn the knowledge and practical skills needed to respond effectively in an emergency, especially at a road traffic accident.",
  content: [
    "Recognising and assessing emergency situations",
    "Personal safety and securing the scene of an accident",
    "Correct behaviour at road traffic accidents, including on the motorway",
    "Alerting the emergency services (144, 112)",
    "Assessing injured or unconscious persons",
    "Checking consciousness and breathing",
    "Recovery position",
    "Cardiopulmonary resuscitation (CPR)",
    "Using an automated external defibrillator (AED)",
    "Choking and airway obstruction",
    "Severe bleeding and wound care",
    "Recognising and managing shock",
    "First aid for burns, fractures and other injuries",
    "Emergency rescue from a vehicle when necessary",
    "Psychological support for injured persons",
    "Practical exercises and realistic emergency scenarios",
  ],
  practiceTitle: "Learn by doing",
  practice: [
    "About 70% of the course is practical training with professional resuscitation manikins, training defibrillators and first aid equipment.",
    "Small groups mean every participant practises the essential life-saving techniques and gets individual guidance in a friendly, supportive atmosphere.",
    "No previous first aid knowledge is required.",
  ],
  whyTitle: "Why choose Swiss Defibrillator?",
  why: [
    "Specialised in first aid and BLS-AED training since 2014",
    "Experienced multilingual instructor with a Swiss adult education qualification (SVEB/FSEA)",
    "Modern, professional training equipment",
    "Small groups and personal instruction",
    "Convenient weekend courses",
    "Dynamic, interactive and practical teaching",
  ],
  groupsTitle: "Driving schools, schools and private groups",
  groups: [
    "We also organise dedicated courses for driving schools, international schools, educational institutions, apprentices and private groups.",
    "Training can take place at your premises, provided the facilities meet the requirements. The larger the group, the lower the price per participant.",
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      question: "When should I take the first aid course?",
      answer:
        "Before you apply for your learner's permit. The confirmation is valid for six years from the end of the course, so you can take it early.",
    },
    {
      question: "Do I need any first aid knowledge beforehand?",
      answer:
        "No. The course starts from the basics, and most of the time is spent practising with the instructor's guidance.",
    },
    {
      question: "Which languages are the courses taught in?",
      answer:
        "Contact us for the languages of upcoming courses. Our instructor teaches in several languages.",
    },
    {
      question: "What do I receive at the end of the course?",
      answer:
        "Once you have attended the full 10 hours, your participation is confirmed officially. You need this confirmation for your learner's permit.",
    },
    {
      question: "Can we book a course for a group?",
      answer:
        "Yes. We organise courses for driving schools, schools, apprentices and private groups, also at your premises. Group discounts depend on the number of participants.",
    },
  ],
  closingTitle: "Course dates and registration",
  closing:
    "Would you like to join our next first aid course? Contact us for upcoming dates, training locations, available places, course languages and group bookings.",
  tagline: "Learn first aid. Gain confidence. Save lives.",
  trainingTeaserTitle: "Getting your driving licence?",
  trainingTeaser:
    "Take the 10-hour first aid course required for your learner's permit, in a small group over one weekend.",
  trainingTeaserLink: "First aid course for driving licence applicants",
  enquiryCourseName: "First aid course for driving licence applicants",
};

// FR, DE and IT translations will follow once the English draft is approved.
const copy: Record<Language, DrivingLicenceCopy> = {
  en,
  fr: en,
  de: en,
  it: en,
};

export const getDrivingLicenceCopy = (language?: string): DrivingLicenceCopy =>
  copy[language as Language] ?? copy.en;
