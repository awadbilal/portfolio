import UPayments from "../../locales/images/logos/upayments.svg";
import WesterOps from "../../locales/images/logos/westerops.png";
import Microfon from "../../locales/images/logos/microfon.png";
import ReCoded from "../../locales/images/logos/recoded.png";
import Zayoom from "../../locales/images/logos/zayoom.png";
import Limak from "../../locales/images/logos/limak.png";

// Work experience, newest first. Taken from the CV data.
// Put **two stars** around words to make them bold.
// logoDark: true puts the logo on a dark tile (for white logos).
const experienceList = [
  {
    role: "Front-End Team Lead",
    company: "UPayments",
    location: "Kuwait City, Kuwait",
    dates: "Dec 2024 - Present",
    logo: UPayments,
    link: "https://upayments.com/en/",
    points: [
      "Led and mentored a frontend team of 4 developers, improving overall team performance metrics by **82%** through better planning, code reviews, and learning sessions.",
      "Oversee **6** production applications while contributing to additional internal platforms.",
      "Architected and maintained scalable frontend applications with Next.js, React.js, TypeScript, and SSR, serving **thousands** of active merchants with high performance, reliability, and maintainability.",
      "Led platform upgrades and optimization initiatives, including code splitting, lazy loading, and asset optimization, achieving a **30%+** improvement in performance and application speed.",
      "Collaborated cross-functionally with backend, product, and design teams to deliver **100+** major features with a **90%** on-time delivery rate.",
      "Plan and coordinate **5+** quarterly and **15+** monthly initiatives, aligning engineering priorities with business objectives and KPIs.",
      "Reduced production incidents by **75%+** through proactive monitoring, platform improvements, and stronger engineering practices.",
      "Own the code review, development, UAT, and production release processes, including deployment coordination and post-release monitoring.",
      "Led and contributed to **500+** feature and bug-fix pull requests merged and released to production.",
      "Act as the technical escalation point for critical production incidents and merchant-impacting issues.",
      "Lead CVE monitoring, dependency upgrades, vulnerability remediation, and platform security improvements.",
      "Work with QA, DevOps, SecOps, cybersecurity, compliance, and AML teams on business-critical initiatives.",
      "Implemented reusable component libraries and design systems, cutting UI development time by **50%** across multiple projects.",
      "Improved SEO and discoverability for merchant-facing platforms, increasing organic visibility.",
      "Introduced Husky and linting tools to enforce code quality and coverage, while maintaining the standardization of the codebase.",
      "Worked closely with product managers and designers to translate management requirements into technical and functional specifications that guide the team.",
      "Report to management and the CTO on progress, risks, blockers, priorities, and platform health.",
      "Take part in technical hiring, interviews, and candidate assessments.",
    ],
  },
  {
    role: "Mid-Senior Fullstack and AI Developer",
    company: "WesterOps",
    location: "Istanbul, Türkiye",
    dates: "Jan 2023 - Dec 2024",
    logo: WesterOps,
    link: "https://www.westerops.com/",
    points: [
      "Worked as frontend team lead developer.",
      "Conducted code reviews and approved merge requests.",
      "Optimized and improved application functionality and features.",
      "Created and assigned tasks and followed up on agile boards.",
      "Prepared documentation, application status reports, and project completion Excel sheets.",
      "Added an extra layer of security by encoding and decoding API tokens to prevent user manipulation on websites.",
      "Worked on an AI chatbot system using Python, LangChain, Falcon, and HuggingFace.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "WesterOps",
    location: "Istanbul, Türkiye",
    dates: "Apr 2022 - Jan 2023",
    logo: WesterOps,
    link: "https://www.westerops.com/",
    points: [
      "Worked on multiple projects simultaneously, including e-commerce, crypto, and blockchain apps.",
      "Developed web-based mini-apps for super-apps such as Kobil and IstanbulSenin.",
      "Managed, developed, and tested new features.",
      "Fixed issues, bugs, and sophisticated problems.",
      "Documented, built, and deployed both web and mobile applications.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "E-Bursum Microfon",
    location: "Istanbul, Türkiye",
    dates: "Aug 2021 - Jan 2022",
    logo: Microfon,
    link: "https://microfon.co/",
    points: [
      "Planned, developed, tested, deployed, and maintained web applications.",
      "Provided effective troubleshooting and remediation for web applications.",
      "Created web pages and forms to serve the needs of the website.",
      "Linked and used RESTful APIs from Swagger to display data and information.",
      "Debugged and solved complicated issues.",
      "Used Bitbucket, Jira, and Microsoft Azure DevOps for code repositories and agile sprint planning.",
      "Used Zeplin for the UX/UI design of the project.",
    ],
  },
  {
    role: "Frontend Web Developer (Apprenticeship)",
    company: "Re:Coded",
    location: "Istanbul, Türkiye",
    dates: "Apr 2021 - Sep 2021",
    logo: ReCoded,
    link: "https://recoded.org/",
    intro: "Over five months, I improved my technical, social, and problem-solving skills, including:",
    points: [
      "HTML5, CSS3, and JavaScript.",
      "React, React Hooks, and React dependencies.",
      "RESTful API usage and implementation.",
      "Firestore, Firebase, and Google authentication.",
      "Time management, teamwork, business communication, career prep, agile management, and scrum planning.",
    ],
  },
  {
    role: "Media Assistant & Data Entry Specialist (Part-time)",
    company: "Zayoom Enterprise and Blooms Group",
    location: "Al-Salmiya, Kuwait",
    dates: "Oct 2020 - Jan 2021",
    logo: Zayoom,
    link: "https://zayoom.com/",
    points: [
      "Performed fast, accurate data entry for a consumer electronics startup focused on gaming products.",
      "Merged data with existing data sets, careful to keep old data sets and documentation.",
      "Added product data to the website, including images, descriptions, and short descriptions.",
      "Edited photos and videos for social media advertising.",
      "Shot video of Xiaomi electric bikes to be presented to Xiaomi headquarters.",
      "Shot and edited product photos for small startups.",
      "Shot and edited product unboxing videos.",
    ],
  },
  {
    role: "Planning and Cost Control (Intern)",
    company: "Limak İnşaat Kuwait S.P.C",
    location: "Kuwait New International Airport Project, Kuwait",
    dates: "Jan 2020 - Mar 2020",
    logo: Limak,
    logoDark: true,
    link: "https://www.limak.com.tr/",
    points: [
      "Gathered information on the project and its factors, including from the airport diagram using 3ds Max.",
      "Participated in multiple departmental meetings to understand the nature of the workflow.",
      "Collected and sent information regarding the construction itself.",
      "Toured the site for better understanding and data gathering.",
      "Generated daily, weekly, bi-weekly, and monthly reports.",
    ],
  },
];

export default experienceList;
