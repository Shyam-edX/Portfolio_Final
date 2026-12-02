export const profile = {
  name: "Shyam Sreedher K",
  role: "Python Full Stack Developer",
  email: "shyamsreedher1@gmail.com",
  intro:
    "I'm a Python Full Stack Developer passionate about building responsive, scalable, and user-friendly web applications using Django, React, Next.js, and modern web technologies.",
  // Put your PDF in the /public folder with exactly this file name
  resume: "/Shyam_Sreedher_K_Resume.pdf",
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Me" },
  { href: "#skills", label: "My Skills" },
  { href: "#projects", label: "My Projects" },
  { href: "#contact", label: "Contact Me" },
];

export const aboutItems = [
  {
    label: "Who I am",
    text: "I'm Shyam Sreedher K, a Python full stack developer. I build web applications from end to end: Django and FastAPI on the backend, React and Next.js on the front. I care about code that is easy to read and interfaces that are easy to use.",
  },
  {
    label: "What interests me",
    text: "Backend development is where I enjoy working most: data models, REST APIs and the logic that makes an application work. I also like the details that make a site feel finished, such as responsive layouts, clean markup and fast loading.",
  },
  {
    label: "How I learn",
    text: "I learn by building. I started with the basics of Python, JavaScript and HTML, moved on to Django and React, and I'm now working with FastAPI, Next.js and TypeScript.",
  },
  {
    label: "What I like to build",
    text: "Practical, real-world applications: booking platforms like Villa Agency, appointment and consultation systems like MediPro, and management tools like my Product Management Website.",
  },
];

export type SkillName =
  | "Python" | "Django" | "FastAPI" | "REST API" | "SQL"
  | "React" | "Next.js" | "JavaScript" | "TypeScript" | "HTML" | "CSS" | "Bootstrap" | "Tailwind CSS"
  | "Git" | "GitHub" | "Vercel" | "VS Code";

export const skillGroups: { title: string; items: SkillName[] }[] = [
  { title: "Backend", items: ["Python", "Django", "FastAPI", "REST API", "SQL"] },
  {
    title: "Frontend",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS"],
  },
  { title: "Tools", items: ["Git", "GitHub", "Vercel", "VS Code"] },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string; // screenshot in /public/projects
  demo: string; // live demo URL; leave "" until it's deployed
  github: string; // repository URL
};

export const projects: Project[] = [
  {
    title: "Villa Agency",
    description:
      "A website where visitors can browse villas, view their details and book a stay.",
    tags: ["Python", "Django", "SQL"],
    image: "/projects/villa-agency.png",
    demo: "https://templatemo.com/live/templatemo_591_villa_agency", // TODO: add your live demo link
    github: "https://github.com/Shyam-edX", // TODO: replace with the repo link
  },
  {
    title: "MediPro",
    description:
      "A hospital website where patients and doctors interact, hold consultations and book appointments.",
    tags: ["Python", "Django"],
    image: "/projects/medipro.png",
    demo: "", // TODO: add your live demo link
    github: "https://github.com/Shyam-edX", // TODO: replace with the repo link
  },
  {
    title: "Product Management Website",
    description:
      "A web app for adding, viewing and organising products, built with a modern Next.js stack.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/product-management.png",
    demo: "", // TODO: add your live demo link
    github: "https://github.com/Shyam-edX", // TODO: replace with the repo link
  },
];

export const contacts = [
  { label: "GitHub", href: "https://github.com/Shyam-edX", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shyam-sreedher-k-0a386b426/", icon: "linkedin" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "email" },
] as const;
