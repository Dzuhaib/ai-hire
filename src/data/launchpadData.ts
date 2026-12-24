export const LAUNCHPAD = {
  name: "AIVIZED AI Launchpad 2027",
  shortName: "AI Launchpad 2027",
  year: "2027",
  tagline: "From Learning AI to Building Real Businesses.",
  cardTagline: "Learn. Build. Validate.",
  url: "https://www.aivized.com/launchpad",
  adminEmail: "aivized.com@gmail.com",
  participantPrefix: "AVZ-LP27",
} as const;

export const LEARNING_LEVELS = [
  { value: "beginner", label: "Beginner — new to AI" },
  { value: "intermediate", label: "Intermediate — building with AI" },
  { value: "advanced", label: "Advanced — shipping AI projects" },
  { value: "professional", label: "Working professional — exploring products" },
] as const;

export const PRIMARY_SKILLS = [
  { value: "ai-ml", label: "AI / Machine Learning" },
  { value: "web", label: "Web Development" },
  { value: "mobile", label: "Mobile / App Development" },
  { value: "data", label: "Data & Analytics" },
  { value: "automation", label: "Automation / No-Code" },
  { value: "design", label: "Design / Product" },
  { value: "business", label: "Business / Marketing" },
  { value: "exploring", label: "Other / Still exploring" },
] as const;

export const REFERRAL_SOURCES = [
  { value: "linkedin", label: "LinkedIn" },
  { value: "instagram", label: "Instagram" },
  { value: "whatsapp", label: "WhatsApp community" },
  { value: "friend", label: "Friend or colleague" },
  { value: "aivized", label: "AIVIZED website" },
  { value: "other", label: "Other" },
] as const;

export const TEAM_LIMITS = {
  minSize: 2,
  maxSize: 4,
  maxTeammates: 3,
} as const;

export const HERO_TRUST_POINTS = [
  "Free to join",
  "Solo or team (2–4 members)",
  "Open to students & developers",
  "Independent AIVIZED initiative",
] as const;

export const HERO_STEPS = [
  { number: "01", title: "Learn the product mindset" },
  { number: "02", title: "Build with AI" },
  { number: "03", title: "Validate with real users" },
  { number: "04", title: "Launch & present" },
] as const;

export const BENEFITS = [
  {
    icon: "compass",
    title: "Practical product direction",
    description:
      "A clear path from a vague idea to a focused product problem worth solving, with a structure you can actually follow.",
  },
  {
    icon: "code",
    title: "AI product development support",
    description:
      "Guidance on choosing tools, scoping an AI-powered build, and turning a prototype into something users can try.",
  },
  {
    icon: "target",
    title: "Idea validation & customer discovery",
    description:
      "Learn how to talk to potential users, test assumptions, and separate useful feedback from polite encouragement.",
  },
  {
    icon: "chart",
    title: "Business model & pricing foundations",
    description:
      "Understand who pays, why they would pay, and how to outline a simple business model without overcomplicating it.",
  },
  {
    icon: "presentation",
    title: "Startup readiness & presentation",
    description:
      "Build a concise story around your product, its users, and its value so you can explain it with confidence.",
  },
  {
    icon: "users",
    title: "Community & peer learning",
    description:
      "Learn alongside other students and developers, exchange feedback, and see how different people approach the same problem.",
  },
  {
    icon: "badge",
    title: "Digital participant card",
    description:
      "Every solo participant or team owner receives a premium downloadable and shareable participant card with a unique ID and verification link.",
  },
  {
    icon: "sparkles",
    title: "AIVIZED resources & updates",
    description:
      "Receive practical resources, program updates, and upcoming community opportunities through the official channels you register with.",
  },
] as const;

export const STAGES = [
  {
    number: "01",
    title: "Learn",
    heading: "Adopt a product mindset",
    description:
      "Move beyond tutorials and features. Start with a real problem, a specific person who has it, and a clear reason why an AI solution is worth building.",
    output: "A focused problem statement and product brief.",
  },
  {
    number: "02",
    title: "Build",
    heading: "Turn the idea into a working prototype",
    description:
      "Scope small, choose practical AI tools, and build the shortest path to something a real user can test and respond to.",
    output: "A working AI product prototype.",
  },
  {
    number: "03",
    title: "Validate",
    heading: "Put it in front of real users",
    description:
      "Run simple customer conversations and experiments. Learn what people value, what confuses them, and what they would actually pay for.",
    output: "Validation notes and a sharper product decision.",
  },
  {
    number: "04",
    title: "Launch",
    heading: "Present, improve, and launch",
    description:
      "Package your story clearly, present what you learned, and create a practical next step for launching or improving your product.",
    output: "A product pitch and an action plan for the next iteration.",
  },
] as const;

export const ROADMAP = [
  {
    week: "Week 1",
    title: "Discover a real problem",
    focus: "Find a problem worth solving and define the first product scope.",
    activities: [
      "Map a specific audience and their current workaround",
      "Write a one-sentence product hypothesis",
      "Define the smallest useful AI feature set",
    ],
    outcome: "A clear problem statement and a one-page product brief.",
  },
  {
    week: "Week 2",
    title: "Build the first working prototype",
    focus: "Create a small end-to-end AI product that a user can try.",
    activities: [
      "Choose a practical model and tool stack",
      "Build the core workflow before polishing",
      "Prepare a test path for real users",
    ],
    outcome: "A working prototype ready for feedback.",
  },
  {
    week: "Week 3",
    title: "Test and validate",
    focus: "Collect real feedback and make a decision based on evidence.",
    activities: [
      "Run short conversations with potential users",
      "Observe how people interact with the prototype",
      "Separate signal from feature requests",
    ],
    outcome: "A validation summary and a clear build-or-change decision.",
  },
  {
    week: "Week 4",
    title: "Package, present, and launch",
    focus: "Turn your work into a story and a practical next step.",
    activities: [
      "Refine the product around the strongest use case",
      "Create a concise pitch and product walkthrough",
      "Decide what to launch, improve, or test next",
    ],
    outcome: "A product pitch and a next-step plan.",
  },
] as const;

