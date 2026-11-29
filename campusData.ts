export interface StatItem {
  id: string
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
  sublabel: string
}

export interface FeatureItem {
  id: string
  title: string
  description: string
  detail: string
  metric: string
  iconName:
    | 'Sparkles'
    | 'CalendarClock'
    | 'BookOpenCheck'
    | 'Compass'
    | 'BellRing'
    | 'ShieldCheck'
  accent: 'blue' | 'purple' | 'indigo'
}

export interface HowItWorksStep {
  step: string
  title: string
  description: string
  previewTitle: string
  previewItems: string[]
  badge: string
}

export type ModuleCategory = 'all' | 'academics' | 'campus-life' | 'operations'

export interface CampusModule {
  id: string
  name: string
  shortDesc: string
  category: Exclude<ModuleCategory, 'all'>
  phase: string
  status: 'Interactive Preview' | 'Core Engine' | 'Coming Next'
  iconName:
    | 'LayoutDashboard'
    | 'Bot'
    | 'CalendarDays'
    | 'ClipboardList'
    | 'Ticket'
    | 'Megaphone'
    | 'MessageSquareWarning'
    | 'SearchCheck'
    | 'Shield'
  accentGradient: string
  highlights: string[]
  previewRows: {
    title: string
    meta: string
    tag: string
    tagTone: 'blue' | 'purple' | 'emerald' | 'amber'
  }[]
}

export interface AssistantModeConfig {
  id: 'student' | 'academic' | 'operations'
  label: string
  contextNote: string
  prompts: string[]
  welcomeMessage: string
}

export interface AssistantStructuredCard {
  title: string
  rows: { label: string; value: string; badge?: string }[]
}

export interface AssistantReplyPayload {
  text: string
  sources: string[]
  card?: AssistantStructuredCard
}

