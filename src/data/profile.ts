export const profile = {
  name: 'Pranjal Dhirani',
  firstName: 'Pranjal',
  lastName: 'Dhirani',
  role: 'Aspiring Software & AI Engineer',
  headline: 'Curious about problems.\nSerious about building.',
  intro:
    "I'm an AI diploma student learning to turn curiosity into practical software. My journey into technology started with a simple question: how can code solve real problems? Today, I'm building that answer one project, one concept, and one challenge at a time.",
  email: 'pranjaldhirani7@gmail.com',
  githubProfile: 'https://github.com/pranjaldhirani7',
  githubRepo: 'https://github.com/pranjaldhirani7/pranjal_dugout',
  githubLabel: 'github.com/pranjaldhirani7',
  availability: 'Open to learning opportunities & collaborations',
  locationNote: '', // intentionally private
} as const

export const about = {
  paragraphs: [
    "I'm Pranjal Dhirani — an ambitious, creative, and curious learner building my path into software development and artificial intelligence. I believe the best work happens where logic meets imagination, and that's the space I try to bring into everything I learn.",
    "My journey didn't start in a computer lab. I originally aspired to pursue medicine, but when plans changed, I chose not to limit myself to one path. Instead of seeing a setback, I saw an opening. I began exploring AI and programming, and it felt like discovering a new language for solving problems I had always cared about.",
    "Writing my own programs made something click. The moment code turned an idea into a working result, I knew I wanted to keep going. Today, I'm pursuing a one-year diploma in Artificial Intelligence at LiveX, building a foundation in Python, data handling, and problem-solving — and I'm just getting started.",
  ],
  traits: ['Ambitious', 'Creative', 'Compassionate', 'Curious', 'Determined'],
  highlights: [
    { label: 'Current focus', value: 'AI diploma at LiveX' },
    { label: 'Building with', value: 'Python, NumPy & Pandas' },
    { label: 'Mindset', value: 'Learn, adapt, keep moving' },
  ],
}

export type JourneyItem = {
  period: string
  title: string
  place?: string
  description: string
  type: 'education' | 'milestone' | 'project' | 'growth'
}

export const journey: JourneyItem[] = [
  {
    period: 'Foundation',
    title: 'Pre-Medical Studies',
    description:
      'Completed intermediate education in the Pre-Medical group. This chapter built discipline, curiosity about how things work, and the habit of studying deeply.',
    type: 'education',
  },
  {
    period: 'A turning point',
    title: 'Choosing a New Direction',
    description:
      "When my original plan didn't go as planned, I decided not to be defined by one path. I chose to explore, adapt, and find a field where I could grow — and that led me to technology.",
    type: 'milestone',
  },
  {
    period: 'The spark',
    title: 'Discovering AI & Programming',
    description:
      'I became fascinated by how technology can solve everyday problems. Writing my own programs made me want to learn more — the mix of creativity, logic, and real impact felt right.',
    type: 'milestone',
  },
  {
    period: 'Early Oct 2026',
    title: 'Joined LiveX — AI Diploma',
    place: 'LiveX',
    description:
      'Enrolled in a one-year Artificial Intelligence diploma to gain practical knowledge, develop technical skills, and build a strong foundation in AI from the fundamentals up.',
    type: 'education',
  },
  {
    period: 'Coursework',
    title: 'Python Basics',
    description:
      'Learned variables, data types, operators, conditionals, loops, functions, core data structures (lists, tuples, dictionaries, sets), string handling, basic I/O, and simple error handling.',
    type: 'education',
  },
  {
    period: 'Coursework',
    title: 'Advanced Python for AI',
    description:
      'Moved into list comprehensions, lambda functions, modules and packages, file handling, object-oriented programming, exception handling, and organizing reusable code for data and AI work.',
    type: 'education',
  },
  {
    period: 'Practice',
    title: 'NumPy & Pandas',
    description:
      'Practiced array operations, reshaping, broadcasting, and statistics with NumPy; and data loading, cleaning, filtering, grouping, and analysis with Pandas through coursework exercises.',
    type: 'education',
  },
  {
    period: 'Coursework project',
    title: 'pranjal_dugout',
    description:
      'Built a Python coursework project that processes cricket match data, applies scoring rules, and generates season reports — my first complete step from learning concepts to building something useful.',
    type: 'project',
  },
  {
    period: 'Looking ahead',
    title: 'Growing Into an Engineer',
    description:
      "I'm planning to enroll in a 3-year bachelor's degree in Artificial Intelligence and continue building toward a career in software development with a growing focus on AI.",
    type: 'growth',
  },
]