export const AUDIENCES = [
  {
    icon: "graduation",
    title: "Students exploring AI",
    description:
      "You are learning AI concepts and tools and want to see how they connect to real products and real users.",
  },
  {
    icon: "code",
    title: "Developers stuck in tutorial mode",
    description:
      "You can follow a course or build a demo, and now you want to finish something with a defined user and purpose.",
  },
  {
    icon: "lightbulb",
    title: "Early founders with a rough idea",
    description:
      "You have a problem you care about or a scrappy idea, and you want structure to shape, test, and present it.",
  },
  {
    icon: "rocket",
    title: "Career switchers & product builders",
    description:
      "You are exploring a path into AI product work and want a practical, community-driven way to build evidence of your ability.",
  },
] as const;

export const RULES = [
  {
    title: "Register once, accurately",
    description:
      "Use real names, an active email address, and an accurate WhatsApp number. Register once as a solo builder or as one team of 2–4 members with a single team owner.",
  },
  {
    title: "Build original work",
    description:
      "Share ideas, but build and present your own work. Cite sources, respect licenses, and do not copy another person's project or pass off generated work as fully your own.",
  },
  {
    title: "Respect the community",
    description:
      "Be constructive, be patient with different experience levels, and never harass, discriminate against, or spam other participants.",
  },
  {
    title: "Protect people and their data",
    description:
      "When testing with real users, ask for consent, avoid collecting sensitive data unnecessarily, and never share someone's personal information without permission.",
  },
  {
    title: "Be honest about what you built",
    description:
      "Do not exaggerate traction, users, revenue, or capabilities. Present prototypes as prototypes and be clear about limitations and AI-generated content.",
  },
  {
    title: "Know the limits of this program",
    description:
      "The Launchpad is an independent learning and community initiative. It is not an official GIAIC program, does not charge a fee, and does not guarantee investment, employment, revenue, or partnership.",
  },
] as const;

export const FAQS = [
  {
    question: "Is the AI Launchpad really free?",
    answer:
      "Yes. AIVIZED AI Launchpad 2027 is a free community initiative. There is no registration fee, and we do not ask for payment card details.",
  },
  {
    question: "Do I need prior AI experience to join?",
    answer:
      "No. Beginners are welcome. You do not need advanced mathematics or a finished product to register. We ask about your learning level so program updates can be framed usefully, but your willingness to learn and build matters most.",
  },
  {
    question: "Can I register solo or as a team?",
    answer:
      "Yes, you can choose either. Solo builders register individually. Teams must have 2–4 members total, including one team owner who registers on behalf of the team and enters the team name and teammate names. The team owner receives the participant card and can upload a photo; teammates do not receive separate cards.",
  },
  {
    question: "Who owns the intellectual property of my project?",
    answer:
      "You retain ownership of the original work and ideas you create. AIVIZED does not claim ownership of your project by default. If a future collaboration, pilot, or partnership is agreed, ownership, licensing, revenue sharing, and confidentiality will be documented separately in writing before work begins.",
  },
  {
    question: "Will AIVIZED build my product for me?",
    answer:
      "No. The Launchpad is a learning and community initiative, not a done-for-you development service. You remain responsible for building your product; the program provides structure, guidance, resources, and a community to help you make progress.",
  },
  {
    question: "Is this an official GIAIC program?",
    answer:
      "No. AIVIZED AI Launchpad 2027 is an independent initiative organised by AIVIZED. It is not an official GIAIC program and is not endorsed by or affiliated with GIAIC unless a separate written authorisation says otherwise.",
  },
  {
    question: "Do I receive a certificate?",
    answer:
      "Every verified registrant receives a premium digital participant card confirming their registration. It is not an accredited academic qualification or a government-recognised certification. The card is issued by AIVIZED for this community initiative; any future certificates or awards would be announced separately with clear criteria.",
  },
  {
    question: "How will I receive my participant card?",
    answer:
      "After you register, your card is shown on screen for immediate download as PNG and PDF, and a copy is sent to the email address you provide. Solo participants receive their own card; for teams, the card is issued only to the team owner and shows the team name and teammate names. If it does not arrive within a few minutes, check your spam or promotions folder and contact aivized.com@gmail.com from the email you registered with so we can help.",
  },
  {
    question: "Does registration guarantee investment, a job, or a partnership?",
    answer:
      "No. Registration does not guarantee investment, a job, a client, revenue, a partnership, or selection for a particular opportunity. The program is designed to help you learn, build, test, and present your work; your results depend on your effort, product, market, and other factors.",
  },
  {
    question: "What happens after I register?",
    answer:
      "You will receive a confirmation email with your participant card and a verified share link. We will use the email and WhatsApp details you provide to share program updates, resources, and upcoming opportunities. You can contact aivized.com@gmail.com at any time if you need help or want to update your details.",
  },
] as const;

export const PROGRAM_FAQ_JSONLD = FAQS.map(({ question, answer }) => ({ question, answer }));