export const HERO_STATS: StatItem[] = [
  {
    id: 'queries',
    value: 48200,
    suffix: '+',
    label: 'Monthly AI Queries',
    sublabel: 'Resolved across campus',
  },
  {
    id: 'accuracy',
    value: 98.6,
    decimals: 1,
    suffix: '%',
    label: 'Context Precision',
    sublabel: 'Verified against live schedules',
  },
  {
    id: 'latency',
    value: 0.7,
    decimals: 1,
    prefix: '< ',
    suffix: 's',
    label: 'Response Speed',
    sublabel: 'Instant campus answers',
  },
  {
    id: 'modules',
    value: 9,
    suffix: '',
    label: 'Unified Modules',
    sublabel: 'Connected smart workflows',
  },
]

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'context-ai',
    title: 'Context-Aware Campus AI',
    description:
      'Ask naturally about rooms, deadlines, shuttle routes, or policies and receive verified, role-specific answers.',
    detail:
      'Unlike generic chatbots, CampusMate AI indexes your semester timetable, department notices, building maps, and academic calendar so every answer matches your exact campus day.',
    metric: '24/7 Multilingual Support',
    iconName: 'Sparkles',
    accent: 'blue',
  },
  {
    id: 'smart-timetable',
    title: 'Adaptive Smart Timetable',
    description:
      'Real-time room-change alerts, lab conflict detection, and intelligent study-block recommendations.',
    detail:
      'Automatically syncs lecture halls, professor office hours, and exam schedules, surfacing walking time estimates and instant alerts whenever a venue moves.',
    metric: 'Zero Missed Lectures',
    iconName: 'CalendarClock',
    accent: 'purple',
  },
  {
    id: 'assignment-copilot',
    title: 'Assignment Priority Co-Pilot',
    description:
      'Breaks down upcoming coursework by weight, deadline urgency, and estimated effort so you stay ahead.',
    detail:
      'Tracks lab submissions, team milestones, and rubric checklists in one calm timeline while suggesting optimal focus windows between classes.',
    metric: '3.2h Saved Weekly',
    iconName: 'BookOpenCheck',
    accent: 'indigo',
  },
  {
    id: 'campus-navigation',
    title: 'Unified Campus Services',
    description:
      'Submit maintenance tickets, track Lost & Found items, and RSVP to university hackathons without portal hopping.',
    detail:
      'Replaces fragmented spreadsheets and legacy portals with one cohesive glass interface for events, complaints, library occupancy, and student support.',
    metric: '9 Integrated Portals',
    iconName: 'Compass',
    accent: 'blue',
  },
  {
    id: 'live-alerts',
    title: 'Instant Announcements & Events',
    description:
      'Filtered campus broadcasts that highlight what matters to your major, clubs, and semester—never spam.',
    detail:
      'Smart relevance ranking ensures dean notices, career fairs, and club workshops reach the right cohorts with one-tap calendar registration.',
    metric: 'Smart Signal Filtering',
    iconName: 'BellRing',
    accent: 'purple',
  },
  {
    id: 'privacy-first',
    title: 'Role-Based Campus Security',
    description:
      'Strict separation between student personal spaces, faculty announcements, and administrative governance.',
    detail:
      'Built from the ground up for university SSO, audit-ready complaint workflows, and transparent AI citations so students and admins stay in full control.',
    metric: 'FERPA-Aligned Design',
    iconName: 'ShieldCheck',
    accent: 'indigo',
  },
]

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Connect Your Campus Profile',
    description:
      'Select your role—Student, Faculty, or Campus Admin—and link your university department and semester courses in seconds.',
    previewTitle: 'Identity & Cohort Sync',
    badge: 'Takes 30 seconds',
    previewItems: [
      'B.S. Computer Science • Semester 5 synced',
      '4 enrolled courses + 2 lab sections loaded',
      'Club interests: AI Society, Robotics Lab',
    ],
  },
  {
    step: '02',
    title: 'Unify Schedules, Deadlines & Alerts',
    description:
      'CampusMate AI weaves your timetable, assignment due dates, campus events, and support services into one live knowledge graph.',
    previewTitle: 'Live Context Engine',
    badge: 'Real-time updates',
    previewItems: [
      'CS-301 moved from Hall A4 → Innovation Wing B2',
      'Algorithms Problem Set #4 due Thu 11:59 PM',
      'Library Quiet Floor 3: 68% seats available',
    ],
  },
  {
    step: '03',
    title: 'Ask Anything & Take Instant Action',
    description:
      'Chat with your AI orb, preview free study slots, file a facility ticket, or RSVP to campus events from a single fluid prompt.',
    previewTitle: 'Actionable AI Responses',
    badge: 'Instant execution',
    previewItems: [
      'Generated 90-min study plan between 2:00–3:30 PM',
      'RSVP confirmed for Annual AI Demo Day',
      'Lost & Found match alert queued for Blue HydroFlask',
    ],
  },
]

export const ASSISTANT_MODES: AssistantModeConfig[] = [
  {
    id: 'student',
    label: 'Student Mode',
    contextNote: 'Maya Lin • B.S. Computer Science • Fall Week 11',
    welcomeMessage:
      'Good morning, Maya! Your next lecture (CS-301 Distributed Systems) starts in 18 minutes at Innovation Hall B2. Want a quick prep summary or today’s full schedule?',
    prompts: [
      "What's my schedule for today?",
      'Prioritize my assignments due this week',
      'Find quiet study rooms open right now',
      'Report lost AirPods Pro in Central Library',
    ],
  },
  {
    id: 'academic',
    label: 'Events & Notices',
    contextNote: 'Campus Pulse • 14 Active Events • 3 Priority Notices',
    welcomeMessage:
      'Campus Pulse is live. There are 3 high-priority academic announcements and an AI Hackathon kickoff tonight at 6:00 PM. How can I help?',
    prompts: [
      'Summarize today’s campus announcements',
      'Show tech & career events this week',
      'When is the Course Add/Drop deadline?',
    ],
  },
  {
    id: 'operations',
    label: 'Campus Ops & Admin',
    contextNote: 'Operations Console • 98.4% SLA • 12 Open Tickets',
    welcomeMessage:
      'Campus Operations Assistant ready. I can summarize open maintenance tickets, Lost & Found matches, or live shuttle & hall utilization.',
    prompts: [
      'Show urgent facility complaints today',
      'Check Shuttle Route B & Library occupancy',
      'Draft a campus-wide weather advisory',
    ],
  },
]

