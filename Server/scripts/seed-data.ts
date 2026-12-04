import type { ProfileDocument } from "../src/lib/models/Profile";
import type { ProjectDocument } from "../src/lib/models/Project";
import type { SkillDocument } from "../src/lib/models/Skill";
import type { ExperienceDocument } from "../src/lib/models/Experience";
import type { EducationDocument } from "../src/lib/models/Education";
import type { ActivityDocument } from "../src/lib/models/Activity";

export const seedProfile: ProfileDocument = {
  name: "Md Naimur Rahman",
  headline: "Junior Software Engineer | Full-stack Web Developer",
  role: "Junior Software Engineer",
  location: "Mirpur, Dhaka, Bangladesh",
  email: "naimur.turjo03@gmail.com",
  phone: "01736354723",
  summary:
    "Software Engineering graduate with a major in Data Science and hands-on experience in full-stack web application development. Skilled in JavaScript, React.js, Node.js, Express.js, MongoDB and MySQL, with experience building and maintaining web applications, implementing REST APIs, managing databases and working with authentication systems. Passionate about solving real-world problems through software development and continuously learning modern technologies.",
  objective:
    "Seeking an entry-level Software Engineer position where I can contribute to real products while continuing to grow across the stack, building on internship experience at NestCode.",
  availability: "Open to entry-level Software Engineer roles",
  resumeUrl: "/resume/Md_Naimur_Rahman_Professional_CV.pdf",
  photoUrl: "/naimur-formal.png",
  links: [
    { label: "GitHub", href: "https://github.com/NaimurGit" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/md-naimur-rahman-turjo",
    },
    { label: "Email", href: "mailto:naimur.turjo03@gmail.com" },
  ],
};

export const seedProjects: ProjectDocument[] = [
  {
    title: "Grade-Fusion",
    tagline: "Result sheet management for university teachers",
    description:
      "A web-based tool that helps university teachers manage and generate student result sheets effortlessly. Teachers filter students by department, batch, section and course, then download customised Excel sheets for midterm, final, assignments and total results.",
    highlights: [
      "Course-specific student data entry with CLO-based evaluation",
      "Dynamic filtering by department, batch, section and course",
      "Export-ready Excel result sheets for every assessment type",
    ],
    techStack: [
      "React",
      "React Router",
      "Tailwind CSS",
      "DaisyUI",
      "Firebase Auth",
      "Express.js",
      "MongoDB",
      "Vercel",
    ],
    category: "Full-stack Web Application",
    liveUrl: "https://grade-fusion.web.app/",
    repoUrl: "https://github.com/NaimurGit",
    featured: true,
    order: 1,
  },
  {
    title: "TurjoFolio",
    tagline: "MERN portfolio with a Next.js API",
    description:
      "This very portfolio: a React + Vite frontend powered by a Next.js REST API and MongoDB. Content for projects, skills, experience, education and activities is served from the database so it can be updated without touching the UI.",
    highlights: [
      "React frontend with a clean, responsive dark UI",
      "Next.js route handlers backed by Mongoose models",
      "Contact form that persists messages to MongoDB",
    ],
    techStack: ["React", "Vite", "Tailwind CSS", "Next.js", "MongoDB", "Mongoose"],
    category: "MERN Stack",
    liveUrl: "https://naimurrahman03.netlify.app/",
    repoUrl: "https://github.com/NaimurGit/PortfolioNaimurRahman",
    featured: true,
    order: 2,
  },
  {
    title: "House Rent Management System",
    tagline: "MERN rental payments and expense tracker",
    description:
      "A MERN-based web application for managing apartment-related rental payments and expenses. It provides secure JWT authentication, apartment-based transaction management, expense tracking, and a dashboard with financial summaries using MongoDB.",
    highlights: [
      "Secure JWT authentication for apartment members",
      "Apartment-based transaction and expense management",
      "Dashboard with financial summaries backed by MongoDB",
    ],
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
    category: "Full-stack Web Application",
    liveUrl: "",
    repoUrl: "https://github.com/NaimurGit/House-Rental-Management-User",
    backendUrl: "https://github.com/NaimurGit/House-Rental-Management-Server",
    featured: true,
    order: 3,
  },
];

