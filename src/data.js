// Central content for the portfolio. Single source of truth — edit here.
export const profile = {
  name: 'Ayaz Khan',
  title: 'Computer Science & Engineering Student',
  subtitle: 'Aspiring Software Developer',
  location: 'Shivamogga, Karnataka, India',
  college: 'PES Institute of Technology and Management',
  university: 'Visvesvaraya Technological University (VTU)',
  graduation: 'Expected Graduation: 2028',
  tagline: 'Turning curiosity into code, and ideas into reality.',
  heroLine: 'Building my future, one line of code at a time.',
  heroIntro:
    "I'm a Computer Science student passionate about software development, problem-solving and building practical digital solutions.",
  availability: 'Open to Internship Opportunities',
  careerGoal: 'Software development and full-stack development placements.',
};

export const timeline = [
  {
    year: '2024',
    title: 'Began B.E. in Computer Science & Engineering',
    place: 'PES Institute of Technology and Management, Shivamogga (VTU)',
    detail:
      'Started the undergraduate journey — building foundations in mathematics, programming and computational thinking.',
  },
  {
    year: '2025',
    title: 'First Year Distinctions',
    place: 'VTU — 1st & 2nd Semester',
    detail:
      'Secured FCD in both semesters with a 9.7 SGPA in Semester 2 and a perfect 100/100 in Mathematics-I.',
  },
  {
    year: '2025 — Present',
    title: 'Building Real Projects',
    place: 'Self-driven learning',
    detail:
      'Moved from theory to practice — built a Study Deadline Tracker and a House Price Prediction app, and began an ATM Simulation in Core Java.',
  },
  {
    year: '2026 — 2028',
    title: 'The Road Ahead',
    place: 'Deepening & specializing',
    detail:
      'Focusing on Data Structures & Algorithms, Full-Stack Development and Software Engineering fundamentals — aiming for software development placements.',
  },
];

export const achievements = [
  {
    value: 9,
    decimals: 1,
    suffix: '',
    label: 'SGPA — 1st Semester',
    detail: 'A strong start to the engineering journey with a 9.0 SGPA in the first semester.',
  },
  {
    value: 9.7,
    decimals: 1,
    suffix: '',
    label: 'SGPA — 2nd Semester',
    detail: 'A strong academic score in the second semester of B.E. CSE.',
  },
  {
    value: 100,
    decimals: 0,
    suffix: '/100',
    label: 'Mathematics-I',
    detail: 'A perfect score in Mathematics-I (VTU).',
  },
  {
    value: 2,
    decimals: 0,
    suffix: '× FCD',
    label: 'FCD Student — 1st & 2nd Semesters',
    detail: 'First Class with Distinction in both the first and second semesters.',
  },
];

export const skillGroups = [
  {
    name: 'Programming',
    icon: '</>',
    blurb: 'Languages I code in and continue to sharpen.',
    skills: ['C', 'Java', 'Python'],
  },
  {
    name: 'Web Development',
    icon: '{ }',
    blurb: 'The building blocks of the web — learning and applying.',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'Core Concepts',
    icon: '⌘',
    blurb: 'The fundamentals I study daily.',
    skills: ['Data Structures & Algorithms', 'Object-Oriented Programming'],
  },
  {
    name: 'Tools',
    icon: '⚙',
    blurb: 'Tools I use to build, version and experiment.',
    skills: ['Visual Studio Code', 'Git', 'GitHub', 'Google Colab'],
  },
];

export const projects = [
  {
    title: 'Study Deadline Tracker',
    status: 'Completed',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A beginner-friendly web application that helps students manage assignments, exams and project deadlines.',
    features: [
      'Add tasks',
      'Track deadlines',
      'Mark tasks as completed',
      'Delete tasks',
      'Display deadline status',
    ],
    github: null,
    demo: null,
  },
  {
    title: 'House Price Prediction',
    status: 'Completed',
    tech: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Scikit-learn'],
    description:
      'A machine learning application that estimates house prices using user-entered property details.',
    features: [
      'Location input',
      'Area selection',
      'Bedroom and bathroom details',
      'Interactive prediction interface',
    ],
    github: null,
    demo: null,
  },
  {
    title: 'ATM Simulation',
    status: 'In Development',
    tech: ['Core Java'],
    description:
      'A console-based ATM simulation project developed to practise Java fundamentals and menu-driven programming logic.',
    features: ['Menu-driven interface', 'Core Java practice', 'OOP design practice'],
    github: null,
    demo: null,
  },
];

export const learning = [
  {
    title: 'Java Programming',
    detail: 'Deepening core Java — OOP, collections and clean program design.',
    stage: 'In progress',
    progress: 55,
  },
  {
    title: 'Data Structures & Algorithms',
    detail: 'Consistent problem-solving practice to build strong fundamentals.',
    stage: 'In progress',
    progress: 40,
  },
  {
    title: 'Git & GitHub',
    detail: 'Version control workflows, branching and collaboration basics.',
    stage: 'In progress',
    progress: 45,
  },
  {
    title: 'Full-Stack Development',
    detail: 'Frontend fundamentals today, backend and databases next.',
    stage: 'Exploring',
    progress: 25,
  },
  {
    title: 'Software Engineering Fundamentals',
    detail: 'Learning how real software is designed, tested and maintained.',
    stage: 'Exploring',
    progress: 20,
  },
];

// Placeholders — replace with real links when available.
export const links = {
  email: 'ayazkhanayaz0611@gmail.com',
  github: 'https://github.com/ayazkhanayaz0611-ops',
  linkedin: 'https://www.linkedin.com/in/ayaz-khan-481522389',
  resume: 'https://drive.google.com/file/d/19R2BGjjlryU9iMBrdnV-3KhL3_mo0PwZ/view?usp=drive_link', // hosted on Google Drive
};
