/**
 * Central Business Configuration for Vision Classes & Computer Academy
 * -------------------------------------------------------------------
 * Includes verified details and all 9 uploaded academy photographs & flyers.
 */

export type CourseCategory = 'Academic Coaching' | 'Computer Education' | 'Additional Program'

export interface CourseItem {
  id: string
  category: CourseCategory
  title: string
  badge: string
  accentBg: string
  shortDescription: string
  whatYouLearn: string[]
  image: string
  iconName:
    | 'BookOpen'
    | 'Compass'
    | 'HelpCircle'
    | 'ClipboardCheck'
    | 'Monitor'
    | 'Laptop'
    | 'Terminal'
    | 'Sparkles'
    | 'Calculator'
    | 'Code2'
    | 'Keyboard'
  /** Set verified values below; leave null to display "Contact us for course details." */
  duration: string | null
  eligibility: string | null
  fee: string | null
}

export interface VerifiedTestimonial {
  id: string
  quote: string
  authorName: string
  authorRole: string
  verifiedSource: string
}

export interface GalleryPhoto {
  id: string
  title: string
  category: 'Classrooms' | 'Teaching Sessions' | 'Student Batches' | 'Course Flyers'
  caption: string
  image: string
  isTemporaryPhoto: boolean
}

export const academyConfig = {
  brand: {
    name: 'Vision Classes & Computer Academy',
    shortName: 'Vision Classes',
    subBrand: 'Computer Academy',
    category: 'Academic Coaching, Computer Education & Skill Development',
    heroHeadline: 'Building Knowledge. Developing Skills. Shaping Futures.',
    heroSupportingText:
      'Empowering students in Muthaval, Bhiwandi through concept-first academic coaching (Std 1st to 12th) and practical, career-ready computer education.',
    footerDescription:
      'A trusted learning institution in Muthaval, Bhiwandi dedicated to Std 1st–12th academic excellence and hands-on computer education.',
  },

  contact: {
    phoneDisplay: '+91 98338 82256',
    phoneHref: 'tel:+919833882256',
    secondaryPhoneDisplay: '+91 88500 86944',
    secondaryPhoneHref: 'tel:+918850086944',
    whatsapp: {
      verified: false,
      numberDigits: '919833882256',
      prefillText:
        'Hello Vision Classes & Computer Academy, I would like to enquire about admissions and courses.',
    },
    verifiedEmail: '' as string,
    address: {
      shopAndBuilding: 'Shop No. 1, Shreyas Apartment, Sonale–Bapgaon Road',
      landmark: 'Near Jai Malhar Office, Muthaval',
      city: 'Bhiwandi',
      state: 'Maharashtra',
      pinCode: '421302',
      country: 'India',
      fullFormatted:
        'Shop No. 1, Shreyas Apartment, Sonale–Bapgaon Road, Near Jai Malhar Office, Muthaval, Bhiwandi, Maharashtra – 421302.',
      shortLocation: 'Near Jai Malhar Office, Muthaval, Bhiwandi',
      googleMapsLink:
        'https://www.google.com/maps/search/?api=1&query=Shop+No+1+Shreyas+Apartment+Sonale+Bapgaon+Road+Near+Jai+Malhar+Office+Muthaval+Bhiwandi+Maharashtra+421302',
      googleMapsEmbedSrc:
        'https://maps.google.com/maps?q=Muthaval,Bhiwandi,Maharashtra,421302&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
    businessTimings: {
      verified: false,
      schedule: [] as { days: string; hours: string }[],
      unverifiedNote: 'Contact us on +91 98338 82256 for current batch & office timings.',
    },
    socialLinks: [] as { platform: string; url: string }[],
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Why Us', href: '#why-choose-us' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],

  programsFlags: {
    abacusOffered: false,
  },

  courses: [
    // 1. Academic Coaching (from verified Academy Flyer)
    {
      id: 'std-1-to-10-coaching',
      category: 'Academic Coaching',
      title: 'Std 1st to 10th Coaching',
      badge: 'Eng / Semi / Marathi',
      accentBg: '#FFD43B',
      shortDescription:
        'Fun, interactive school-level tuition for English, Semi-English, and Marathi medium students building rock-solid basics.',
      whatYouLearn: [
        'All core school subjects (Std 1st to 10th)',
        'English, Semi-English & Marathi medium support',
        'Concept clarity with interactive whiteboard sessions',
        'Regular homework help & school exam prep',
      ],
      image: './images/academy/classroom-writing.jpg',
      iconName: 'BookOpen',
      duration: null,
      eligibility: null,
      fee: null,
    },
    {
      id: 'std-11-12-coaching',
      category: 'Academic Coaching',
      title: 'Std 11th & 12th Coaching',
      badge: 'Sci / Com / Arts',
      accentBg: '#C4B5FD',
      shortDescription:
        'Focused junior-college coaching across Science, Commerce, and Arts streams with clear guidance and assessment.',
      whatYouLearn: [
        'Dedicated stream support: Science, Commerce & Arts',
        'Structured board-oriented answer writing',
        'Topic-by-topic concept mastery & notes',
        'Regular practice tests and doubt solving',
      ],
      image: './images/academy/classroom-textbooks.jpg',
      iconName: 'Compass',
      duration: null,
      eligibility: null,
      fee: null,
    },
    {
      id: 'doubt-clarification',
      category: 'Academic Coaching',
      title: 'Doubt Clarification & Mentoring',
      badge: '1-on-1 Attention',
      accentBg: '#FF6B8B',
      shortDescription:
        'Friendly, approachable faculty sessions where kids & teens can ask any question without hesitation.',
      whatYouLearn: [
        'Personal attention for tricky concepts',
        'Step-by-step guidance at each student’s pace',
        'Bridging foundational learning gaps early',
        'Regular practice & assessment tracking',
      ],
      image: './images/academy/classroom-teacher-whiteboard.jpg',
      iconName: 'HelpCircle',
      duration: null,
      eligibility: null,
      fee: null,
    },

    // 2. Computer Education (from verified Academy Flyers)
    {
      id: 'basic-computer-course',
      category: 'Computer Education',
      title: 'Basic Computer Course',
      badge: 'Beginner Friendly',
      accentBg: '#34D399',
      shortDescription:
        'Kickstart your digital journey from scratch—ideal for school kids, beginners, and first-time computer learners.',
      whatYouLearn: [
        'Operating Windows & computer fundamentals',
        'File management, mouse & keyboard mastery',
        'Safe & smart everyday computer usage',
        'Practical exercises in our AC computer lab',
      ],
      image: './images/academy/flyer-courses-overview.jpg',
      iconName: 'Laptop',
      duration: null,
      eligibility: null,
      fee: null,
    },
    {
      id: 'ms-office-training',
      category: 'Computer Education',
      title: 'MS-Office',
      badge: 'School & Career Skill',
      accentBg: '#FFD43B',
      shortDescription:
        'Hands-on mastery of essential office tools for school projects, college assignments, and workplace productivity.',
      whatYouLearn: [
        'Document creation & formatting skills',
        'Spreadsheets, formulas & data organization',
        'Creative slide presentations for school & work',
        'Guided real-world lab assignments',
      ],
      image: './images/academy/classroom-study.jpg',
      iconName: 'Monitor',
      duration: null,
      eligibility: null,
      fee: null,
    },
    {
      id: 'tally-gst-cpp',
      category: 'Computer Education',
      title: 'Tally (ERP 9 with GST) & C++',
      badge: 'ETH COMPLIT Joint Program',
      accentBg: '#C4B5FD',
      shortDescription:
        'Practical Financial Accounting in Tally.ERP 9 with GST & C++ programming—featured under our ETH Research Lab & Savitribai Phule Pune University joint program.',
      whatYouLearn: [
        'Concepts of Tally, Accounting, Payroll & Taxation',
        'GST Concepts, Journal Entries, Ledgers & Final Accounts',
        'Foundational C++ programming logic & problem solving',
        'University Certificate & free study material (per program)',
      ],
      image: './images/academy/flyer-tally-gst.jpg',
      iconName: 'Terminal',
      duration: null,
      eligibility: null,
      fee: null,
    },
    {
      id: 'web-designing',
      category: 'Computer Education',
      title: 'Web Designing',
      badge: 'Creative Tech',
      accentBg: '#FF6B8B',
      shortDescription:
        'Learn how modern websites are structured and styled—turn creative ideas into clean, working web pages.',
      whatYouLearn: [
        'Page layout structure and modern styling basics',
        'Building clean, multi-section web pages',
        'Hands-on design practice at individual workstations',
        'Creative problem-solving for young tech learners',
      ],
      image: './images/academy/flyer-financial-accounting.jpg',
      iconName: 'Code2',
      duration: null,
      eligibility: null,
      fee: null,
    },
    {
      id: 'computer-typing',
      category: 'Computer Education',
      title: 'Computer Typing',
      badge: 'Speed & Accuracy',
      accentBg: '#34D399',
      shortDescription:
        'Build confident touch-typing speed, finger placement discipline, and accuracy for school and office tasks.',
      whatYouLearn: [
        'Proper finger positioning and posture',
        'Accuracy-first typing drills and rhythm',
        'Speed-building practice sessions',
        'Everyday keyboard shortcuts and fluency',
      ],
      image: './images/academy/classroom-portrait.jpg',
      iconName: 'Keyboard',
      duration: null,
      eligibility: null,
      fee: null,
    },
  ] as CourseItem[],

  additionalAbacusCourse: {
    id: 'abacus-learning',
    category: 'Additional Program',
    title: 'Abacus Learning',
    badge: 'Mental Maths',
    accentBg: '#FFD43B',
    shortDescription:
      'Structured mental arithmetic program supporting concentration, speed, and numerical confidence.',
    whatYouLearn: [
      'Foundational abacus bead handling techniques',
      'Mental calculation accuracy and focus',
      'Listening and visualization exercises',
      'Gradual numerical confidence building',
    ],
    image: './images/academy/classroom-batch-attentive.jpg',
    iconName: 'Calculator',
    duration: null,
    eligibility: null,
    fee: null,
  } as CourseItem,

  whyChooseUs: [
    {
      number: '01',
      title: 'Student-Centred Learning',
      description:
        'Classes designed around how kids and teens actually learn—clear, interactive, and engaging.',
      iconName: 'Users',
      tint: '#FFD43B',
    },
    {
      number: '02',
      title: 'Supportive Teaching Environment',
      description:
        'Friendly mentors who encourage questions and build real confidence from day one.',
      iconName: 'HeartHandshake',
      tint: '#FF6B8B',
    },
    {
      number: '03',
      title: 'Conceptual Understanding',
      description:
        'We focus on truly understanding every topic—never boring, mindless rote memorization.',
      iconName: 'Lightbulb',
      tint: '#34D399',
    },
    {
      number: '04',
      title: 'Practical Computer Education',
      description:
        'Air-conditioned computer lab practice so students build genuine hands-on skills.',
      iconName: 'MonitorCheck',
      tint: '#C4B5FD',
    },
    {
      number: '05',
      title: 'Personal Attention',
      description:
        'Attentive classroom batches where teachers notice every student’s progress and doubts.',
      iconName: 'UserCheck',
      tint: '#E0F2FE',
    },
    {
      number: '06',
      title: 'Academic & Skill Growth',
      description:
        'From Std 1st to 12th academics to computer courses—everything learners need under one roof.',
      iconName: 'GraduationCap',
      tint: '#FFD43B',
    },
  ] as const,

  learningExperience: [
    {
      id: 'teacher-student-interaction',
      title: 'Live Whiteboard Instruction',
      subtitle: 'Interactive Teaching',
      description:
        'Teachers explain concepts step by step on the whiteboard while keeping every bench engaged.',
      image: './images/academy/classroom-teacher-whiteboard.jpg',
      span: 'lg:col-span-7 lg:row-span-2',
      tagBg: '#FFD43B',
    },
    {
      id: 'classroom-writing',
      title: 'Focused Daily Practice',
      subtitle: 'Writing & Problem Solving',
      description:
        'Students practice neatly in their notebooks with bright, comfortable classroom seating.',
      image: './images/academy/classroom-writing.jpg',
      span: 'lg:col-span-5',
      tagBg: '#34D399',
    },
    {
      id: 'classroom-study',
      title: 'Young Learners Corner',
      subtitle: 'Std 1st – 10th Batches',
      description:
        'Supportive classroom sessions where school students build strong study habits together.',
      image: './images/academy/classroom-study.jpg',
      span: 'lg:col-span-5',
      tagBg: '#FF6B8B',
    },
    {
      id: 'classroom-batch',
      title: 'Attentive Group Sessions',
      subtitle: 'Collaborative Learning',
      description:
        'Engaged student batches listening, discussing, and clarifying doubts together.',
      image: './images/academy/classroom-batch-attentive.jpg',
      span: 'lg:col-span-6',
      tagBg: '#C4B5FD',
    },
    {
      id: 'classroom-textbooks',
      title: 'Structured Study & Revision',
      subtitle: 'Textbooks & Assessments',
      description:
        'Guided textbook reading, note preparation, and regular assessments across mediums.',
      image: './images/academy/classroom-textbooks.jpg',
      span: 'lg:col-span-6',
      tagBg: '#E0F2FE',
    },
  ],

  admissionSteps: [
    {
      step: '01',
      title: 'Submit an Enquiry',
      description:
        'Fill out our quick online form or call +91 98338 82256 with the student’s class and course interest.',
      tint: '#FFD43B',
    },
    {
      step: '02',
      title: 'Discuss Learning Goals',
      description:
        'Chat with our team about medium (English / Semi / Marathi), subjects, or computer skill goals.',
      tint: '#34D399',
    },
    {
      step: '03',
      title: 'Pick Your Course & Batch',
      description:
        'Choose the right Std 1st–12th tuition or computer course track and convenient batch timing.',
      tint: '#C4B5FD',
    },
    {
      step: '04',
      title: 'Start Learning!',
      description:
        'Join your batch at Shreyas Apartment, Muthaval and start building confidence from day one.',
      tint: '#FF6B8B',
    },
  ],

  testimonials: {
    showFeedbackInvitationWhenEmpty: true,
    verifiedTestimonials: [] as VerifiedTestimonial[],
  },

  /**
   * ALL 9 genuine uploaded academy photos & flyers displayed cleanly in the Gallery!
   */
  gallery: [
    {
      id: 'real-teacher-whiteboard',
      title: 'Interactive Whiteboard Teaching',
      category: 'Teaching Sessions',
      caption: 'Live classroom session with faculty guiding students at the whiteboard.',
      image: './images/academy/classroom-teacher-whiteboard.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-classroom-portrait',
      title: 'Bright & Cheerful Classroom',
      category: 'Classrooms',
      caption: 'Students focused on writing exercises in our sunlit classroom.',
      image: './images/academy/classroom-portrait.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-classroom-writing',
      title: 'Daily Practice & Writing',
      category: 'Student Batches',
      caption: 'Young learners practicing classwork neatly at yellow study desks.',
      image: './images/academy/classroom-writing.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-classroom-study',
      title: 'Dedicated Study Batch',
      category: 'Classrooms',
      caption: 'Students working diligently through their notebooks and exercises.',
      image: './images/academy/classroom-study.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-classroom-attentive',
      title: 'Attentive Classroom Batch',
      category: 'Student Batches',
      caption: 'Group learning session where students listen and engage actively.',
      image: './images/academy/classroom-batch-attentive.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-classroom-textbooks',
      title: 'Guided Textbook Session',
      category: 'Teaching Sessions',
      caption: 'Structured textbook learning and subject guidance in class.',
      image: './images/academy/classroom-textbooks.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-flyer-courses',
      title: 'Vision Courses & Coaching Overview',
      category: 'Course Flyers',
      caption:
        'Computer Courses (Basic, MS-Office, Tally, C++, Web Designing, Typing) & Std 1st–12th Coaching.',
      image: './images/academy/flyer-courses-overview.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-flyer-tally-gst',
      title: 'Tally ERP 9 with GST Program',
      category: 'Course Flyers',
      caption:
        'Savitribai Phule Pune University & ETH Research Lab Joint Program (COMPLIT) — Tally ERP 9 with GST.',
      image: './images/academy/flyer-tally-gst.jpg',
      isTemporaryPhoto: false,
    },
    {
      id: 'real-flyer-accounting',
      title: 'Certificate in Financial Accounting',
      category: 'Course Flyers',
      caption:
        'ETH COMPLIT Financial Accounting syllabus covering Tally.ERP 9, accounting, payroll, and taxation.',
      image: './images/academy/flyer-financial-accounting.jpg',
      isTemporaryPhoto: false,
    },
  ] as GalleryPhoto[],

  faqs: [
    {
      question: 'What courses and academic coaching programs do you offer?',
      answer:
        'We offer comprehensive school and junior-college coaching from Std 1st to 10th (English, Semi-English, and Marathi mediums) and Std 11th & 12th (Science, Commerce, and Arts), alongside practical computer courses including Basic Computer, MS-Office, Tally (ERP 9 with GST) & C++, Web Designing, and Computer Typing.',
    },
    {
      question: 'How do I enrol or enquire about a course?',
      answer:
        'You can submit your details using the Student & Parent Enquiry Form on this website, call us directly at +91 98338 82256 or +91 88500 86944, or visit our campus at Shop No. 1, Shreyas Apartment, near Jai Malhar Office, Muthaval, Bhiwandi.',
    },
    {
      question: 'Which mediums are supported for school tuition?',
      answer:
        'Our Std 1st to 10th coaching supports English, Semi-English, and Marathi medium students, with dedicated focus on concept clarity, whiteboard instruction, and regular assessments.',
    },
    {
      question: 'Do your computer courses include hands-on practical training?',
      answer:
        'Yes. Students receive practical workstation training in our air-conditioned computer lab. We also offer the ETH COMPLIT joint program (Savitribai Phule Pune University & ETH Research Lab) for Financial Accounting in Tally.ERP 9 with GST and C++.',
    },
    {
      question: 'How can I know the current batch timings and fee structure?',
      answer:
        'Batch schedules and course fees depend on the student’s standard, medium, or computer track. Please call +91 98338 82256 or submit an admission enquiry so our team can share exact timings and details.',
    },
  ] as const,

  images: {
    heroMain: './images/academy/classroom-teacher-whiteboard.jpg',
    heroTopCard: './images/academy/classroom-writing.jpg',
    heroBottomCard: './images/academy/classroom-batch-attentive.jpg',
    aboutPortrait: './images/academy/classroom-portrait.jpg',
    aboutSecondary: './images/academy/classroom-study.jpg',
  },
} as const
