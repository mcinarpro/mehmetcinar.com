import type { ImageMetadata } from "astro";

import portrait from "@/assets/images/cv/me.png";
import eddaLogo from "@/assets/images/cv/edda.png";
import advensysLogo from "@/assets/images/cv/advensys.png";
import oniryxLogo from "@/assets/images/cv/oniryx.png";
import he2bLogo from "@/assets/images/cv/he2b.png";
import businessTrainingLogo from "@/assets/images/cv/businesstraining.svg";

import easypensionScreenshot from "@/assets/images/cv/proj-easypension.jpg";
import cargoluxScreenshot from "@/assets/images/cv/proj-cargolux.jpg";
import lexusScreenshot from "@/assets/images/cv/proj-lexus.jpg";
import cedScreenshot from "@/assets/images/cv/proj-ced.jpg";
import sharecenterScreenshot from "@/assets/images/cv/proj-modullo-sharecenter.jpg";
import fieldConceptScreenshot from "@/assets/images/cv/proj-field-concept.jpg";
import domSecurityScreenshot from "@/assets/images/cv/proj-dom-security.jpg";
import modulloErpScreenshot from "@/assets/images/cv/proj-modullo-erp.jpg";

import csharpIcon from "@/assets/images/cv/tech/csharp.svg";
import dotnetIcon from "@/assets/images/cv/tech/dotnet.svg";
import reactIcon from "@/assets/images/cv/tech/react.svg";
import nextjsIcon from "@/assets/images/cv/tech/nextjs.svg";
import typescriptIcon from "@/assets/images/cv/tech/typescript.svg";
import javascriptIcon from "@/assets/images/cv/tech/javascript.svg";
import nodejsIcon from "@/assets/images/cv/tech/nodejs.svg";
import tailwindcssIcon from "@/assets/images/cv/tech/tailwindcss.svg";
import materialuiIcon from "@/assets/images/cv/tech/materialui.svg";
import sqlserverIcon from "@/assets/images/cv/tech/sqlserver.svg";
import postgresqlIcon from "@/assets/images/cv/tech/postgresql.svg";
import oracleIcon from "@/assets/images/cv/tech/oracle.svg";
import azureIcon from "@/assets/images/cv/tech/azure.svg";
import dockerIcon from "@/assets/images/cv/tech/docker.svg";
import keycloakIcon from "@/assets/images/cv/tech/keycloak.svg";
import gitIcon from "@/assets/images/cv/tech/git.svg";

export type Screenshot = { src: ImageMetadata; alt: string };

type Position = {
  title: string;
  company: string;
  href: string;
  logo: ImageMetadata;
  dates: string;
  location: string;
  description: string[];
};

type Education = {
  degree: string;
  school: string;
  href: string;
  logo: ImageMetadata;
  dates: string;
};

type Skill = { name: string; icon: ImageMetadata };

type Language = { name: string; level: string };

type ClientProject = {
  name: string;
  href: string;
  dates: string;
  description: string;
  technologies: string;
  screenshot: Screenshot;
};

export const page = {
  title: "CV",
  description:
    "Where I have worked, what I studied, and what I built for clients.",
};

export const profile = {
  name: "Mehmet Cinar",
  headline:
    "Full-stack Developer focused on creating robust applications with an eye for detail.",
  location: "Based in Belgium.",
  portrait: { src: portrait, alt: "Portrait of Mehmet Cinar" },
};

/** Rendered as HTML: the only markup is the `<strong>` emphasis. */
export const summary =
  "Full-stack developer with <strong>15+ years of experience</strong> across front-end and back-end – .NET Framework/Core, ASP.NET MVC, React, Next.js and the Node.js ecosystem. I design, build and maintain high-quality software that meets technical requirements and delivers real business value, working closely with teams to create reliable, scalable applications that improve operations and support business growth.";