export function generateAssistantReply(prompt: string): AssistantReplyPayload {
  const q = prompt.toLowerCase()

  if (q.includes('schedule') || q.includes('class') || q.includes('lecture') || q.includes('today')) {
    return {
      text: "Here is your synced schedule for today. Heads up: CS-301 shifted from Hall A4 to Innovation Hall B2 due to AV upgrades, leaving you a 90-minute focus window at 1:30 PM.",
      sources: ['Timetable Engine', 'Room Registry'],
      card: {
        title: "Today's Smart Timetable • Thursday",
        rows: [
          { label: '09:30 AM', value: 'CS-301 Distributed Systems • Innovation B2', badge: 'Room Updated' },
          { label: '11:30 AM', value: 'MATH-240 Linear Optimization • Turing 104', badge: 'On Time' },
          { label: '01:30 PM', value: 'AI Suggested Deep-Work Slot • Library 3F', badge: 'Focus Block' },
          { label: '03:30 PM', value: 'DES-210 Human-AI Interaction Lab • Studio 2', badge: 'Lab' },
        ],
      },
    }
  }

  if (q.includes('assignment') || q.includes('deadline') || q.includes('prioritize') || q.includes('homework')) {
    return {
      text: 'I ranked your active coursework by submission urgency and grade weight. Tackling the Distributed Systems Raft Lab first frees up your weekend for the Capstone prototype.',
      sources: ['Assignments Tracker', 'Course Syllabi'],
      card: {
        title: 'AI Priority Queue (Next 5 Days)',
        rows: [
          { label: 'High • 20%', value: 'CS-301 Raft Consensus Lab', badge: 'Due Tomorrow' },
          { label: 'Medium • 15%', value: 'MATH-240 Simplex Problem Set #4', badge: 'Due Mon' },
          { label: 'Team • 25%', value: 'DES-210 Interactive Prototype Deck', badge: 'Due Wed' },
        ],
      },
    }
  }

  if (q.includes('study') || q.includes('room') || q.includes('quiet') || q.includes('library')) {
    return {
      text: 'Central Library Quiet Floor 3 currently has the lowest noise index and 18 open desk pods with power outlets. I can also reserve Pod 3B for 2 hours if you’d like.',
      sources: ['Smart Occupancy Sensors', 'Library Booking'],
      card: {
        title: 'Live Quiet Study Spaces',
        rows: [
          { label: 'Library Floor 3', value: '18 / 60 seats free • Whisper Zone', badge: 'Best Match' },
          { label: 'Innovation Pod 2C', value: 'Available until 4:00 PM • Whiteboard', badge: 'Bookable' },
          { label: 'Engineering Atrium', value: '82% full • Moderate ambient noise', badge: 'Busy' },
        ],
      },
    }
  }

  if (q.includes('lost') || q.includes('airpods') || q.includes('found')) {
    return {
      text: 'I logged a Lost & Found draft for your AirPods Pro near Central Library and checked today’s intake. Good news: 1 matching white case was turned in at the North Desk 40 minutes ago!',
      sources: ['Lost & Found Registry', 'Campus Security Desk'],
      card: {
        title: 'Lost & Found Instant Match',
        rows: [
          { label: 'Item #LF-408', value: 'White Wireless Earbuds Case • Found 2F Reading Room', badge: '94% Match' },
          { label: 'Pickup Desk', value: 'Student Union Ground Floor • Open until 8:00 PM', badge: 'Verify ID' },
        ],
      },
    }
  }

  if (q.includes('announcement') || q.includes('notice') || q.includes('deadline') || q.includes('add/drop')) {
    return {
      text: 'Here are the 3 verified campus announcements affecting Computer Science & Engineering students this week, including Friday’s course withdrawal cutoff.',
      sources: ['Registrar Notices', 'Dean of Students'],
      card: {
        title: 'Priority Campus Broadcasts',
        rows: [
          { label: 'Academic', value: 'Course Add/Drop & Pass-Fail window closes Fri 5:00 PM', badge: 'Action Req' },
          { label: 'Facilities', value: 'Science Annex HVAC maintenance Sat 7 AM – 11 AM', badge: 'Advisory' },
          { label: 'Career', value: 'Spring Tech Internship Resume Clinic • Career Hub', badge: 'Open' },
        ],
      },
    }
  }

  if (q.includes('event') || q.includes('hackathon') || q.includes('club')) {
    return {
      text: 'Three curated campus events match your AI & Design profile this week. Want me to reserve your spot for tonight’s AI Demo Night?',
      sources: ['Campus Events Hub', 'Student Union'],
      card: {
        title: 'Recommended Campus Events',
        rows: [
          { label: 'Tonight 6:00 PM', value: 'CampusMate AI Demo Night • Auditorium A', badge: '42 seats left' },
          { label: 'Sat 10:00 AM', value: '24-Hour Smart Campus Hackathon • Makerspace', badge: 'Free Pizza' },
          { label: 'Tue 4:30 PM', value: 'Founder Fireside Chat • Innovation Lounge', badge: 'RSVP Open' },
        ],
      },
    }
  }

  if (q.includes('complaint') || q.includes('ticket') || q.includes('shuttle') || q.includes('admin') || q.includes('weather')) {
    return {
      text: 'Campus operations are running smoothly at 98.4% SLA. Shuttle Route B is running every 6 minutes, and 2 urgent facility tickets are already assigned to engineering crews.',
      sources: ['Admin Telemetry', 'Facility Helpdesk'],
      card: {
        title: 'Campus Operations Snapshot',
        rows: [
          { label: 'Ticket #CMP-912', value: 'Projector flicker in Hall C1 • Technician en route', badge: 'In Progress' },
          { label: 'Shuttle Route B', value: 'Arriving at Main Gate in 3 mins • Electric Bus #4', badge: 'On Schedule' },
          { label: 'Helpdesk SLA', value: 'Median resolution time: 2h 15m today', badge: 'Healthy' },
        ],
      },
    }
  }

  return {
    text: `I analyzed "${prompt}" across your synced campus context. Everything from your Fall timetable, coursework deadlines, campus events, and facility services is connected and ready—try asking about today's classes, assignment priorities, open study spots, or Lost & Found!`,
    sources: ['CampusMate Core AI', 'Unified Campus Graph'],
    card: {
      title: 'Quick Campus Context',
      rows: [
        { label: 'Next Class', value: 'CS-301 Distributed Systems • Innovation B2 (18m)', badge: 'Synced' },
        { label: 'Top Deadline', value: 'Raft Consensus Lab • Due Tomorrow 11:59 PM', badge: 'Priority' },
      ],
    },
  }
}