export const education = {
  program: 'Artificial Intelligence Diploma',
  institution: 'LiveX',
  duration: 'One-year program',
  started: 'Joined early October 2026',
  status: 'Currently pursuing',
  note: 'The subjects below represent coursework and skills developed through study and hands-on practice.',
  subjects: [
    {
      name: 'Python Basics',
      status: 'Completed coursework',
      description:
        'Built a solid foundation in programming logic and Python syntax through guided lessons and exercises.',
      topics: [
        'Variables & data types',
        'Operators & conditionals',
        'Loops & functions',
        'Lists, tuples, dicts & sets',
        'String handling',
        'Basic I/O & error handling',
      ],
    },
    {
      name: 'Advanced Python for AI',
      status: 'Completed coursework',
      description:
        'Learned to write cleaner, reusable code and structure programs in ways that support data and AI work.',
      topics: [
        'List comprehensions',
        'Lambda functions',
        'Modules & packages',
        'File handling',
        'OOP (classes & objects)',
        'Exception handling',
      ],
    },
    {
      name: 'NumPy',
      status: 'Practiced through exercises',
      description:
        'Gained hands-on practice with numerical computing — the kind of array thinking used in data and AI workflows.',
      topics: [
        'Array creation & indexing',
        'Slicing & reshaping',
        'Vectorized math',
        'Broadcasting',
        'Mean, sum, std deviation',
      ],
    },
    {
      name: 'Pandas',
      status: 'Practiced through exercises',
      description:
        'Worked with real tabular data tasks: loading, inspecting, cleaning, and summarizing datasets.',
      topics: [
        'Loading CSV data',
        'DataFrames & inspection',
        'Filtering & sorting',
        'Handling missing values',
        'Grouping & aggregation',
      ],
    },
  ],
}

export type SkillLevel = 'Beginner' | 'Currently learning' | 'Concepts only' | 'Tool'

export type Skill = {
  name: string
  level: SkillLevel
  note: string
}

export type SkillGroup = {
  title: string
  description: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    description: 'The language I use to think through problems and build solutions.',
    skills: [
      {
        name: 'Python',
        level: 'Beginner',
        note: 'Coursework exercises — basics through advanced Python concepts.',
      },
    ],
  },
  {
    title: 'Data & Analysis',
    description: 'Tools and practices for working with structured data.',
    skills: [
      {
        name: 'NumPy',
        level: 'Beginner',
        note: 'Practice exercises: arrays, reshaping, broadcasting, statistics.',
      },
      {
        name: 'Pandas',
        level: 'Beginner',
        note: 'Coursework: loading, cleaning, filtering, grouping, analysis.',
      },
      {
        name: 'Data Analysis',
        level: 'Currently learning',
        note: 'Basic cleaning and analysis with Pandas through coursework.',
      },
    ],
  },
  {
    title: 'AI & Machine Learning',
    description: 'Areas I am actively exploring as part of my AI diploma.',
    skills: [
      {
        name: 'Artificial Intelligence',
        level: 'Currently learning',
        note: 'Building foundational understanding through diploma coursework.',
      },
      {
        name: 'Machine Learning',
        level: 'Concepts only',
        note: 'Learning core concepts as part of my AI journey.',
      },
    ],
  },
  {
    title: 'Tools & Workflow',
    description: 'The everyday tools that support my learning and projects.',
    skills: [
      {
        name: 'Git & GitHub',
        level: 'Beginner',
        note: 'Using Git and GitHub together to store and version work.',
      },
      {
        name: 'VS Code',
        level: 'Tool',
        note: 'Primary editor for writing Python code and managing projects.',
      },
    ],
  },
]

