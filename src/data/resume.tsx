import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Rafi Rasheed",
  initials: "T C",
  url: "https://rafirasheed.co",
  location: "Kerala, IN",
  locationLink: "https://www.google.com/maps/place/kerala",
  description: "I build solutions with code and wires.",
  summary:
    "I'm a passionate software engineer with 4+ Years of Experience. Graduated from CUSAT and currently working as an SDE-2 at Appmaker. ",
  avatarUrl: "/me.png",
  skillGroups: [
    {
      designator: "U1",
      label: "Code",
      items: ["Python", "Go", "TypeScript", "Node.js", "React", "C++", "Bash"],
    },
    {
      designator: "U2",
      label: "Cloud & Data",
      items: [
        "Postgres",
        "MySQL",
        "Docker",
        "Linux",
        "GCP",
        "Cloudflare Workers",
      ],
    },
    {
      designator: "U3",
      label: "Hardware",
      items: ["IoT", "Arduino", "Raspberry Pi", "freeRTOS", "ESP-IDF"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "mail@rafirasheed.co",
    tel: "+919747165032",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/rafitc",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/rafitc",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/iamRafiRasheed",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:mail@rafirasheed.co",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Appmaker",
      href: "https://appmaker.xyz",
      badges: [],
      location: "Kerala, IN",
      title: "SDE-2",
      logoUrl: "/appmaker.png",
      start: "October 2026",
      end: "Present",
      description:
        "Working as an SDE-2 at Appmaker, a no-code platform that helps Shopify brands launch and grow their own native \
        mobile apps. I work across the platform's backend services, internal tools and cloud infrastructure, building \
        reliable, secure systems that help merchants and the support team move faster.",
    },
    {
      company: "Bhive Workspace",
      href: "",
      badges: [],
      location: "Bangalore, IN",
      title: "Backend Engineer",
      logoUrl: "/bhive.png",
      start: "March 2025",
      end: "October 2026",
      description:
        "joined as a Backend Engineer at Bhive Workspace, a leading coworking space provider in India.",
    },
    {
      company: "Neewee Analytics",
      href: "https://neewee.ai",
      badges: [],
      location: "Bangalore, IN",
      title: "SDE-1",
      logoUrl: "/neewee-round.jpeg",
      start: "June 2022",
      end: "March 2025",
      description:
        "I have developed a range of Python-based applications and algorithms that enhance operational efficiency across \
        various industries. My work includes creating digital tracking systems for resource utilization, reducing maintenance \
        downtime by 30-50% through optimized algorithms, and improving production scheduling for enterprise operations. \
        I engineered a monitoring service using Server-Sent Events (SSE) in FastAPI for real-time log aggregation and debugging, \
        and designed Linux services and automation scripts to streamline data transfer from files and IoT devices. Additionally, \
        I developed a USB data aggregation device with ESP32-S3, achieving a 70% cost reduction, and created methodologies that \
        cut hardware testing cycle time by 50%, demonstrating a commitment to innovation and operational excellence.",
    },
    {
      company: "MakerGram",
      badges: [],
      href: "https://makergram.com",
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/mg-logo.png",
      start: "January 2020",
      end: "Present",
      description:
        "Since my internship, I have been actively involved with MakerGram, an open community for makers and hardware enthusiasts\
         to grow and innovate. At MakerGram, we run monthly meetups to discuss the latest in technology, conduct hackathons, and \
         provide mentorship to support various hardware projects. As part of the tech team, I have been responsible for \
         handling technical aspects and am currently focused on developing hardware libraries for our upcoming project, Logram.",
    },
  ],
  education: [
    {
      school: "School of Management Studies, CUSAT",
      href: "https://cusat.ac.in",
      degree: "Executive MBA",
      logoUrl: "/cusat-logo.png",
      start: "2026",
      end: "2028",
    },
    {
      school: "CUSAT",
      href: "https://cusat.ac.in",
      degree: "B.Tech in Electronics and Communication",
      logoUrl: "/cusat-logo.png",
      start: "2018",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "Diary Writer",
      kind: "software",
      href: "https://github.com/rafitc/diary-writer",
      active: true,
      description: "Log your daily activities quickly and effortlessly.",
      technologies: [
        "Go",
        "SQLite3",
        "Telegram API",
        "go-git",
        "Vercel",
        "Next Js",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://diary.rafirasheed.co",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/rafitc/diary-writer",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Lamhat",
      kind: "software",
      href: "https://github.com/rafitc/lamhat",
      active: true,
      description: "Turn any digital devices into photo frame.",
      technologies: ["Go", "PostgreSQL", "MinIo", "Next Js", "Tailwind CSS"],
      links: [
        // {
        //   type: "Website",
        //   href: "https://github.com/rafitc/lamhat",
        //   icon: <Icons.globe className="size-3" />,
        // },
        {
          type: "Source",
          href: "https://github.com/rafitc/lamhat/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Prate",
      kind: "software",
      href: "https://github.com/rafitc/prate",
      active: true,
      description:
        "CLI chat application to use inside your office/private network",
      technologies: ["Go", "TCP/IP", "CLI", "Terminal UI"],
      links: [
        {
          type: "Source",
          href: "https://github.com/rafitc/prate",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Automated Dino game using arduino",
      kind: "hardware",
      href: "https://makergram.com/blog/automated-dino-game-using-arduino/",
      active: true,
      description: "Simple fun project to automate Chrome Dino game .",
      technologies: ["Python", "Arduino"],
      links: [
        {
          type: "Website",
          href: "https://makergram.com/blog/automated-dino-game-using-arduino/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/rafitc/arduDino",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Figma Co-Pilot",
      kind: "software",
      href: "https://github.com/rafitc/figma-copilot/",
      active: true,
      description:
        "Find and fix errors in your designs with Figma Co-pilot , a plugin for Figma which help in following proper Design Guidelines to carve a better UI.",
      technologies: ["Figma", "TypeScript", "ReactJs", "Node.Js", "Webpack"],
      links: [
        {
          type: "Source",
          href: "https://github.com/rafitc/figma-copilot/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Minnal-Murali",
      kind: "software",
      href: "https://github.com/rafitc/Minnal-Murali",
      active: true,
      description:
        "Minnal-Murali is python Bot to send instant email for type form responses. ",
      technologies: ["Python", "Flask"],
      links: [
        {
          type: "Source",
          href: "https://github.com/rafitc/Minnal-Murali/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Tremor Therapy",
      kind: "hardware",
      href: "https://github.com/rafitc/Tremor-Therapy",
      active: true,
      description:
        "Tremor Therapy is an interactive game developed for helping children and teens with their therapy process for Tremors(Shaky Hands). I",
      technologies: ["Micro Python", "Python", "ESP8266", "Firebase"],
      links: [
        {
          type: "Source",
          href: "https://github.com/rafitc/Tremor-Therapy/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Barish",
      kind: "hardware",
      href: "https://github.com/rafitc/barish",
      active: true,
      description:
        "barish is a system that alerts people if it is going to rain soon to help them make decisions in their day-to-day lives.",
      technologies: ["Python", "ESP8266", "Firebase", "Arduino"],
      links: [
        {
          type: "Source",
          href: "https://github.com/rafitc/barish/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