export const CAMPUS_MODULES: CampusModule[] = [
  {
    id: 'student-dashboard',
    name: 'Student Dashboard',
    shortDesc:
      'Your unified command center combining today’s lectures, GPA pulse, focus blocks, and quick AI actions.',
    category: 'academics',
    phase: 'Module 01',
    status: 'Interactive Preview',
    iconName: 'LayoutDashboard',
    accentGradient: 'from-blue-600 to-indigo-600',
    highlights: [
      'Personalized morning briefing powered by CampusMate AI',
      'Live attendance, credit progress & next-class countdown',
      'One-tap focus timer and campus shuttle status',
    ],
    previewRows: [
      { title: 'Next Lecture: CS-301 Distributed Systems', meta: 'Innovation Hall B2 • Starts in 18 mins', tag: 'Up Next', tagTone: 'blue' },
      { title: 'Weekly Focus Score: 92 / 100', meta: '4 of 5 study blocks completed on schedule', tag: '+8% vs last wk', tagTone: 'emerald' },
      { title: 'Pending Action: Confirm Lab Partner', meta: 'DES-210 Human-AI Studio • Group #4', tag: 'Action Req', tagTone: 'amber' },
    ],
  },
  {
    id: 'ai-assistant',
    name: 'AI Assistant',
    shortDesc:
      'Conversational campus intelligence with verified citations across timetables, docs, maps, and services.',
    category: 'academics',
    phase: 'Module 02',
    status: 'Core Engine',
    iconName: 'Bot',
    accentGradient: 'from-indigo-600 to-purple-600',
    highlights: [
      'Natural language queries across all 9 campus modules',
      'Voice & quick-chip prompts for on-the-go mobile use',
      'Actionable cards that book rooms or log tickets directly',
    ],
    previewRows: [
      { title: 'Prompt: "Summarize CS-301 Week 11 syllabus"', meta: 'Extracted 4 key topics & 2 recommended papers', tag: '0.6s reply', tagTone: 'purple' },
      { title: 'Prompt: "Find open study pods near North Gate"', meta: 'Matched Library 3F & Innovation Pod 2C', tag: 'Live Sensors', tagTone: 'blue' },
      { title: 'Prompt: "Draft advisor email for project extension"', meta: 'Tone-calibrated template ready to send', tag: 'Co-Pilot', tagTone: 'emerald' },
    ],
  },
  {
    id: 'timetable',
    name: 'Timetable',
    shortDesc:
      'Dynamic weekly class grid with room-change notifications, walking times, and smart free-slot detection.',
    category: 'academics',
    phase: 'Module 03',
    status: 'Interactive Preview',
    iconName: 'CalendarDays',
    accentGradient: 'from-blue-500 to-cyan-500',
    highlights: [
      'Instant push alerts when lecture halls or lab times move',
      'Color-coded lectures, tutorials, labs & AI study blocks',
      'Exportable iCal / Google Calendar sync',
    ],
    previewRows: [
      { title: '09:30 – 10:45 • CS-301 Distributed Systems', meta: 'Prof. Elena Vance • Innovation Hall B2', tag: 'Room Changed', tagTone: 'amber' },
      { title: '11:30 – 12:45 • MATH-240 Linear Optimization', meta: 'Prof. R. Kapoor • Turing Building 104', tag: 'Confirmed', tagTone: 'emerald' },
      { title: '03:30 – 05:00 • DES-210 Human-AI Lab', meta: 'Design Studio 2 • Bring laptop & prototype', tag: 'Lab', tagTone: 'purple' },
    ],
  },
  {
    id: 'assignments',
    name: 'Assignments',
    shortDesc:
      'Deadline intelligence that prioritizes coursework by grade weight, difficulty, and time remaining.',
    category: 'academics',
    phase: 'Module 04',
    status: 'Interactive Preview',
    iconName: 'ClipboardList',
    accentGradient: 'from-violet-600 to-purple-600',
    highlights: [
      'Automated urgency scoring & milestone checklists',
      'AI rubric breakdown and study-hour estimator',
      'Team submission tracking with peer status',
    ],
    previewRows: [
      { title: 'Raft Consensus Lab Implementation', meta: 'CS-301 • Weight: 20% • Progress: 75%', tag: 'Due Tomorrow', tagTone: 'amber' },
      { title: 'Simplex Optimization Problem Set #4', meta: 'MATH-240 • Weight: 15% • Progress: 40%', tag: 'Due Mon', tagTone: 'blue' },
      { title: 'Interactive Prototype Walkthrough', meta: 'DES-210 • Group of 3 • Progress: 90%', tag: 'Almost Done', tagTone: 'emerald' },
    ],
  },
  {
    id: 'events',
    name: 'Events',
    shortDesc:
      'Discover hackathons, guest lectures, club nights, and career fairs curated to your interests.',
    category: 'campus-life',
    phase: 'Module 05',
    status: 'Interactive Preview',
    iconName: 'Ticket',
    accentGradient: 'from-blue-600 to-purple-600',
    highlights: [
      'One-tap RSVP with instant QR pass generation',
      'Personalized event feed based on major & societies',
      'Real-time seat capacity & friend attendance indicators',
    ],
    previewRows: [
      { title: 'CampusMate AI Fall Demo Night', meta: 'Today, 6:00 PM • Main Auditorium A • 210 attending', tag: '42 seats left', tagTone: 'purple' },
      { title: 'Smart Campus 24h Hackathon', meta: 'Saturday, 10:00 AM • Engineering Makerspace', tag: 'Teams Open', tagTone: 'blue' },
      { title: 'Tech Career & Internship Fair', meta: 'Next Wed, 11:00 AM • Grand Atrium • 38 companies', tag: 'RSVP Open', tagTone: 'emerald' },
    ],
  },
  {
    id: 'announcements',
    name: 'Announcements',
    shortDesc:
      'Noise-free, AI-summarized official broadcasts from the Registrar, Faculty, and Student Union.',
    category: 'campus-life',
    phase: 'Module 06',
    status: 'Interactive Preview',
    iconName: 'Megaphone',
    accentGradient: 'from-indigo-500 to-blue-600',
    highlights: [
      'TL;DR AI bullet summaries on lengthy policy PDFs',
      'Department & year-level targeting so feeds stay clean',
      'Verified official badge prevents misinformation',
    ],
    previewRows: [
      { title: 'Spring Registration & Add/Drop Cutoff', meta: 'Office of the Registrar • Posted 2h ago', tag: 'High Priority', tagTone: 'amber' },
      { title: 'Central Library Extended Finals Hours (24/7)', meta: 'University Libraries • Effective Dec 1–18', tag: 'Campus Life', tagTone: 'blue' },
      { title: 'Electric Shuttle Route B Frequency Boost', meta: 'Campus Transit • Now every 6 mins', tag: 'Transit', tagTone: 'emerald' },
    ],
  },
  {
    id: 'complaints',
    name: 'Complaints',
    shortDesc:
      'Frictionless facility, Wi-Fi, and hostel issue reporting with transparent status tracking and SLAs.',
    category: 'operations',
    phase: 'Module 07',
    status: 'Interactive Preview',
    iconName: 'MessageSquareWarning',
    accentGradient: 'from-purple-600 to-pink-600',
    highlights: [
      'AI auto-routes tickets to Electrical, IT, or Facilities',
      'Photo upload & live technician progress timeline',
      'Anonymous feedback channel with escalation protection',
    ],
    previewRows: [
      { title: '#CMP-912 • Projector Flicker in Hall C1', meta: 'Assigned to AV Support • ETA 20 mins', tag: 'In Progress', tagTone: 'blue' },
      { title: '#CMP-907 • Dorm West Wing Wi-Fi Dropouts', meta: 'Network Ops • Access point firmware patched', tag: 'Resolved', tagTone: 'emerald' },
      { title: '#CMP-915 • Water Cooler Filter Alert (Lab 2F)', meta: 'Facilities Desk • Logged 15 mins ago', tag: 'Queued', tagTone: 'amber' },
    ],
  },
  {
    id: 'lost-and-found',
    name: 'Lost & Found',
    shortDesc:
      'AI visual & description matching that reconnects lost campus belongings with owners in minutes.',
    category: 'campus-life',
    phase: 'Module 08',
    status: 'Interactive Preview',
    iconName: 'SearchCheck',
    accentGradient: 'from-cyan-600 to-blue-600',
    highlights: [
      'Smart keyword & location radius matching',
      'Verified campus ID handoff at Student Union desks',
      'Instant push notification when a match is posted',
    ],
    previewRows: [
      { title: 'White Earbuds Case (AirPods Pro)', meta: 'Found at Central Library 2F • 40 mins ago', tag: '94% Match', tagTone: 'emerald' },
      { title: 'Matte Blue HydroFlask w/ CS Stickers', meta: 'Found at Turing Hall 104 • Yesterday', tag: 'At North Desk', tagTone: 'blue' },
      { title: 'USB-C 96W MacBook Charger', meta: 'Reported lost near Innovation Café', tag: 'Searching', tagTone: 'amber' },
    ],
  },
  {
    id: 'admin-dashboard',
    name: 'Admin Dashboard',
    shortDesc:
      'Real-time campus telemetry for staff: ticket SLAs, broadcast reach, crowd flow, and AI health.',
    category: 'operations',
    phase: 'Module 09',
    status: 'Coming Next',
    iconName: 'Shield',
    accentGradient: 'from-slate-800 via-blue-700 to-purple-700',
    highlights: [
      'Live complaint SLA heatmaps across campus buildings',
      'One-click targeted emergency & academic broadcasts',
      'AI knowledge base freshness & citation audit logs',
    ],
    previewRows: [
      { title: 'Campus Ticket Resolution SLA: 98.4%', meta: '142 resolved this week • 2h 15m avg turnaround', tag: 'Optimal', tagTone: 'emerald' },
      { title: 'Peak Library & Dining Occupancy: 71%', meta: 'Smart crowd balancing advisory active', tag: 'Live Telemetry', tagTone: 'blue' },
      { title: 'AI Knowledge Sync: 100% Up to Date', meta: 'Last indexed Registrar & Transit feeds 4m ago', tag: 'Verified', tagTone: 'purple' },
    ],
  },
]