export const projects = [
  {
    name: 'pranjal_dugout',
    label: 'LiveX Advanced Python Coursework',
    type: 'Coursework project',
    status: 'Completed',
    description:
      'A Python coursework project that processes cricket team and match data, applies scoring rules, and generates season reports.',
    goal: 'To practice advanced Python by processing cricket match data, applying scoring rules, and generating season reports.',
    contribution: [
      'Worked on season question functions',
      'Built the match report runner',
      'Implemented an API client',
      'Created a 21-column season report',
      'Built the class leaderboard',
      'Added error handling for invalid data',
      'Wrote pytest tests',
    ],
    features: [
      'Reads match and team data from CSV and JSON files',
      'Applies scoring rules to generate meaningful results',
      'Generates match and season reports',
      'Builds a class leaderboard',
      'Includes an API client for data handling',
      'Reports bad CSV/JSON team files without crashing',
    ],
    technologies: ['Python', 'CSV / JSON', 'pytest', 'VS Code', 'Git & GitHub'],
    challenge:
      'Handling invalid data was the most challenging part — making sure the program stayed reliable when inputs were messy or broken.',
    learned:
      'I learned how to handle errors properly, write pytest tests, and organize a project so the code is easier to understand and maintain.',
    github: 'https://github.com/pranjaldhirani7/pranjal_dugout',
    note: 'Coursework project. The course provided some checkers, helpers, and fixtures; my contributions are listed above.',
  },
]

export const achievements = {
  items: [] as { title: string; issuer: string; date: string; note?: string }[],
  placeholder:
    "I'm at the beginning of my journey and focused on building real skills first. As I earn certifications and reach new milestones, I'll add them here.",
}

export const beyondCoding = {
  intro:
    "There's more to how I think and create than code. The things I do outside programming shape how I solve problems inside it.",
  interests: [
    {
      title: 'Exploring new places',
      description:
        'New environments spark curiosity and remind me there is always another perspective to consider.',
    },
    {
      title: 'Learning about cultures',
      description:
        "Understanding different people and cultures helps me listen better and think more openly.",
    },
    {
      title: 'Photography',
      description:
        'Photography trains my eye for detail, composition, and moments that tell a story.',
    },
    {
      title: 'Creative expression',
      description:
        'Creativity keeps my work human — it influences how I design, write, and approach ideas.',
    },
    {
      title: 'Public speaking',
      description:
        'Speaking helps me turn ideas into clear messages and connect with people confidently.',
    },
    {
      title: 'Growth challenges',
      description:
        'I enjoy activities that challenge my thinking and push me beyond what feels comfortable.',
    },
  ],
}

export const goals = {
  intro:
    "I'm building my future with intention — learning deeply, staying curious, and moving toward work that matters.",
  items: [
    {
      title: 'Near term',
      description:
        'Complete my one-year AI diploma at LiveX and keep strengthening my foundation in Python, data analysis, and AI concepts through hands-on practice.',
    },
    {
      title: 'Next step',
      description:
        "I'm planning to enroll in a 3-year bachelor's degree in Artificial Intelligence to deepen my knowledge and grow academically.",
    },
    {
      title: 'In five years',
      description:
        'Working as a software or AI engineer, building real-world projects, and still learning every day.',
    },
    {
      title: 'Long-term vision',
      description:
        'Become a skilled engineer who builds useful, meaningful products — combining software development and AI to solve problems that make a real difference to people.',
    },
  ],
  motivation:
    'What keeps me going is simple: learning something new, solving a problem I was stuck on, and seeing my work run successfully.',
}

export const contact = {
  headline: "Let's connect.",
  intro:
    "I'm always open to learning opportunities, meaningful conversations, and people who enjoy building things. If something here resonated with you, I'd love to hear from you.",
  email: 'pranjaldhirani7@gmail.com',
  github: 'https://github.com/pranjaldhirani7',
  note: 'The best way to reach me is by email.',
}
