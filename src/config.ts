export const siteConfig = {
  name: "Chase Griffin",
  title: "Engineer and programmer building robots, AI products, and data-driven prototypes",
  description:
    "Portfolio of Chase Griffin, an AI and finance student at Illinois Tech building robots, AI products, and data-driven prototypes.",
  accentColor: "#1d4ed8",
  social: {
    email: "chasegriffin.cg15@gmail.com",
    linkedin: "https://www.linkedin.com/in/chase-griffin-259587326",
    github: "https://github.com/chasegriffin-dev",
  },
  aboutPhotos: [
    { src: "/photos/chase-roxy-portrait.webp", alt: "Chase Griffin in a black suit at the Coca-Cola Roxy in Atlanta" },
    { src: "/photos/chase-rotary-atlanta.webp", alt: "Chase Griffin in a suit on stage at the Rotary Club of Atlanta", caption: "Rotary Club of Atlanta" },
    { src: "/photos/chase-with-andrew-young.webp", alt: "Chase Griffin shaking hands with Andrew Young", caption: "Chase Griffin with Andrew Young" },
    { src: "/photos/chase-with-timothy.webp", alt: "Chase Griffin standing with Timothy, former president of Chick-fil-A", caption: "Chase Griffin with Timothy, former president of Chick-fil-A" },
  ],
  aboutMe:
    "I'm Chase Griffin, an engineer who learns by building. I've built robots that sort by color, games in TypeScript, and an esports broadcast plan for about 300 students.\n\nNow I'm an AI major at Illinois Tech, first in my family to attend college. My team built Money Mentor, a live budget app with an AI mentor, and I built its front end. I also run Laissez Labs, an AI-agent business with one client so far.\n\nI interned at T. Dallas Smith & Company, where I evaluated AI tools for commercial real estate, including a CRM benchmark that leadership acted on. I'm looking for work where hardware, software, and clear communication meet.",
  skills: [
    "Python",
    "TypeScript",
    "MicroPython",
    "Next.js",
    "React",
    "Supabase",
    "Machine Learning",
    "Computer Vision",
    "Agentic AI",
    "LLM Prompt Design",
    "Salesforce",
    "HubSpot",
    "CRM Analysis",
    "Data Visualization",
    "AutoCAD",
  ],
  projects: [
    {
      name: "Laissez Labs (AgentHQ)", categories: ["AI"], icon: "/icons/laissez-labs.svg", image: "/diagrams/laissez-routing.svg",
      tagline: "AI agents that research and draft, with a human who reviews every release",
      status: "Active",
      role: "Founder: agent system and model routing",
      period: "Oct 2026 to present",
      description:
        "A small business run by AI agents I designed in Claude Code. I built a cost-aware model-routing layer that classifies each task by difficulty and sends it to a mid- or top-tier model, with a verification pass before anything ships. I review and publish every release. One client so far, for website demos.",
      skills: ["Agentic AI", "LLM Prompt Design", "Python"],
    },
    {
      name: "Money Mentor", size: "lg", categories: ["AI", "Apps"], icon: "/icons/money-mentor.svg", image: "/photos/money-mentor-mentor.webp",
      gallery: [
        { src: "/photos/money-mentor-hero.webp", alt: "Money Mentor landing page" },
        { src: "/photos/money-mentor.webp", alt: "Money Mentor landing page, earlier capture" },
      ],
      description:
        "A first-time budgeter asks: can I afford a $180 concert ticket with $366 left and 12 days to payday? Money Mentor answers from the student's own numbers, with no bank login, and asks before changing anything. Built by a four-person team in a CS100 class with mentorship from Arpitha Kancherla of JPMorgan Chase. I built the Next.js front end, the workflow diagram, and the team logo. Features include safe-to-spend, AI categorization across 14 spending categories, savings goals, bill tracking, a debt consolidation tool, and a budget forecast.",
      tagline: "Answers \"can I afford this?\" from a student's own numbers, with no bank login",
      status: "Live",
      role: "Front end, workflow diagram, team logo",
      team: "Team of four",
      link: "https://money-mentor.celeris42.com/",
      skills: ["Next.js", "TypeScript", "Agentic AI", "Data Visualization"],
    },
    {
      name: "StudyHub", size: "lg", categories: ["Apps", "AI"], icon: "/icons/studyhub.svg", image: "/photos/studyhub-dashboard.webp",
      gallery: [
        { src: "/photos/studyhub.webp", alt: "StudyHub guest dashboard" },
        { src: "/photos/studyhub-landing.webp", alt: "StudyHub landing page" },
      ],
      description:
        "Missing one deadline can cost a scholarship or an application. StudyHub puts coursework, deadlines, applications, and clubs in one workspace for high school and college students, with AI tools for planning: smart priority scoring, deadline discovery, an essay coach, a study assistant chat, and a tutor marketplace. I built it as the sole developer and founder, inside a cybersecurity masterclass.",
      tagline: "One workspace for every deadline, with AI planning help",
      status: "Live",
      role: "Sole developer and founder",
      link: "https://ichneuta-planner-hub.lovable.app/",
      skills: ["React", "TypeScript", "Supabase", "Agentic AI"],
    },
    {
      name: "Facial Recognition Model", categories: ["AI"], icon: "/icons/facial-recognition.svg", image: "/diagrams/facial-pipeline.svg",
      gallery: [
        { src: "/photos/facial-colab-model-layers.webp", alt: "Keras model in Google Colab: dense layers of 512, 256, 128, 64 and 32 neurons feeding a 38-class softmax output", wide: true },
        { src: "/photos/facial-colab-data-loader.webp", alt: "Google Colab data loader that converts each photo to a grayscale tensor and holds out every ninth image for testing", wide: true },
      ],
      tagline: "A model that labels people in school photos, at 85% accuracy on held-out images",
      status: "Built",
      role: "Model training and testing",
      description:
        "Built a facial recognition model in Python in Google Colab. The first model reached 60% against an 80% target; switching from asking for help to learning the method myself on YouTube, and adding more than five layers, got it to 85%, measured on a validation dataset kept separate from the training images. Built during my Engineering Pathway at Charles R. Drew Senior Academy.",
      skills: ["Python", "Machine Learning", "Computer Vision"],
    },
    {
      name: "Skittles Sorting Robot", categories: ["Hardware"], icon: "/icons/skittles-robot.svg", image: "/photos/skittles-servo-wiring.webp",
      gallery: [
        { src: "/photos/skittles-rgb-wiring.webp", alt: "Hand-drawn wiring table for the RGB color sensor" },
      ],
      tagline: "A robot that reads each Skittle's color and sorts a full bag",
      status: "Built",
      period: "2023",
      description:
        "Built in 2023. A robot that reads each Skittle's color with an RGB sensor, then sorts and counts a full traditional bag by color, across five colors. I built it in phases: wired the servos first, then added the color sensor and programmed the sorting logic in MicroPython.",
      skills: ["MicroPython", "Computer Vision", "AutoCAD"],
    },
    {
      name: "Pinball Machine", size: "lg", categories: ["Hardware"], icon: "/icons/pinball.svg", image: "/photos/pinball-flipper-wiring.webp",
      gallery: [
        { src: "/photos/pinball-flipper.webp", alt: "Pinball flipper close-up" },
        { src: "/photos/pinball-solenoids.webp", alt: "Flipper solenoids mounted under the playfield" },
        { src: "/photos/pinball-power-wiring.webp", alt: "Power supply and relay wiring" },
        { src: "/photos/pinball-launcher-1.webp", alt: "Ball launcher plunger" },
        { src: "/photos/pinball-launcher-2.webp", alt: "Launcher spring mount" },
        { src: "/photos/pinball-launcher-3.webp", alt: "Laser-cut launcher assembly" },
        { src: "/photos/pinball-target-yellow.webp", alt: "Laser-engraved yellow target" },
        { src: "/photos/pinball-target-red.webp", alt: "Laser-engraved red target" },
        { src: "/photos/pinball-playfield.webp", alt: "Finished playfield with bumpers and flippers" },
        { src: "/photos/pinball-cad.webp", alt: "CAD sketch of target and bumper parts" },
      ],
      tagline: "A working pinball machine, designed in AutoCAD and wired by hand",
      status: "Built",
      period: "2024 to 2025",
      description:
        "Built from August 2024 to February 2025. A working pinball machine I designed in AutoCAD and built end to end: parts cut on a laser cutter, components 3D printed, electronics hand-wired and soldered.",
      skills: ["AutoCAD", "Hardware", "Soldering"],
    },
    {
      name: "Esports Arena Proposal", size: "full", categories: ["Leadership"], icon: "/icons/esports.svg", image: "/mockups/esports-arena.svg",
      tagline: "A mobile esports arena plan for about 300 students, with a weekly stream",
      status: "Proposal",
      period: "Aug 2024",
      description:
        "Proposed a mobile esports arena in the school theater for about 300 students, with a weekly streaming schedule. Reviewed the first broadcast with viewer analytics and debriefed the team on what to improve.",
      skills: ["Leadership", "Data Analysis", "Broadcasting"],
    },
  ],
  experience: [
    {
      company: "Laissez Labs",
      title: "Founder",
      dateRange: "Oct 2026 - Present",
      bullets: [
        "Designed an AI agent system (AgentHQ) and a cost-aware model-routing layer",
        "Agents handle market research and product drafting; I review and publish every release",
        "One client so far, for website demos",
      ],
    },
    {
      company: "T. Dallas Smith & Company",
      title: "Knowledge Transfer Program, Summer Intern",
      dateRange: "Jun 2026 - Jul 2026",
      bullets: [
        "Selected as a high school student for a summer cohort usually reserved for college students, an exception made by CEO T. Dallas Smith because of my work ethic during the school year",
        "Worked five days a week under the CEO in commercial real estate fundamentals, client relationships, and executive presentation",
        "Built a network of 50+ brokerage, development, and civic leaders across Atlanta",
      ],
      photos: [
        { src: "/photos/ktp-lounge-group.webp", alt: "Knowledge Transfer Program interns gathered around Andrew Young", caption: "Knowledge Transfer Program cohort" },
        { src: "/photos/chase-with-andrew-young.webp", alt: "Chase Griffin shaking hands with Andrew Young", caption: "Chase Griffin with Andrew Young" },
        { src: "/photos/chase-with-timothy.webp", alt: "Chase Griffin standing with Timothy, former president of Chick-fil-A", caption: "Chase Griffin with Timothy, former president of Chick-fil-A" },
      ],
    },
    {
      company: "T. Dallas Smith & Company",
      title: "Engineering Intern",
      dateRange: "Oct 2025 - May 2026",
      bullets: [
        "Evaluated AI tools for commercial real estate work, including a CRM benchmark of Salesforce and HubSpot; leadership chose HubSpot",
        "Presented the two-platform comparison to senior leadership",
        "Mentored by President Leonte Benton, who led my school-year internship",
        "Mentored by David Holden",
      ],
      photos: [
        { src: "/photos/chase-roxy-selfie.webp", alt: "Chase Griffin at the Coca-Cola Roxy", position: "right center" },
        { src: "/photos/internship-atlanta-view.webp", alt: "View of downtown Atlanta from the office" },
        { src: "/photos/internship-event-venue.webp", alt: "Event hall set for a gala dinner" },
        { src: "/photos/internship-event-floor.webp", alt: "Event floor with a red carpet and dinner tables" },
      ],
    },
    {
      company: "Handshake AI",
      title: "AI Contractor",
      dateRange: "Sep 2026 - Present",
      bullets: [
        "Remote contract work training basic AI models",
      ],
    },
    {
      company: "Epix 360 Experience",
      title: "Customer Service Representative",
      dateRange: "Jul 2023 - Jul 2025",
      bullets: [
        "Resolved customer inquiries across phone, email, chat, and in person",
        "Documented interactions in CRM systems and escalated complex issues",
        "Processed orders, returns, and account updates against satisfaction and response-time goals",
      ],
    },
  ],
  education: [
    {
      school: "Illinois Institute of Technology",
      degree: "B.S. Artificial Intelligence, Minor in Finance",
      dateRange: "Sep 2026 - May 2030 (expected)",
      achievements: [
        "Honors Program",
        "Scholarships: Heald, First Robotics, Emerging Campus Leaders, STEM, SPARC (NSF)",
        "NSF SPARC Scholar and Beyond 12 Scholar",
      ],
    },
    {
      school: "Charles R. Drew Senior Academy",
      degree: "High School Diploma, Engineering Pathway",
      dateRange: "2022 - 2026",
      achievements: [
        "GPA 3.3/4.0; Honor Roll, Award of Excellence, Honor Society",
        "Varsity track and field, shot put captain",
        "Participant, Bridge to Employment (BTE), a college-readiness program with Johnson & Johnson and Georgia Tech",
        "Volunteer, 2022 to 2026: Chattahoochee River beautification",
        "Volunteer: domestic violence awareness meetings with Miss Georgia",
        "Volunteer: meal packing and necessity packs for people experiencing homelessness",
        "Volunteer: pollution awareness and marine life data analysis with UGA's Marine Education Center on Tybee Island",
        "Volunteer: reading to elementary school students in the Ronald E. McNair cluster",
      ],
    },
  ],
};
