export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'mobile' | 'web' | 'open-source';
  featured: boolean;
  tags: string[];
  metrics: string;
  image: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: {
    challenge: string;
    solution: string;
    architecture: string[];
  };
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export const portfolioData = {
  profile: {
    name: 'Hriday Chowdhury',
    role: 'Senior React Native & Full-Stack Engineer',
    headline: 'Architecting high-performance cross-platform mobile apps and modern web systems.',
    location: 'India · Available Worldwide (Remote / Hybrid)',
    status: 'Open to new roles & high-impact projects',
    bio: "Passionate engineer with 6+ years of specialized experience in React Native, TypeScript, and modern distributed systems. I build fluid 60/120 FPS mobile experiences with robust offline-first backends and meticulous design fidelity.",
    email: 'hridayc23@gmail.com',
    phone: '+91 8257928429',
    github: 'https://github.com/Hriday-11',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    resumeUrl: '#',
  },

  skills: [
    {
      title: 'Mobile Architecture',
      icon: 'Smartphone',
      skills: [
        { name: 'React Native & Expo', level: 98, experience: '6 yrs', highlight: true },
        { name: 'React Native Reanimated & Skia', level: 92, experience: '4 yrs', highlight: true },
        { name: 'Native Modules (Swift / Kotlin)', level: 85, experience: '3 yrs' },
      ],
    },
    {
      title: 'Web & Frontend',
      icon: 'Globe',
      skills: [
        { name: 'React & React Native for Web', level: 96, experience: '6 yrs', highlight: true },
        { name: 'TypeScript', level: 95, experience: '5 yrs', highlight: true },
        { name: 'Next.js & SSR', level: 90, experience: '4 yrs' },
        { name: 'State Management (Zustand, Redux)', level: 94, experience: '5 yrs' },
      ],
    },
    {
      title: 'Backend & Cloud',
      icon: 'Server',
      skills: [
        { name: 'Node.js & Express / NestJS', level: 88, experience: '5 yrs' },
        { name: 'PostgreSQL, Prisma & Redis', level: 85, experience: '4 yrs' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'women-safety',
      title: 'Women Safety Alert · SOS & Guardian Track',
      tagline: 'Instant emergency alert system with live GPS tracking, shake-to-SOS trigger, and automated SMS broadcasting.',
      description: 'A mission-critical personal safety mobile application designed to protect users in distress through real-time geolocation tracking, instant SOS alerts to trusted contacts and emergency services, loud siren alarms, and background voice recording.',
      category: 'mobile',
      featured: true,
      tags: ['React Native', 'Expo', 'Background Geolocation', 'SMS Gateway', 'Sensors & Accelerometer', 'Audio Recording'],
      metrics: 'Instant <1s SOS Dispatch',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
      highlights: [
        'Shake-to-trigger SOS gesture using native accelerometer even when the device is locked',
        'Real-time live GPS breadcrumb sharing with 5+ emergency contacts and police control room',
        'Offline emergency mode that triggers automated SMS alerts and loud safety siren',
      ],
      liveUrl: 'https://github.com/Hriday-11',
      githubUrl: 'https://github.com/Hriday-11',
      caseStudy: {
        challenge: 'Ensuring reliable background location tracking and emergency signal dispatch even under extreme battery optimization on Android devices.',
        solution: 'Implemented native foreground services with persistent wake-locks and queued SMS retry pipelines.',
        architecture: ['Background Foreground Location Service', 'Hardware Accelerometer Worklets', 'Multi-channel SMS & Push Failover'],
      },
    },
    {
      id: 'jobify-tripura',
      title: 'Jobify · Tripura Employment Marketplace',
      tagline: 'Tripura’s native job discovery & recruitment platform connecting local job seekers with employers.',
      description: 'A localized cross-platform employment exchange built specifically for Tripura. Enables local businesses and job seekers to post vacancies, search verified roles, apply with 1-click auto-generated resumes, and communicate directly via real-time recruiter chat.',
      category: 'mobile',
      featured: true,
      tags: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase Auth', 'Zustand', 'REST APIs'],
      metrics: '10K+ Local Job Matches',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
      highlights: [
        'Localized multi-district job categorizations (Agartala, Udaipur, Dharmanagar, Kailashahar)',
        'Direct in-app messaging between hiring managers and applicants with instant status alerts',
        'Automated mobile resume builder with PDF export and WhatsApp application sharing',
      ],
      liveUrl: 'https://github.com/Hriday-11',
      githubUrl: 'https://github.com/Hriday-11',
      caseStudy: {
        challenge: 'Handling fluctuating 2G/3G network conditions across hilly and rural areas of Tripura without interrupting job browsing or applications.',
        solution: 'Architected local SQLite caching with optimistic application submission queues.',
        architecture: ['Offline-first SQLite application cache', 'Optimistic UI state mutations', 'Lightweight JWT authentication'],
      },
    },
    {
      id: 'youtube-clone',
      title: 'YouTube Clone · Hifi Video Streaming',
      tagline: 'High-performance video streaming mobile app with custom player controls, PiP, and background playback.',
      description: 'A full-featured YouTube mobile client replica featuring seamless video playback, floating gesture-driven mini-player, channel subscriptions, live search autocomplete, category filtering, and dark/light OLED playback themes.',
      category: 'mobile',
      featured: true,
      tags: ['React Native', 'React Native Video', 'YouTube Data API', 'Reanimated 3', 'TypeScript'],
      metrics: '60 FPS Fluid Player Gestures',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=900&q=80',
      highlights: [
        'Interactive swipe-down gesture to minimize video into a floating bottom-right mini-player',
        'Zero-buffering adaptive bitrate playback with custom seekbar and double-tap to skip',
        'Full channel profile feeds, comment threads, and playlist management',
      ],
      liveUrl: 'https://github.com/Hriday-11',
      githubUrl: 'https://github.com/Hriday-11',
      caseStudy: {
        challenge: 'Maintaining uninterrupted audio and video stream playback while the user explores related videos in the background feed.',
        solution: 'Built custom gesture worklets with Reanimated and shared video texture layers.',
        architecture: ['Reanimated 3 gesture mini-player', 'YouTube V3 API integration', 'Shared element video transitions'],
      },
    },
    {
      id: 'food-delivery',
      title: 'FoodieHub · On-Demand Food Delivery',
      tagline: 'Real-time restaurant ordering app with live delivery driver tracking, menu customizers, and instant checkout.',
      description: 'An end-to-end food ordering and courier tracking mobile app featuring interactive restaurant menus, ingredient add-on modifiers, live delivery partner GPS map tracking with route polyline calculation, and integrated payment gateways.',
      category: 'mobile',
      featured: true,
      tags: ['React Native', 'Google Maps API', 'Socket.io', 'Redux Toolkit', 'Razorpay', 'Tailwind RN'],
      metrics: '150+ Partner Restaurants',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
      highlights: [
        'Live delivery partner GPS marker animation on Google Maps using bezier curves',
        'Multi-item cart builder with dynamic variant pricing, coupon engine, and instant tax calculation',
        'Real-time order stage notifications (Order Placed -> Kitchen Preparing -> Out for Delivery)',
      ],
      liveUrl: 'https://github.com/Hriday-11',
      githubUrl: 'https://github.com/Hriday-11',
      caseStudy: {
        challenge: 'Rendering fluid delivery driver vehicle movement without jumping markers or heavy re-renders.',
        solution: 'Applied spherical interpolation (slerp) on GPS coordinate packets with WebSocket delta streaming.',
        architecture: ['WebSocket live coordinate stream', 'Google Maps Native SDK polyline rendering', 'Cart persistence with Redux Toolkit'],
      },
    },
  ] as Project[],

  experience: [
    {
      period: 'Internship',
      role: 'Software Engineering Intern',
      company: 'Software World',
      location: 'India · Remote',
      type: 'Internship',
      description: 'Hands-on software and mobile engineering internship focusing on frontend architecture, responsive React & React Native user interfaces, and API integrations.',
      achievements: [
        'Built responsive, accessible cross-platform UI components in React Native and TypeScript',
        'Collaborated with engineering mentors to debug, optimize application workflows, and improve component state management',
        'Integrated RESTful endpoints with optimistic UI updates and local data caching',
      ],
      tech: ['React Native', 'React', 'TypeScript', 'JavaScript', 'REST APIs', 'Git'],
    },
    {
      period: 'Internship',
      role: 'IoT & Embedded Systems Intern',
      company: 'NIELIT (National Institute of Electronics & IT)',
      location: 'Agartala, Tripura',
      type: 'Internship',
      description: 'Specialized engineering internship working on Internet of Things (IoT) hardware prototyping, embedded microcontrollers, sensor networking, and telemetry data transmission.',
      achievements: [
        'Configured and programmed microcontrollers (ESP32/Arduino) with environmental and telemetry sensors',
        'Engineered real-time wireless data pipelines connecting IoT edge sensors to mobile and web monitoring interfaces',
        'Implemented automated threshold detection and alert triggering mechanisms for hardware telemetry',
      ],
      tech: ['IoT (Internet of Things)', 'Embedded Systems', 'Sensors & Actuators', 'Arduino / ESP32', 'C / C++', 'Python'],
    },
  ] as ExperienceItem[],
};
