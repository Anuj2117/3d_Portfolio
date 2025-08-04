import { meta, shopify, starbucks, tesla  } from "../assets/images";
import uber from "../assets/images/uber.svg"
import chatting from "../assets/images/chatting.svg"
import portfolio from "../assets/images/portfolio.svg"
import hospital from "../assets/images/hospital.svg"
import amazon from "../assets/images/amazon.svg"
import instagram from "../assets/icons/instagram.svg"

import {
  car,
  contact,
  css,
  estate,
  express,
  git,
  github,
  html,
  javascript,
  linkedin,
  mongodb,
  mui,
  nodejs,
  pricewise,
  react,
  redux,
  sass,
  snapgram,
  summiz,
  tailwindcss,
  threads,
  typescript,
} from "../assets/icons";

export const skills = [
  {
    imageUrl: css,
    name: "CSS",
    type: "Frontend",
  },
  {
    imageUrl: express,
    name: "Express",
    type: "Backend",
  },
  {
    imageUrl: git,
    name: "Git",
    type: "Version Control",
  },
  {
    imageUrl: github,
    name: "GitHub",
    type: "Version Control",
  },
  {
    imageUrl: html,
    name: "HTML",
    type: "Frontend",
  },
  {
    imageUrl: javascript,
    name: "JavaScript",
    type: "Frontend",
  },
  {
    imageUrl: mongodb,
    name: "MongoDB",
    type: "Database",
  },
  {
    imageUrl: mui,
    name: "Material-UI",
    type: "Frontend",
  },
  {
    imageUrl: nodejs,
    name: "Node.js",
    type: "Backend",
  },
  {
    imageUrl: react,
    name: "React",
    type: "Frontend",
  },
  {
    imageUrl: redux,
    name: "Redux",
    type: "State Management",
  },
  {
    imageUrl: sass,
    name: "Sass",
    type: "Frontend",
  },
  {
    imageUrl: tailwindcss,
    name: "Tailwind CSS",
    type: "Frontend",
  },
  {
    imageUrl: typescript,
    name: "TypeScript",
    type: "Frontend",
  },
];

export const experiences = [
  {
    title: "React.js Developer",
    company_name: "Starbucks",
    icon: starbucks,
    iconBg: "#accbe1",
    date: "March 2020 - April 2021",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "React Native Developer",
    company_name: "Tesla",
    icon: tesla,
    iconBg: "#fbc3bc",
    date: "Jan 2021 - Feb 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Shopify",
    icon: shopify,
    iconBg: "#b7e4c7",
    date: "Jan 2022 - Jan 2023",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Full stack Developer",
    company_name: "Meta",
    icon: meta,
    iconBg: "#a2d2ff",
    date: "Jan 2023 - Present",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

export const socialLinks = [
  {
    name: "Contact",
    iconUrl: contact,
    link: "/contact",
    isInternal: true,
  },
  {
    name: "GitHub",
    iconUrl: github,
    link: "https://github.com/Anuj2117",
    isInternal: false,
  },
  {
    name: "LinkedIn",
    iconUrl: linkedin,
    link: "https://www.linkedin.com/in/anujkushwaha221",
    isInternal: false,
  },
  {
    name: "Instagram",
    iconUrl: instagram,
    link: "https://www.instagram.com/anuj_02_17",
    isInternal: false,
  },
];

export const projects = [
  {
    iconUrl: uber,
    theme: "btn-back-red",
    name: "Full Stack Uber-Clone",
    description:
      "Developed a ride-booking web application that integrates Google Maps API for real-time navigation, smart pick-up/destination suggestions, and secure OTP-based ride confirmations with token-based authentication.",
    link: "https://github.com/Anuj2117/Uber-Clone.git",
  },
  {
    iconUrl: chatting,
    theme: "btn-back-green",
    name: "Full Stack Chattify",
    description:
      'Developed a real-time chat application using the MERN stack with WebSocket integration for instant messaging, JWT authentication for secure access, and MongoDB for scalable data storage.',
    link: "https://github.com/Anuj2117/chattify.git",
  },
  {
    iconUrl: amazon,
    theme: "btn-back-blue",
    name: "React Amazon Clone",
    description:
      "Designed and built a mobile app for finding and comparing cars on the market, streamlining the car-buying process.",
    link: "https://github.com/Anuj2117/Amazon-clone.git",
  },
  {
    iconUrl: hospital,
    theme: "btn-back-pink",
    name: "Full Stack Health Care Admistrative",
    description:
      "Developed a healthcare management web application using React, featuring real-time chat for patient-provider communication, secure role-based authentication, and a responsive UI for managing appointments and medical records.",
    link: "https://github.com/Anuj2117/college-major-project.git",
  },
  {
    iconUrl: portfolio,
    theme: "btn-back-yellow",
    name: "Portfolio",
    description:
      "Designed and developed a personal portfolio website using React.js to showcase projects, skills, and professional experiences in a visually engaging and responsive layout.",
    link: "https://github.com/Anuj2117/Portfolio.git",
  },
];


export const education = [
  {
    id: 'mca',
    title: 'MCA (Master of Computer Application)',
    year: '2022-24',
    institution: 'IPS Academy Indore',
    cgpa: '7.67 CGPA',
    link: 'https://drive.google.com/file/d/1JxNbt760VCsGFXnhTd6IhpMN9pbI8Vmt/view?usp=drive_link',
  },
  {
    id: 'bsc',
    title: 'BSC (Computer Science)',
    year: '2019-22',
    institution: 'AKS University Satna',
    cgpa: '7.64 CGPA',
    link: 'https://drive.google.com/file/d/1E77WyQwPBHw1HCqnMEgubXwV_gcaUMix/view?usp=drive_link',
  },
  {
    id: 'twelfth',
    title: '12th (Math and Bio)',
    year: '2018-19',
    institution: 'Saraswati Higher Secondary School',
    cgpa: '75.8%',
    link: 'https://drive.google.com/file/d/1CDsVkLedUdIcGhWSX1RsKobHEd3e9jaa/view?usp=drive_link',
  },
  {
    id: 'tenth',
    title: '10th (Common Subjects)',
    year: '2016-17',
    institution: 'Saraswati Higher Secondary School',
    cgpa: '88.89%',
    link: 'https://drive.google.com/file/d/1CACgO0H5q8e5QlU0uyTD47YiSTmjSZvK/view?usp=drive_link',
  }
];
