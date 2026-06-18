export const siteContent = {
  meta: {
    title: "英会話 — Tokyo's Boldest English School",
    description: "No more textbook drills. No more fear. Just real conversations that get you fluent — fast. Native teachers. Flexible schedule. Results guaranteed.",
  },
  
  header: {
    logo: "英会話",
    nav: [
      { label: "WHY US", href: "#why" },
      { label: "COURSES", href: "#courses" },
      { label: "PRICING", href: "#pricing" },
      { label: "CONTACT", href: "#contact" },
    ],
    cta: "BOOK FREE TRIAL",
  },
  
  hero: {
    badge: "🎯 TOKYO'S BOLDEST ENGLISH SCHOOL",
    headline: "Start Speaking English ",
    headlineAccent: "Today",
    subtext: "No more textbook drills. No more fear. Just real conversations that get you fluent — fast. Native teachers. Flexible schedule. Results guaranteed.",
    primaryCta: "BOOK FREE TRIAL",
    secondaryCta: "See Our Courses →",
    socialProof: "★★★★★ 4.9/5 from 2,400+ students",
    testimonial: {
      quote: "I got the job at Google Tokyo. This school changed my life.",
      author: "Kenji T.",
      role: "Software Engineer",
      initials: "KT",
    },
  },
  
  why: {
    overline: "WHY 英会話",
    headline: "We're Not Your Average English School",
    cards: [
      {
        icon: "Users",
        title: "Native & Bilingual Teachers",
        description: "Learn from instructors who actually speak English every day — not just teach it. Real accents. Real slang. Real fluency.",
      },
      {
        icon: "Calendar",
        title: "Schedule That Works For You",
        description: "7am to 10pm, seven days a week. Book lessons 24 hours in advance. Cancel free up to 6 hours before. Life happens — we get it.",
      },
      {
        icon: "TrendingUp",
        title: "Proven Results, Fast",
        description: "Average student improves 2 CEFR levels in 6 months. We track your progress weekly and adjust your curriculum in real-time.",
      },
      {
        icon: "MessageCircle",
        title: "Conversation-First Method",
        description: "No grammar drills. No textbook memorization. You speak from day one. Build confidence through real dialogue, not tests.",
      },
    ],
  },
  
  courses: {
    overline: "LESSONS & COURSES",
    headline: "Pick Your Path to Fluency",
    subtext: "Whether you're prepping for a job interview or just want to travel confidently, we've got a course built for your goal.",
    courses: [
      {
        tag: "MOST POPULAR",
        title: "Business English Mastery",
        description: "Nail presentations, meetings, and negotiations. Perfect for professionals climbing the corporate ladder.",
        duration: "12 weeks",
        format: "1-on-1 + Group",
        level: "Intermediate+",
        image: "https://images.unsplash.com/photo-1560439513-74b037a25d84?auto=format&fit=crop&w=800&q=80",
      },
      {
        tag: "BEGINNER FRIENDLY",
        title: "Everyday Conversation",
        description: "Go from zero to ordering coffee, making friends, and holding real conversations with confidence.",
        duration: "8 weeks",
        format: "Small Group",
        level: "Beginner",
        image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80",
      },
      {
        tag: "INTENSIVE",
        title: "TOEIC/TOEFL Bootcamp",
        description: "Hit your target score. Fast-track test prep with proven strategies and real practice tests.",
        duration: "6 weeks",
        format: "1-on-1",
        level: "All Levels",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      },
      {
        tag: "NEW",
        title: "Interview Ready",
        description: "Land your dream job. Mock interviews, industry vocabulary, and confidence coaching for Japanese professionals.",
        duration: "4 weeks",
        format: "1-on-1",
        level: "Intermediate",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  
  testimonials: {
    overline: "STUDENT VOICES",
    headline: "Real People. Real Progress.",
    testimonials: [
      {
        quote: "I landed a promotion at my company after just 3 months here. My confidence in English meetings went from 0 to 100.",
        author: "Yuki M.",
        role: "Marketing Manager, Sony",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      },
      {
        quote: "Finally, an English school that doesn't treat me like a child. Real conversations, real progress, no boring textbooks.",
        author: "Takeshi N.",
        role: "Software Engineer",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      },
      {
        quote: "I passed TOEFL with 110/120 and got into UCLA. This school is legit. Worth every yen.",
        author: "Sakura I.",
        role: "University Student",
        rating: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
      },
      {
        quote: "The teachers actually care. They remember your goals and push you to hit them. Best investment I've made in myself.",
        author: "Hiroshi K.",
        role: "Startup Founder",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      },
    ],
  },
  
  pricing: {
    overline: "PRICING & PLANS",
    headline: "Simple Pricing. No Hidden Fees.",
    subtext: "All plans include: Free trial lesson • Flexible scheduling • Native teachers • Progress tracking • Cancel anytime",
    plans: [
      {
        name: "Starter",
        price: "¥12,800",
        period: "/month",
        description: "Perfect for beginners testing the waters",
        features: [
          "4 group lessons/month",
          "45-min sessions",
          "Class size: max 6 students",
          "Online or in-person",
          "Free learning materials",
        ],
        cta: "Start Free Trial",
        highlighted: false,
      },
      {
        name: "Professional",
        price: "¥32,800",
        period: "/month",
        description: "Our most popular plan for serious learners",
        features: [
          "8 private lessons/month",
          "60-min sessions",
          "1-on-1 with native teacher",
          "Custom curriculum",
          "Online or in-person",
          "Priority scheduling",
          "Weekly progress reports",
        ],
        cta: "Start Free Trial",
        highlighted: true,
        badge: "BEST VALUE",
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "For teams and corporate training",
        features: [
          "Unlimited team members",
          "Custom schedule",
          "On-site or online",
          "Dedicated account manager",
          "Quarterly assessments",
          "Bulk discounts available",
        ],
        cta: "Contact Sales",
        highlighted: false,
      },
    ],
  },
  
  contact: {
    overline: "BOOK NOW",
    headline: "Ready to Start Speaking?",
    subtext: "Book your free trial lesson. No credit card required. No pressure. Just 45 minutes to see if we're the right fit.",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Email Address",
      phonePlaceholder: "Phone Number (optional)",
      levelLabel: "Current English Level",
      levelOptions: [
        "Complete Beginner",
        "Beginner",
        "Intermediate",
        "Advanced",
        "Native/Fluent",
      ],
      goalLabel: "What's Your Goal?",
      goalOptions: [
        "Business English",
        "Daily Conversation",
        "Test Prep (TOEIC/TOEFL)",
        "Job Interview",
        "Travel",
        "Other",
      ],
      submitButton: "BOOK MY FREE TRIAL",
    },
    info: {
      hours: "Open 7 Days a Week",
      hoursDetail: "7:00 AM – 10:00 PM",
      location: "3 Locations in Tokyo",
      locationDetail: "Shibuya • Shinjuku • Roppongi + Online",
      response: "We'll Respond Within 2 Hours",
    },
  },
  
  footer: {
    tagline: "Stop studying English. Start speaking it.",
    social: [
      { platform: "Instagram", href: "#" },
      { platform: "Twitter", href: "#" },
      { platform: "Facebook", href: "#" },
      { platform: "Youtube", href: "#" },
    ],
    links: {
      company: [
        { label: "About Us", href: "#" },
        { label: "Our Teachers", href: "#" },
        { label: "Locations", href: "#" },
        { label: "Careers", href: "#" },
      ],
      resources: [
        { label: "Blog", href: "#" },
        { label: "Free Resources", href: "#" },
        { label: "English Test", href: "#" },
        { label: "FAQs", href: "#" },
      ],
      legal: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cancellation Policy", href: "#" },
      ],
    },
    copyright: "© 2024 英会話. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