export const seedSkills: SkillDocument[] = [
  {
    group: "Languages & Frameworks",
    items: ["JavaScript", "Python", "Node.js", "Express.js"],
    order: 1,
  },
  {
    group: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "React.js",
      "React Router",
      "Vite",
      "DaisyUI",
    ],
    order: 2,
  },
  {
    group: "Database & APIs",
    items: ["MySQL", "MongoDB", "Database Management", "REST API Integration"],
    order: 3,
  },
  {
    group: "Tools & Practices",
    items: [
      "Git",
      "GitHub",
      "Firebase",
      "Manual Software Testing",
      "Deployment",
      "AI-assisted development (Claude, OpenCode)",
    ],
    order: 4,
  },
  {
    group: "Soft Skills",
    items: ["Teamwork", "Time Management", "Communication"],
    order: 5,
  },
];

export const seedExperience: ExperienceDocument[] = [
  {
    role: "Intern",
    company: "NestCode",
    location: "219 West Pirerbagh, 60 Feet Road, Mirpur, Dhaka",
    period: "October 2026 - November 2026",
    type: "Professional Experience",
    summary: "",
    bullets: [
      "Develop and maintain a web-based property management application serving US-based clients.",
      "Contribute to application development, troubleshooting and deployment.",
      "Collaborate with team members on ongoing development and maintenance.",
    ],
    order: 1,
  },
  {
    role: "Full-Stack Web Development Trainee",
    company: "NestCode",
    location: "219 West Pirerbagh, 60 Feet Road, Mirpur, Dhaka",
    period: "Training",
    type: "Professional Training",
    summary:
      "Training topics: React.js, JavaScript, MySQL, REST APIs, HTML, CSS, Tailwind CSS, Git & GitHub, database management, software testing and web application development.",
    bullets: [],
    order: 2,
  },
  {
    role: "AI Driven Marketing & Video Editing",
    company: "Sky Tech",
    location: "Rajlokkhi, Uttora, Dhaka",
    period: "Ongoing",
    type: "Professional Training",
    summary:
      "Ongoing training in AI-driven marketing and video editing, combining creative content production with modern AI tools.",
    bullets: [],
    order: 3,
  },
];

export const seedEducation: EducationDocument[] = [
  {
    degree: "B.Sc in Software Engineering (Major: Data Science)",
    institution: "Daffodil International University",
    location: "Ashulia, Savar, Dhaka",
    session: "2022 - 2026",
    result: "CGPA 3.61 / 4.00",
    order: 1,
  },
  {
    degree: "Higher Secondary Certificate (Science)",
    institution: "Nawabgonj Government College",
    location: "Chapainawabgonj Sadar, Chapainawabgonj",
    session: "2021",
    result: "GPA 5.00 / 5.00",
    order: 2,
  },
  {
    degree: "Secondary School Certificate (Science)",
    institution: "Harimohan Government High School",
    location: "Chapainawabgonj Sadar, Chapainawabgonj",
    session: "2019",
    result: "GPA 5.00 / 5.00",
    order: 3,
  },
  {
    degree: "Junior School Certificate",
    institution: "Harimohan Government High School",
    location: "Chapainawabgonj Sadar, Chapainawabgonj",
    session: "2016",
    result: "GPA 5.00 / 5.00 (Scholarship in General Category)",
    order: 4,
  },
];

export const seedActivities: ActivityDocument[] = [
  {
    title: "Executive - Development Wing",
    detail:
      "Served as Executive of the Development wing, building leadership, communication, teamwork, organization and management skills.",
    year: "",
    order: 1,
  },
  {
    title: "Volunteer - Event Management",
    detail:
      "Contributed to event planning, coordination and execution at Daffodil International University.",
    year: "",
    order: 2,
  },
  {
    title: "Volunteer - Bangladesh Cyber Security Awareness Day",
    detail: "Hosted by Daffodil International University.",
    year: "2023",
    order: 3,
  },
  {
    title: "Volunteer - Software Engineering Club Programme",
    detail: "Supported club events and student activities at DIU.",
    year: "2023",
    order: 4,
  },
  {
    title: "Personal software development & technical learning",
    detail:
      "Continuously building personal software projects and strengthening technical skills through self-driven learning.",
    year: "",
    order: 5,
  },
];
