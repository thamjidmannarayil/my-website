import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";
import ArrowIcon from "../../Icons/ArrowIcon";
import Img from "../../smallComp/image/Img";
import GithubIcon from "../../Icons/GithubIconForSomethingIveBuild";
import ExternalLink from "../../Icons/ExternalLink";
import { getTextWithHighlightedKeyword } from "../TextAndHighlight";

type Project = {
  name: string;
  subtitle: string;
  image: string;
  imageSm: string;
  description: {
    text: string;
    keywords: string[];
  };
  technologies: string[];
  githubUrl?: string;
  externalUrl: string;
  badge?: string;
};

const projects: Project[] = [
  {
    name: "ListCRM",
    subtitle: "Enterprise CRM Platform",
    image: "/projects/listcrm.png",
    imageSm: "/projects/listcrm-sm.jpg",
    description: {
        text: "ListCRM is a scalable, multi-tenant Customer Relationship Management (CRM) platform designed to streamline business operations, customer data management, and sales workflows. It features a dynamic CRM engine with customizable modules, fields, layouts, advanced Role-Based Access Control (RBAC), and configurable workflow automation. The platform integrates AI-powered record summarization, semantic search, vector-based similarity matching, and an MCP gateway for AI agent integration. Built using Python and Flask, it leverages microservices architecture, real-time WebSocket communication, asynchronous task processing, and event-driven integrations to support high-performance enterprise operations.",
        keywords: ["Customer Relationship Management (CRM)", "scalable", "multi-tenant", "customer data management", "sales workflows", "dynamic CRM engine", "customizable modules", "advanced Role-Based Access Control (RBAC)", "workflow automation", "AI-powered record summarization", "semantic search", "vector-based similarity matching", "MCP gateway", "AI agent integration", "Python", "Flask", "microservices architecture", "real-time WebSocket communication", "asynchronous task processing", "event-driven integrations", "high-performance enterprise operations" ],
    },
    technologies: ["Python/Flask", "PostgreSQL", "SQLAlchemy", "Celery", "RabbitMQ/Redis", "Azure Service Bus", "WebSockets", "gRPC", "OpenFGA", "Pinecone/pgvector", "ClickHouse", "Docker"],
    githubUrl: "https://github.com/thamjidmannarayil",
    externalUrl: "https://crm.listone.ai",
  },
  {
    name: "ListHRMS",
    subtitle: "Enterprise Human Resource Management System",
    image: "/projects/listhrms.png",
    imageSm: "/projects/listhrms-sm.jpg",
    description: {
        text: "ListHRMS is a comprehensive Human Resource Management System (HRMS) designed to automate employee lifecycle management and streamline organizational operations. It provides integrated modules for Employee Management, Attendance Tracking, Leave Management, Shift Scheduling, Payroll Administration, Recruitment, and Applicant Tracking System (ATS). The platform incorporates AI-powered resume parsing, intelligent document processing, and conversational chatbots to enhance recruitment and HR operations. Built with Python and Flask, it features secure authentication, granular access control, real-time notifications, asynchronous background processing, attendance device integrations, and scalable RESTful APIs for enterprise workforce management.",
        keywords: ["Human Resource Management System (HRMS)", "employee lifecycle management", "organizational operations", "Employee Management", "Attendance Tracking", "Leave Management", "Shift Scheduling", "Payroll Administration", "Recruitment", "Applicant Tracking System (ATS)", "AI-powered resume parsing", "intelligent document processing", "conversational chatbots", "Python", "Flask", "secure authentication", "granular access control", "real-time notifications", "asynchronous background processing", "attendance device integrations", "RESTful APIs", "enterprise workforce management"],
    },
    technologies: ["Python/Flask", "PostgreSQL", "SQLAlchemy", "Celery", "Redis/RabbitMQ", "Azure Service Bus", "WebSockets", "OpenAI/Gemini APIs", "Next.js", "TypeScript", "Docker"],
    githubUrl: "https://github.com/thamjidmannarayil",
    externalUrl: "https://people.listone.ai",
  },
  {
    name: "ListETL",
    subtitle: "Enterprise Data Import & ETL Platform",
    image: "/projects/listetl.png",
    imageSm: "/projects/listetl-sm.jpg",
    description: {
        text: "ListETL is an asynchronous data ingestion and ETL platform designed to simplify large-scale data imports into enterprise CRM systems. It provides a guided import workflow for uploading CSV, Excel, and JSON files, previewing datasets, and mapping source columns to dynamic CRM fields using an intelligent matching algorithm. The platform supports data validation, transformation, deduplication, configurable insert and update operations, and nested subform mapping. Built with Python and Flask, it leverages Celery and Redis for distributed background processing, PostgreSQL for persistent data management, and Azure Blob Storage for report handling. It also features real-time import progress tracking, row-level auditing, error reporting, and job management for reliable bulk data processing.",
        keywords: ["Data Ingestion", "ETL Platform", "Enterprise Data Import", "asynchronous data processing", "large-scale data imports", "CRM data integration", "CSV", "Excel", "JSON", "intelligent field mapping", "automated column matching", "data validation", "data transformation", "data deduplication", "bulk insert and update", "nested subform mapping", "Python", "Flask", "Celery", "Redis", "PostgreSQL", "distributed background processing", "Azure Blob Storage", "real-time progress tracking", "row-level auditing", "error reporting", "data synchronization"],
    },
    technologies: ["Python/Flask", "PostgreSQL", "SQLAlchemy", "Celery", "Redis", "Pandas", "Openpyxl", "Pydantic", "Next.js", "TypeScript", "Azure Blob Storage", "Docker"],
    githubUrl: "https://github.com/thamjidmannarayil",
    externalUrl: "https://etl.listone.ai/",
  },
  {
    name: "ListIdentity",
    subtitle: "Enterprise Identity & Access Management Platform",
    image: "/projects/listidentity.png",
    imageSm: "/projects/listidentity-sm.png",
    description: {
        text: "ListIdentity is a centralized Identity and Access Management (IAM) platform providing authentication, authorization, and user administration across the List ecosystem. It implements secure JWT-based authentication, OAuth 2.0 authorization, Single Sign-On (SSO), Multi-Factor Authentication (MFA), and granular Role-Based Access Control (RBAC) within a multi-tenant architecture. The platform includes centralized user and organization management, session control, token revocation, and application permission management. Built with Python and Flask, it exposes RESTful APIs with Swagger/OpenAPI documentation and gRPC services for secure, high-performance inter-service communication across distributed microservices.",
        keywords: ["Identity and Access Management (IAM)", "centralized authentication", "authorization", "user administration", "JWT-based authentication", "OAuth 2.0", "Single Sign-On (SSO)", "Multi-Factor Authentication (MFA)", "Role-Based Access Control (RBAC)", "multi-tenant architecture", "user and organization management", "session control", "token revocation", "application permission management", "Python", "Flask", "RESTful APIs", "Swagger/OpenAPI documentation", "gRPC services", "inter-service communication", "distributed microservices"],
    },
    technologies: ["Python/Flask", "PostgreSQL", "SQLAlchemy", "JWT/OAuth 2.0", "Redis", "RabbitMQ", "Azure Service Bus", "gRPC", "WebSockets", "Stripe", "Docker"],
    githubUrl: "https://github.com/thamjidmannarayil",
    externalUrl: "https://id.listone.ai/",
  },
  {
    name: "Line Inn",
    subtitle: "Personal Project",
    image: "/projects/lineinn.png",
    imageSm: "/projects/lineinn-sm.png",
    description: {
      text: "Building a linen e-commerce platform, a direct-to-consumer fashion marketplace focused on linen clothing and linen-based products for everyday comfort. It delivers a complete online shopping experience with features like Product Listings, Reviews & Ratings, and Favorites & Cart, enabling seamless browsing. Designed as a scalable e-commerce system supporting secure checkout with payment integration for modern retail workflows.",
      keywords: ["linen e-commerce platform", "direct-to-consumer fashion marketplace", "linen clothing", "linen-based products", "everyday comfort", "online shopping experience", "Product Listings", "Reviews & Ratings", "Favorites & Cart", "seamless browsing", "scalable e-commerce system", "secure checkout", "payment integration", "modern retail workflows"],
    },
    technologies: ["Python/Django REST Framework", "PostgreSQL", "Celery", "RabbitMQ/Redis", "Flask-SocketIO", "Docker"],
    githubUrl: "https://github.com/thamjidmannarayil",
    externalUrl: "https://lineinn.heythachu.dev",
  },
  {
    name: "The Quiet",
    subtitle: "Personal Project",
    image: "/projects/thequiet.png",
    imageSm: "/projects/thequiet-sm.png",
    description: {
      text: "I initiated The Quiet in 2021 as a demo project for my first job, which later grew into a personal passion project. Originally built with Django templates, it has since evolved into a modern stack using Django REST Framework and Next.js. The vision is to transform this platform into the official digital presence of a real resort under the same name, combining scalability and future-ready design to bring the dream of The Quiet Resort to life.",
      keywords: ["The Quiet", "demo project", "personal passion project", "Django templates", "Django REST Framework", "Next.js", "real resort", "scalability", "future-ready design", "The Quiet Resort"],
    },
    technologies: ["Python/Django", "Next.js", "PostgreSQL", "Celery", "RabbitMQ/Redis", "Docker"],
    githubUrl: "https://github.com/thamjidmannarayil/the-quiet",
    externalUrl: "https://resort.heythachu.dev",
  },
  {
    name: "App Console",
    subtitle: "Internal Web Application",
    image: "/projects/aqaryconsole.png",
    imageSm: "/projects/aqaryconsole-sm.png",
    description: {
      text: "Building the List App Console, a developer platform for seamless app integration within the List ecosystem. Built with Flask and SQLAlchemy, it enables OAuth-based app registration, webhooks, and permission management through modular APIs. Supports IP whitelisting, callback validation, and dynamic event mapping to deliver secure, scalable integrations.",
      keywords: ["List App Console", "developer platform", "app integration", "List ecosystem", "Flask", "SQLAlchemy", "OAuth-based app registration", "webhooks", "permission management", "modular APIs", "IP whitelisting", "callback validation", "dynamic event mapping", "secure, scalable integrations"],
    },
    technologies: ["Python/Flask", "Event Driven Architecture", "PostgreSQL", "Celery", "RabbitMQ/Redis", "Azure ServiceBus", "Docker"],
    githubUrl: "https://github.com/thamjidmannarayil",
    externalUrl: "https://console.listone.ai",
  },
//   {
//     name: "API Gateway",
//     subtitle: "Internal Web Application.",
//     image: "/projects/aqaryrealestate.png",
//     imageSm: "/projects/aqaryrealestate-sm.jpg",
//     description: {
//       text: "Architected the List API Gateway as the central entry point for all List microservices. Built with Flask and Nginx, it manages routing, authentication, rate limiting, and service-level security. Integrated with the Identity Service for JWT validation and RBAC, featuring centralized logging and dynamic service discovery for high availability and scalability.",
//       keywords: ["List API Gateway", "central entry point", "List microservices", "Flask", "Nginx", "routing", "authentication", "rate limiting", "service-level security", "Identity Service", "JWT validation", "RBAC", "centralized logging", "dynamic service discovery", "high availability", "scalability"],
//     },
//     technologies: ["Python/Flask", "Docker"],
//     githubUrl: "https://github.com/thamjidmannarayil",
//     externalUrl: "https://aqaryaid.com/",
//   },
  {
    name: "Explore World",
    subtitle: "Travel and Tourism",
    image: "/projects/exploreworld.jpg",
    imageSm: "/projects/exploreworld-sm.jpg",
    description: {
      text: "I had the opportunity to spearhead the backend development of a travel aggregator platform, leveraging a microservices architecture. My focus was on integrating payment gateways and third-party APIs such as Elasticsearch, ensuring a scalable architecture for smooth transactions and an enhanced user experience.",
      keywords: ["microservices architecture", "payment gateways", "third-party APIs", "Elasticsearch", "scalable architecture", "user experience"],
    },
    technologies: ["Python/Django", "Elastic Search", "Django Rest Framework", "Postgres", "Docker", "Celery/Redis"],
    githubUrl: "https://github.com/flycatchinfotech/explore-world",
    externalUrl: "https://www.exploreworld.com/",
  },
  {
    name: "Wearlay",
    subtitle: "CRM & Inventory Management",
    image: "/projects/wearlay.png",
    imageSm: "/projects/wearlay-sm.jpg",
    description: {
      text: "I led the backend development of a CRM & Inventory system, built with Django and Django REST Framework. The platform automated lead workflows and optimized warehouse management, while a customized Django Admin with integrated analytics enabled data-driven decision making for improved business operations.",
      keywords: ["Django", "Django REST Framework", "lead workflows", "warehouse management", "Django Admin", "analytics"],
    },
    technologies: ["Python/Django", "Django Rest Framework", "PostgresSQL", "Docker", "Celery/Redis"],
    externalUrl: "https://www.wearlay.in/",
  },
  {
    name: "Al Maarefa",
    subtitle: "Learning & Management System",
    image: "/projects/almaarefa.png",
    imageSm: "/projects/almaarefa-sm.jpg",
    description: {
      text: "I led the backend development of a role-based academic platform designed for students, instructors, and admins. The system included academic tracking, messaging, and payment management. I also developed an online admission system, centralizing registration, document upload, and interview processes, improving efficiency for both applicants and staff.",
      keywords: ["academic platform", "students", "instructors", "admins", "academic tracking", "messaging", "payment management", "online admission system", "registration", "document upload", "interview processes", "applicants", "staff"],
    },
    technologies: ["Python/Django", "Django Rest Framework", "PostgresSQL", "Docker", "Celery/Redis"],
    githubUrl: "https://github.com/flycatchinfotech/al-maarefa-backend",
    externalUrl: "https://my.um.edu.sa/",
  },
  {
    name: "Away2gether",
    subtitle: "Hospitality Management",
    image: "/projects/away2gether.png",
    imageSm: "/projects/away2gether-sm.jpg",
    description: {
      text: "I solely developed the backend of a hospitality platform using Django CMS, and PostgreSQL. The platform enhanced user experience through interactive elements built with AJAX and JavaScript. I also ensured scalability and data integrity, laying the foundation for future enhancements.",
      keywords: ["hospitality platform", "Django CMS", "PostgreSQL", "user experience", "interactive elements", "AJAX", "JavaScript", "scalability", "data integrity", "enhancements"],
    },
    technologies: ["Python/Django", "CMS", "PostgresSQL", "html/css", "Javascript", "Docker"],
    githubUrl: "https://github.com/flycatchinfotech/awaytogether-website",
    externalUrl: "https://www.myawaytogether.com/",
  },
  {
    name: "Redalion",
    subtitle: "Innovative E-Commerce Platform",
    image: "/projects/redalion.png",
    imageSm: "/projects/redalion-sm.png",
    description: {
      text: "I led the backend development of a platform that links QR-coded medallions to digital ancestral profiles, featuring secure authentication and profile management. The system was built with a focus on scalability and clean code, ensuring a solid foundation for future enhancements.",
      keywords: ["QR-coded medallions", "digital ancestral profiles", "secure authentication", "profile management", "scalability", "clean code", "future enhancements"],
    },
    technologies: ["Python/Django", "PostgresSQL", "html/css", "Javascript", "Docker", "Stripe"],
    githubUrl: "https://github.com/flycatchinfotech/redalion",
    externalUrl: "https://www.redalion.com",
    badge: "🧱 On Hold...",
  },
];