export const positions: Position[] = [
  {
    title: "Full-stack Developer",
    company: "Edda Luxembourg",
    href: "https://www.edda.lu/",
    logo: eddaLogo,
    dates: "Jul 2019 – Present",
    location: "Luxembourg",
    description: [
      "Engaged with La Luxembourgeoise (LALUX) across the full spectrum of development for their insurance platform – coding new features, rigorous testing and technical documentation with .NET Core, React and associated technologies, and managing deployments on IIS for seamless operation.",
      "Since February 2025, on assignment at the University of Luxembourg (Belval), working in the development team for ACME.",
    ],
  },
  {
    title: "Full-stack Developer",
    company: "advensys s.a.",
    href: "https://www.advensys-ict.be/",
    logo: advensysLogo,
    dates: "Mar 2017 – Jun 2019",
    location: "Belgium",
    description: [
      "Led several web development initiatives, overseeing project life cycles from conception to deployment. Architected robust web solutions and mentored junior developers, enhancing team skills and project outcomes.",
    ],
  },
  {
    title: "Consultant .NET Developer",
    company: "Oniryx",
    href: "https://www.oniryx.be/",
    logo: oniryxLogo,
    dates: "Sep 2016 – Feb 2017",
    location: "Belgium",
    description: [
      "Consultant .NET Developer for FOREM Charleroi. Built a sophisticated engine to assess and determine the eligibility of job seekers for employment assistance, involving intricate algorithmic programming and system design with .NET technologies.",
    ],
  },
  {
    title: ".NET Developer & ERP Specialist",
    company: "advensys s.a.",
    href: "https://www.advensys-ict.be/",
    logo: advensysLogo,
    dates: "May 2012 – Aug 2016",
    location: "Belgium",
    description: [
      "Specialized as a .NET Developer & ERP Specialist, contributing to the development and enhancement of the Mercator & Modullo ERP systems. Streamlined business processes and integrated scalable solutions across multiple client platforms.",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor in Computer Science",
    school: "HEB – ESI (Brussels)",
    href: "https://he2b.be/formations/bachelier-en-informatique/",
    logo: he2bLogo,
    dates: "2007 – 2010",
  },
  {
    degree: "Certified .NET Developer",
    school: "Business Training",
    href: "https://www.businesstraining.be/",
    logo: businessTrainingLogo,
    dates: "2012",
  },
];

export const skills: Skill[] = [
  { name: "C#", icon: csharpIcon },
  { name: ".NET / .NET Core", icon: dotnetIcon },
  { name: "ASP.NET MVC", icon: dotnetIcon },
  { name: "Entity Framework", icon: dotnetIcon },
  { name: "React", icon: reactIcon },
  { name: "Next.js", icon: nextjsIcon },
  { name: "TypeScript", icon: typescriptIcon },
  { name: "JavaScript", icon: javascriptIcon },
  { name: "Node.js", icon: nodejsIcon },
  { name: "Tailwind CSS", icon: tailwindcssIcon },
  { name: "Material UI", icon: materialuiIcon },
  { name: "SQL Server", icon: sqlserverIcon },
  { name: "PostgreSQL", icon: postgresqlIcon },
  { name: "Oracle", icon: oracleIcon },
  { name: "Azure Cloud", icon: azureIcon },
  { name: "Docker", icon: dockerIcon },
  { name: "Keycloak", icon: keycloakIcon },
  { name: "Git", icon: gitIcon },
];

export const languages: Language[] = [
  { name: "French", level: "Native" },
  { name: "English", level: "Intermediate" },
  { name: "Turkish", level: "Fluent" },
];

export const clientProjects: ClientProject[] = [
  {
    name: "easyPENSION PRO – LALUX",
    href: "https://www.lalux.lu/en/easypension-pro-member",
    dates: "2020 – 2022",
    description:
      "Dynamic online platform for Luxembourg employers and employees to manage complementary pension plans, with robust retirement planning and added security for disability and death scenarios – interactive, secure online management.",
    technologies:
      ".NET Core, REST Web API, Clean Architecture, React, Next.js, TypeScript, Oracle, IIS, Keycloak",
    screenshot: {
      src: easypensionScreenshot,
      alt: "The easyPENSION PRO page of the LALUX website: hands typing on a laptop beside the headline “easyPENSION PRO, the new secure digital area”",
    },
  },
  {
    name: "Cargolux Compass",
    href: "https://www.cargolux.com/",
    dates: "2022 – 2023",
    description:
      "Comprehensive tool for managing air cargo logistics, enhancing route planning and cargo tracking capabilities.",
    technologies:
      ".NET Core, REST Web API, LINQ, React, TypeScript, Material UI, SQL Server, Azure Cloud",
    screenshot: {
      src: cargoluxScreenshot,
      alt: "Home page of the Cargolux website: a cargo aircraft being loaded, above a “Track and trace” search form",
    },
  },
  {
    name: "eTravel – Cargolux",
    href: "https://www.cargolux.com/",
    dates: "2023 – 2024",
    description:
      "Application for Cargolux to facilitate crew management and flight operations, improving efficiency and compliance with aviation regulations.",
    technologies:
      ".NET Core, REST Web API, LINQ, React, TypeScript, SQL Server, Azure Cloud, Azure Functions",
    screenshot: {
      src: cargoluxScreenshot,
      alt: "Home page of the Cargolux website: a cargo aircraft being loaded, above a “Track and trace” search form",
    },
  },
  {
    name: "Lexus Boutique",
    href: "https://www.lexusboutique-store.eu/",
    dates: "2017 – 2018",
    description:
      "E-commerce platform for Lexus Boutique, facilitating online sales and showcasing luxury Lexus merchandise.",
    technologies:
      "ASP.NET MVC, C#, jQuery, SQL Server, IIS, Windows Server, Responsive Design",
    screenshot: {
      src: lexusScreenshot,
      alt: "Home page of the Lexus Boutique store: a city at sunrise behind the Lexus Boutique logo and a “Discover the Collection” button",
    },
  },
  {
    name: "CED B2B Platform",
    href: "https://www.chronodiffusion.be/",
    dates: "2018",
    description:
      "B2B e-commerce platform for Chrono Euro Diffusion, enhancing online trade for luxury watches and jewelry.",
    technologies:
      "ASP.NET MVC, C#, jQuery, Bootstrap, SQL Server, IIS, Responsive Design",
    screenshot: {
      src: cedScreenshot,
      alt: "Home page of the Chrono Euro Diffusion website: the CED logo above the navigation and a close-up portrait",
    },
  },
  {
    name: "Modullo ShareCenter",
    href: "https://modullo.net/produit-erp/sharecenter/",
    dates: "2018 – 2019",
    description:
      "Centralized, secure platform for managing sensitive information for clients, suppliers and employees, streamlining access and improving operational security.",
    technologies:
      ".NET Framework, ASP.NET MVC, DevExpress, jQuery, C#, SQL Server, IIS",
    screenshot: {
      src: sharecenterScreenshot,
      alt: "The ShareCenter page of the Modullo website: an office team at work behind the ShareCenter heading",
    },
  },
  {
    name: "Employee Portal – Field & Concept",
    href: "https://www.field-concept.com/",
    dates: "2018 – 2019",
    description:
      "Employee portal to manage HR tasks such as vacation requests, expense notes, tasks and timesheet entries, improving workflow efficiency.",
    technologies:
      ".NET Framework, ASP.NET MVC, DevExpress, jQuery, C#, SQL Server, IIS",
    screenshot: {
      src: fieldConceptScreenshot,
      alt: "Home page of the Field & Concept website: the Field & Concept logo above the words “We are the fieldgood agency”",
    },
  },
  {
    name: "DOM Hoberg",
    href: "https://www.dom-security.com/be/en",
    dates: "2013 – 2015",
    description:
      "Key daily-use program for Hoberg to manage their cylinder security products, streamlining operations, improving data handling and boosting overall business efficiency.",
    technologies: "WinForms, C#, ASP.NET MVC, DevExpress, SQL Server, IIS",
    screenshot: {
      src: domSecurityScreenshot,
      alt: "Home page of the DOM Hoberg website: a digital door cylinder beside the headline “Protect your most valuable”",
    },
  },
  {
    name: "Modullo ERP",
    href: "https://modullo.net/produit-erp/gestion-commerciale/",
    dates: "2012 – 2016",
    description:
      "ERP Commercial Management module supporting SMEs in their operational tasks – streamlining business processes across commercial management, CRM and HR.",
    technologies: ".NET Framework, WinForms, DevExpress, C#, SQL Server",
    screenshot: {
      src: modulloErpScreenshot,
      alt: "The ERP page of the Modullo website: a man smiling at a laptop behind the ERP heading",
    },
  },
];