export default function SomethingIveBuilt() {
  const router = useRouter();

  return (
    <div
      id="SomethingIveBuiltSection"
      className="relative w-full overflow-x-clip py-10 sm:py-12 lg:py-14"
    >
      <div className="content-viewport relative z-10 flex flex-col space-y-8 sm:space-y-10 lg:space-y-12">
      {/* // ? Title   */}
      <div data-aos="fade-up" className=" flex flex-row  items-center md:px-0">
        <ArrowIcon className={"flex-none h-5 md:h-6 w-5 md:w-5 translate-y-[2px] text-AAsecondary"} />
        <div className="flex-none flex-row space-x-2 items-center pr-2">
          <span className="font-Header font-bold tracking-wider text-AATextPrimary text-lg md:text-2xl w-44 md:w-56 opacity-85">
            {" "}
            Some Things I&apos;ve Built
          </span>
        </div>
        <div className="bg-AATextMuted h-[0.2px] w-full xl:w-1/3 md:w-1/2"></div>
      </div>

      <div className="flex flex-col space-y-8 md:space-y-16 xl:space-y-20">
        {projects.map((project, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div key={index} data-aos="fade-up" className="relative md:grid md:grid-cols-12 w-full md:h-96">
              {/* Desktop image */}
              <div
                className="hidden z-10 py-4 absolute md:grid grid-cols-12 w-full h-full content-center"
              >
                <div className={`relative rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5 overflow-hidden w-full h-full ${isLeft
                  ? "col-start-6 col-span-7 3xl:col-start-7 3xl:col-span-6 4xl:col-start-8 4xl:col-span-5"
                  : "col-span-7 3xl:col-span-6 4xl:col-span-5"
                  }`}>
                  <a href={project.externalUrl} target="_blank" rel="noreferrer">
                    <div
                      className="absolute w-full h-full bg-black transition-opacity opacity-20 hover:opacity-0 hover:cursor-pointer duration-300 z-10"
                    ></div>
                  </a>

                  {project.badge && (
                    <div className="absolute px-2 bg-AAprimary rounded ml-4 mt-2 z-20">
                      <span className="text-AATextPrimary keyword-hover text-xs">{project.badge}</span>
                    </div>
                  )}

                  <Img src={project.image} alt={"Project Screen shot"} className={`w-full rounded-xl h-full object-cover `} />
                </div>
              </div>

              {/* Content */}
              <div className="relative flex h-auto w-full flex-col justify-center p-[2px] md:absolute md:grid md:h-full md:min-h-0 md:grid-cols-12 md:p-0 md:block">

                {project.badge && !isLeft && (
                  <div className="absolute top-4 right-4 md:hidden z-40">
                    <span className="text-AATextPrimary keyword-hover sm:text-lg bg-AAprimary px-3 py-1 rounded-full">{project.badge}</span>
                  </div>
                )}

                <div
                  className={`liquid-glass liquid-glass--overlay project-card-liquid-glass relative z-30 flex h-auto w-full flex-col justify-center gap-3 p-3 sm:p-4 md:m-0 md:h-full md:min-h-0 md:gap-0 md:rounded-lg md:p-0 ${isLeft
                    ? "xl:col-span-7 xl:col-start-1 3xl:col-span-7 3xl:col-start-1 4xl:col-span-8 4xl:col-start-1 col-span-8 md:order-1"
                    : "xl:col-span-7 xl:col-start-6 3xl:col-span-7 3xl:col-start-6 4xl:col-span-8 4xl:col-start-6 col-start-5 col-span-8 items-start md:items-end"
                    }`}
                >
                  <div className={`flex flex-col space-y-1 z-10 ${isLeft ? "" : "md:items-end"}`}>
                    <span className="project-subtitle text-AATextMuted md:text-gray-500 font-medium text-base">{project.subtitle}</span>
                    <a href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                      <span className="text-AATextPrimary md:text-gray-900 keyword-hover font-bold text-xl hover:cursor-pointer">
                        {project.name}
                      </span>
                    </a>
                  </div>

                  <div className="liquid-glass liquid-glass--overlay project-liquid-glass z-10 w-full shrink-0 p-2 md:shrink md:p-6">
                    <p
                      className={`project-description text-AATextPrimary text-sm md:text-base leading-relaxed ${isLeft ? "text-left" : "text-left md:text-right"}`}
                      dangerouslySetInnerHTML={{
                        __html: getTextWithHighlightedKeyword(project.description.text, project.description.keywords).replace(/class="text-AAsecondary/g, 'class="text-AAsecondary font-semibold'),
                      }}
                    />
                  </div>

                  <ul
                    className={`flex flex-wrap w-full text-AATextMuted md:text-gray-500 text-sm font-Text2 ${isLeft ? "" : "md:justify-end"
                      }`}
                  >
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="pr-4 z-10 hover:text-AAsecondary md:hover:text-black transition-colors cursor-default">{tech}</span>
                    ))}
                  </ul>

                  <div className="z-10 flex fle-row space-x-5 sm:pt-0 pt-2">
                    {project.githubUrl && <GithubIcon link={project.githubUrl} />}
                    <a href={project.externalUrl} target={"_blank"} rel="noreferrer">
                      <ExternalLink url={""} router={router} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}
