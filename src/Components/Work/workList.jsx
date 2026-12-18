import SBN from '../../locales/images/SBN.png';
import SBP from "../../locales/images/SBP.png";
import SBP1 from "../../locales/images/SBP1.png";
import SBP2 from "../../locales/images/SBP2.png";
import SBP3 from "../../locales/images/SBP3.png";
import SBP4 from "../../locales/images/SBP4.png";
import SBP5 from "../../locales/images/SBP5.png";
import SBP6 from "../../locales/images/SBP6.png";
import SBP7 from "../../locales/images/SBP7.png";
import SBPVideo from "../../locales/videos/SBP.mp4";
import PORT from "../../locales/images/PORT.png";
import PORTVideo from "../../locales/videos/PORT.mp4";
import LL from "../../locales/images/LL.png";
import LLVideo from "../../locales/videos/LL.mp4";
import Microfon from "../../locales/images/Microfon.png";
import MicrofonVideo from "../../locales/videos/Microfon.mp4";
import LLD from "../../locales/images/LLDD.png";
import LLL from "../../locales/images/LLDL.png";
import LLDVideo from "../../locales/videos/LLD.mp4";
import SS from "../../locales/images/SS.png";
import SSVideo from "../../locales/videos/SS.mp4";
import BAP from "../../locales/images/BAP.png";
import BAPVideo from "../../locales/videos/BAP.mp4";
import PRM from "../../locales/images/prm.png";
import PRMVideo from "../../locales/videos/PRM.mp4";
import IMDBA from "../../locales/images/imdba.png";
import IMDBAVideo from "../../locales/videos/IMDBA.mp4";
import ML from "../../locales/images/ML.png";
import MLVideo from "../../locales/videos/ML.mp4";
import BS from "../../locales/images/BS.png";
import BSVideo from "../../locales/videos/BS.mp4";
import WOD from "../../locales/images/WOD.png";
import WOD1 from "../../locales/images/WOD1.png";
import WOD2 from "../../locales/images/WOD2.png";
import WOD3 from "../../locales/images/WOD3.png";
import WOD4 from "../../locales/images/WOD4.png";
import WODVideo from "../../locales/videos/WOD.mp4";
import WOV from "../../locales/images/WOV.png";
import WOK from "../../locales/images/WOK.png";
// UPayments: the name without a number is the card thumbnail, numbered ones are shown on the project page.
import UPDASH from "../../locales/images/UPDASH.png";
import UPDASH1 from "../../locales/images/UPDASH1.png";
import UPDASH2 from "../../locales/images/UPDASH2.png";
import UPDASH3 from "../../locales/images/UPDASH3.png";
import UPDASH4 from "../../locales/images/UPDASH4.png";
import UPSTORE from "../../locales/images/UPSTORE.png";
import UPSTORE1 from "../../locales/images/UPSTORE1.jpg";
import UPSTORE2 from "../../locales/images/UPSTORE2.jpg";
import UPUINVOICE from "../../locales/images/UPUINVOICE.png";
import UPCHECKOUT from "../../locales/images/UPCHECKOUT.png";
import UPCHECKOUT1 from "../../locales/images/UPCHECKOUT1.png";
import UPMFA from "../../locales/images/UPMFA.png";
import UPMFA1 from "../../locales/images/UPMFA1.png";
import UPMFA2 from "../../locales/images/UPMFA2.png";
import UINTERFACE from "../../locales/images/UINTERFACE.jpg";

// The first 3 entries are shown on the home page as "Featured Works".
const workList = [
  {
    title: 'UPayments: Merchant Dashboard',
    date: 'Present',
    languages: "Next.js / React / TypeScript / Tailwind CSS / NextAuth",
    image: UPDASH,
    description: "The UPayments Merchant Dashboard (my.upayments.com) is the single place where thousands of merchants in Kuwait run their business: one account for invoices and payment links, online stores, the payment gateway, and POS devices. As Front-End Team Lead at UPayments, I lead the team that builds and maintains it, from architecture, code reviews, and releases to performance, SEO, and security improvements.",
    functionalities: [
      "One dashboard for all services (UPay, UStore, UInterface, UPoS)",
      "Revenue by service and sales analytics",
      "Invoices and payment links",
      "Refunds and transaction reports",
      "Payment methods per service (KNET, cards, Apple Pay, ...)",
      "Branded payment page settings",
      "Checkout link management",
      "Online store orders and catalog management",
      "Two-factor authentication and security settings",
      "Arabic and English (RTL) support",
      "Responsive design for web and mobile",
    ],
    technologies: [
      "Next.js (Pages Router, SSR)",
      "React & TypeScript",
      "Tailwind CSS & Headless UI",
      "NextAuth (sessions and route middleware)",
      "React Query & Axios",
      "Formik & Yup",
      "i18next (Arabic / English, RTL)",
      "TanStack Table",
      "Chart.js & ApexCharts",
      "Firebase Cloud Messaging (web push, replacing OneSignal)",
      "Google Maps API",
      "Drag and drop (dnd-kit, react-beautiful-dnd)",
      "Framer Motion & Swiper",
      "Freshchat & DocuSign integrations",
      "Content Security Policy hardening",
      "Jest, React Testing Library & Cypress",
      "Storybook",
      "ESLint, Husky & conventional commits",
    ],
    imageGroup: [UPDASH1, UPDASH2, UPDASH3, UPDASH4],
    video: "",
    link: 'https://my.upayments.com/auth/login'
  },
  {
    title: 'UPayments: UStore',
    date: 'Present',
    languages: "Next.js (App Router) / React / TypeScript / Tailwind CSS",
    image: UPSTORE,
    description: "UStore is UPayments' e-commerce platform that lets entrepreneurs and businesses in Kuwait launch their own online store with payments, delivery, and store management built in. Thousands of stores run on it. As Front-End Team Lead, I lead the team that builds and maintains it.",
    functionalities: [
      "Ready-made online storefront",
      "Built-in payments (KNET, Visa, Mastercard, Apple Pay)",
      "Delivery and pickup options",
      "Product catalog and categories",
      "Cart and checkout",
      "Multi-currency and Arabic / English",
      "Automatic discounts and discount codes",
      "Bookings and links page",
      "Inventory with low-stock alerts",
      "Store themes (Simple and Pro)",
      "SEO settings",
      "Mobile-first responsive design",
    ],
    technologies: [
      "Next.js App Router (SSR)",
      "React & TypeScript",
      "Tailwind CSS",
      "Redux",
      "NextAuth / Auth.js (JWT sessions, token refresh)",
      "Single sign-on (SSO) with merchant logins",
      "Edge middleware for protected pages",
      "Axios with auth interceptors",
      "Swiper",
      "Google Analytics",
      "Performance and SEO optimization",
      "Jest & Cypress",
    ],
    imageGroup: [UPSTORE1, UPSTORE2],
    video: "",
    link: 'https://ustorelink.upayments.com/vpdQZZ5n6E'
  },
  {
    title: 'UPayments: UInvoice',
    date: 'Present',
    languages: "Next.js / React / TypeScript / Tailwind CSS",
    image: UPUINVOICE,
    description: "UInvoice (UPay) is UPayments' online invoicing service. Merchants create an invoice in seconds, share it as a payment link, and track when it is paid, all from the Merchant Dashboard or the mobile app. I lead the front-end team that builds and maintains the invoicing experience.",
    functionalities: [
      "Create invoices with customer details and amount",
      "Share by SMS, email, or WhatsApp",
      "Pay by KNET, cards, Apple Pay, Google Pay, Samsung Pay",
      "Single-use and multi-use payment links",
      "Scheduled recurring payment links",
      "Real-time payment status tracking",
      "Monthly reports and comparisons",
      "Export and share invoices",
      "Bulk invoice creation",
      "Top-up invoices",
      "Printable invoices",
    ],
    technologies: [
      "Next.js (Pages Router)",
      "React & TypeScript",
      "Tailwind CSS & Headless UI",
      "Formik & Yup",
      "React Query & Axios",
      "TanStack Table",
      "i18next (Arabic / English)",
      "Day.js & date-fns",
      "react-to-print (printable invoices)",
      "Firebase Cloud Messaging (invoice push alerts)",
      "NextAuth",
    ],
    imageGroup: [],
    video: "",
    link: 'https://upayments.com/en/upay'
  },
  {
    title: 'UPayments: UCheckout Links',
    date: 'Present',
    languages: "Next.js / React / TypeScript / Tailwind CSS",
    image: UPCHECKOUT,
    description: "UCheckout Links give every merchant a customizable checkout page behind a short link. Customers open the link, enter the amount, and pay, and the invoice is created automatically. Merchants can brand the page and decide which customer details to collect. My team builds and maintains it.",
    functionalities: [
      "Custom short checkout link",
      "Customer enters the amount and pays",
      "Invoice created automatically",
      "Custom header color",
      "Mandatory, optional, or hidden customer fields",
      "Custom fields",
      "Preset amounts and description",
      "One-click sharing (WhatsApp, Facebook, X)",
      "QR code for the checkout link",
    ],
    technologies: [
      "Next.js (Pages Router)",
      "React & TypeScript",
      "Tailwind CSS",
      "Formik & Yup (custom fields)",
      "React Query mutations",
      "react-color (header color picker)",
      "react-share (social sharing)",
      "QR code generation (react-qrcode-logo)",
      "i18next (Arabic / English)",
    ],
    imageGroup: [UPCHECKOUT1],
    video: "",
    link: 'https://help.upayments.com/en/support/solutions/articles/150000167541-checkout-page'
  },
  {
    title: 'UPayments: UInterface',
    date: 'Present',
    languages: "Next.js / React / TypeScript / Tailwind CSS",
    image: UINTERFACE,
    description: "UInterface is the UPayments Payment Gateway user interface: the payment page that customers see when a website or app accepts payments through UPayments APIs or plugins. It works both as a UPayments-hosted checkout and as a white-label payment page with the merchant's own branding. On the merchant side, the API Service section of the dashboard covers API details, multi-vendor accounts, and settlement reports. My team builds and maintains both.",
    functionalities: [
      "Hosted and white-label payment page",
      "KNET, Visa, Mastercard, Apple Pay, Google Pay, Samsung Pay",
      "Saved cards (MPGS and KNET KFAST)",
      "Merchant logo and branding",
      "Multi-currency support",
      "Multi-merchant payments for marketplaces",
      "Plugins for Shopify, WooCommerce, Magento, and more",
      "PCI-DSS Level 1 environment",
      "API details and getting-started guide in the dashboard",
      "Multi-vendor and sub-vendor management",
      "Sub-vendor deposits report",
    ],
    technologies: [
      "Next.js (Pages Router)",
      "React & TypeScript",
      "Tailwind CSS",
      "React Query & Axios",
      "TanStack Table (vendor and deposit reports)",
      "Formik & Yup",
      "i18next (Arabic / English)",
      "RESTful APIs and webhooks",
      "Content Security Policy",
      "CVE monitoring and dependency upgrades",
    ],
    imageGroup: [UINTERFACE],
    video: "",
    link: 'https://upayments.com/en/uinterface'
  },
  {
    title: 'UPayments: MFA',
    date: 'Present',
    languages: "Next.js 15 / React 19 / TypeScript / Tailwind CSS v4",
    image: UPMFA,
    description: "Multi-factor authentication for UPayments merchant accounts. After entering their password, merchants confirm a one-time code before they can access the Merchant Dashboard, adding an extra layer of protection to every account. My team builds and maintains it.",
    functionalities: [
      "Two-factor authentication on login",
      "One-time codes by email, WhatsApp, or SMS",
      "Preferred method in Security Settings",
      "Active sessions with device and browser details",
      "Revoke a session or device",
      "Re-verification for revoked devices",
    ],
    technologies: [
      "Next.js 15 App Router (Turbopack)",
      "React 19 & TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui (Radix UI)",
      "Sonner toasts & Lucide icons",
      "next-themes (light / dark)",
      "input-otp (one-time code input)",
      "next-intl (Arabic / English routes)",
      "ua-parser-js (device and session details)",
      "Next.js middleware",
      "Axios",
      "ESLint, Prettier & Husky",
    ],
    imageGroup: [UPMFA1, UPMFA2],
    video: "",
    link: 'https://help.upayments.com/en/support/solutions/articles/150000209785-how-to-configure-two-factor-authentication-settings'
  },
  {
    title: 'WesterOps: Shift-Wallet DO-QI',
    date: '12/2024',
    languages: "React / JS / HTML5 / CSS3 / Figma",
    image: WOK,
    description: "DO-QI is an online miniApp platform that will be used in parallel with its parent application Kobil-SuperApp. It provides the ability for its users to link their crypto wallets and followup their cryptocurrency assets along with their NFT collectibles, they can interact, send, and receive various currencies online with a click of a button.",
    functionalities: [
      "Importing wallet",
      "Encrypting/Decrypting information and transfers",
      "Account sign-up",
      "Account log-in",
      "Account history",
      "Account info",
      "Ordering Food",
      "Meals display",
      "Chef's display",
      "Payment gate-away",
      "Filtering and Sorting System",
      "Contacting Courier / Courier delivery system",
      "Cloud Database Integration"
      ],
    technologies: [
      "GitLab",
      "Clockify",
      "Kobil Jira - Agile Methodologies",
      "Python - BE",
      "React uuid",
      "React Icons",
      "React router-dom",
      "React Axios",
      "Javascript encryption/decryption",
      "Figma",
    ],
    imageGroup: [WOK],
    video: "",
    link: 'https://awadbilal.github.io/portfolio/'
  },
  {
    title: 'WesterOps: VidiEats Mobile',
    date: '08/2022',
    languages: "React-Native / JS / CSS3 / Figma / Firebase",
    image: WOV,
    description: "VidiEats is an online application that specializes in connecting customers and chefs, customers can order home made food by chefs or restaurant food. The application provides a variety of options to communicate and order online.",
    functionalities: [
      "Account sign-up",
      "Account log-in",
      "Account history",
      "Account info",
      "Ordering Food",
      "Meals display",
      "Chef's display",
      "Payment gate-away",
      "Filtering and Sorting System",
      "Contacting Courier / Courier delivery system",
      "Cloud Database Integration"
      ],
    technologies: [
      "GitLab",
      "Clockify",
      "NiftyPM",
      "Google Firebase",
      "Apple Developer Terminal",
      "Google Developer Terminal",
      "Python - BE",
      "React-native uuid",
      "React-native Icons",
      "React-native Navigation",
      "React-native Axios",
      "Figma",
    ],
    imageGroup: [WOV],
    video: "",
    link: 'https://apps.apple.com/tr/app/vidieats/id1609941652'
  },
  {
    title: 'WesterOps: Döngü',
    date: '08/2022',
    languages: "React / JS / HTML5 / MaterialUi / Figma / Firebase",
    image: WOD,
    description: "Döngü is an online platform which actively links restaurants and customers using a singular application. It provides the ability to use 3 categories of users, a customer, a restaurant owner, and a super admin user who can control everything in the app, specifically the list of users, customers, and restaurants.",
    functionalities: [
      "Responsive design",
      "Account sign-up",
      "Account log-in",
      "Account history",
      "Account info",
      "Ordering Food",
      "Restaurants display",
      "Payment gate-away",
      "Filtering and Sorting System",
      "Contact form",
      "Cloud Database Integration"
      ],
    technologies: [
      "GitLab",
      "Clockify",
      "NiftyPM",
      "Google Firebase",
      "AWS",
      "Python - BE",
      "React uuid",
      "React Material Ui",
      "React Icons",
      "React Router-dom",
      "React Axios",
      "Figma",
      "Adobe XD"
    ],
    imageGroup: [WOD, WOD1, WOD2, WOD3, WOD4],
    video: WODVideo,
    link: 'https://www.dongu.com/'
  },
  {
    title: 'Splash By Noor',
    date: '07/2022',
    languages: "React / JS / HTML5 / SCSS / Figma / Firebase",
    image: SBN,
    description: "Splash By Noor 'SBN' is an online platform that provide the ability for its admin to post and edit products online where the admin can receive orders, custom orders, and messages in real-time. The aim of this project was to allow the creativity of a friend who designs and customize various sneakers, bags, hats, accessories and many more.",
    functionalities: [
      "Responsive design",
      "Account sign-up",
      "Account log-in",
      "Account history",
      "Account info",
      "Hovering images",
      "Product display",
      "Cart and checkout pages",
      "Filtering and Sorting System",
      "Contact form",
      "Cloud Database Integration"
      ],
    technologies: [
      "Github",
      "Github Pages",
      "Figma",
      "Google Firebase",
      "Google Authentication",
      "Google Storage",
      "SCSS",
      "SASS",
      "React uuid",
      "React AntDesign",
      "React Icons",
      "React Router-dom",
      "React Jest-testing"
    ],
    imageGroup: [SBN],
    video: "",
    link: 'https://awadbilal.github.io/sbn/'
  },
  {
    title: 'Splash By Noor UX/UI',
    date: '01/2022',
    languages: "Figma / CSS3",
    image: SBP,
    description: "A project idea that was inspired after checking my friend instagram page for selling customized products using color painting Hence, the idea came to create a project which will be constructed as an e-commerce website for selling products, and while in the way of creating it, i will also help my friend publish her work on a website where customers can check it more freely. I chose this specific task as a project since it is colorful, lovely, and would look amazing if it were to be implemented, so i started designing the website itself before developing it!",
    functionalities: [
      "Responsive design",
      "Products Display",
      "Admin Control",
      "Colorful design",
      "Research",
      "Presentation"
      ],
    technologies: [
      "Figma",
      "CSS3"
    ],
    imageGroup: [SBP1, SBP2, SBP3, SBP4, SBP5, SBP6, SBP7],
    video: SBPVideo,
    link: 'https://www.figma.com/file/Gptl0fjE21bzn0GkAOfvlq/Splash-By-Nour-Shop?node-id=0%3A1'
  },
  {
    title: 'Personal Portfolio',
    date: '01/2022',
    languages: "React / JS / HTML5 / CSS3 / Figma",
    image: PORT,
    description: "Portfolio website, designed and inspired after i have seen my colleagues portfolios, as a challenge to myself i started developing this application in January 1st, 2022. Before developing this project i created an initial design to help me visualize the final outcome, and i am glad about that because now i am satisfied with the final outcome, also it increased my experience a bit, so its a win-win situation. Hope you enjoy your tour!",
    functionalities: [
      "Responsive design",
      "Unique list display",
      "Personalized database",
      "Controlled general styling"
    ],
    technologies: [
      "Google firebase",
      "Github",
      "React Bootstrap",
      "React Bootstrap-icons",
      "React Icons",
      "React DevIcons",
      "React AOS",
      "React I18next",
      "React Router-dom"
    ],
    imageGroup: [],
    video: PORTVideo,
    link: 'https://awadbilal.github.io/portfolio/'
  },
  {
    title: 'Luxury Lingerie',
    date: '01/2022',
    languages: "PHP / WordPress / CSS3",
    image: LL,
    description: "LuxuryLingerie is a website application designed for the purpose of e-commerce, i was the only developer of this website for this startup. It has been built using Wordpress mainly along with CSS3 editing for page specific items, and lastly using some PHP changes in order to display according to the pre-agreed upon design.",
    functionalities: [
      "Responsive design",
      "Payment getaway",
      "Account sign-up",
      "Account log-in",
      "Account history",
      "Account info",
      "Hovering images",
      "Product display",
      "Cart and checkout pages",
      "Search bar",
      "Multiple languages support",
      "Contact form"
    ],
    technologies: [
      "Wordpress",
      "Sailent theme",
      "WooCommerce",
      "WooCommerce Payments",
      "YITH WooCommerce AJAX Product Filter",
      "Contact form 7",
      "Polylang",
      "Popup maker",
      "Under construction"
    ],
    imageGroup: [LLD],
    video: LLVideo,
    link: 'http://luxurylng.com/'
  },
  {
    title: 'E-Bursum Microfon',
    date: '12/2021',
    languages: "React / JS / HTML5 / CSS3",
    image: Microfon,
    description: "I worked at E-bursum as front-end web developer intern for a period of four months in the project of building Microfon online application. Microfon is a Turkish company the provides scholarships and internships opportunities for students. During my work i have built pages, integrated functionalities, controlling forms, and connecting with Swagger API servers. ",
    functionalities: [
      "Responsive design",
      "Email verification",
      "Phone number verification",
      "Password reset",
      "Controlled forms",
      "iframe video playback",
      "Completion ratio bars",
      "Charts display",
      "Using API data",
      "Payment gateway"
    ],
    technologies: [
      "Agile development",
      "Bitbucket",
      "Microsoft Azure devOps",
      "Swagger",
      "Zeplin",
      "React-bootstrap",
      "React Axios",
      "React Chart-js",
      "React Beautiful-dnd",
      "React Icons",
      "React Calender",
      "React Chatbox",
      "React Multi-carousel",
      "React Redux",
      "React uuid",
      "React Search-fields",
      "React Datepicker",
      "React Router-dom"
    ],
    imageGroup: [],
    video: MicrofonVideo,
    link: 'https://microfon.co/'
  },
  {
    title: 'Luxury Lingerie UX/UI',
    date: '11/2021',
    languages: "Figma / CSS3",
    image: LLD,
    description: "Worked as a freelancer for the development process of a responsive UX/UI design for a new startup called Luxury Lingerie which specializes in selling underwear clothing using e-commerce platforms. During the process of creation i took into consideration other similar websites design ideas, color ratios, and contrast. After an initial mock-up, i took client feedback, edited the design accordingly, and this is the final outcome of the project with two different color pallets according to client needs.",
    functionalities: [
      "Responsive design",
      "Client satisfaction",
      "Light and dark theme",
      "Time sensitivity",
      "Research",
      "Presentation"
      ],
    technologies: [
      "Figma",
      "CSS3"
    ],
    imageGroup: [LLD, LLL],
    video: LLDVideo,
    link: 'https://www.figma.com/file/QREJhwEqxuhLPBpC7qqJfz/Luxury-Lingerie?node-id=38%3A13'
  },
  {
    title: 'Sea Saver',
    date: '09/2021',
    languages: "React / JS / HTML5 / CSS3 / Figma / Firebase",
    image: SS,
    description: "Whats a better way to finalize a bootcamp than a capstone project and presentation ?. Sea Saver is the web application in which was the presentation of my Alumni ceremony, in which VIP personnel attended, Sea Saver is a non-profitable web application aimed to help improve our oceans and seas by creating powerful solutions to eliminate sea-waste and raise awareness.",
    functionalities: [
      "Responsive design",
      "Eye catching topics",
      "Multi language support",
      "Presentation",
      "Research",
      "User sign-up",
      "User log-in",
      "User history",
      "Payment gateway",
      "Cloud database"
      ],
    technologies: [
      "Agile development",
      "Github",
      "Figma",
      "Google Firebase",
      "Google Authentication",
      "React Bootstrap",
      "React Bootstrap-icons",
      "React Icons",
      "React Multi-carousel",
      "React I18next",
      "React animated-slider",
      "React Router-dom",
      "React Jest-testing"
    ],
    imageGroup: [],
    video: SSVideo,
    link: 'https://seasaver.netlify.app/'
  },
  {
    title: 'Initial Portfolio',
    date: '09/2021',
    languages: "React / JS / HTML5 / CSS3",
    image: BAP,
    description: "This is my first attempt at building a portfolio page, without designing or having an idea in mind, it was a spur of the moment idea that has been developed in almost one week, i did it during my time at Re:Coded bootcamp as an attempt to prove myself, and get feedback from my trainers in what i may or may not change.",
    functionalities: [
      "Responsive design",
      "Unique list display",
      "Contact form",
      "Built-in web viewer",
      "Controlled forms",
      ],
    technologies: [
      "Google firebase",
      "Github",
      "React Bootstrap",
      "React Bootstrap-icons",
      "React I18next",
      "React Router-dom"
    ],
    imageGroup: [],
    video: BAPVideo,
    link: 'https://bilalavvad.netlify.app/'
  },
  {
    title: 'Project Manager',
    date: '07/2021',
    languages: "React / JS / HTML5 / CSS3 / Firebase",
    image: PRM,
    description: "Project Manager is web application that is aimed to function as a whiteboard from our creation with some tweaking to it. It was part of a task given to us by our trainers at Re:Coded to conduct as part of first react project we do in teams, the aim of this project idea is to have a communication based method between managers and developers to learn about new tasks and project.",
    functionalities: [
      "Responsive design",
      "User sign-up",
      "User log-in",
      "Controlled forms",
      "Adding projects",
      "Editing projects",
      "Editing / removing tasks",
      "Deleting projects",
      "Assign timeline schedule"
      ],
    technologies: [
      "Google Firebase Firestore",
      "Github",
      "React Bootstrap",
      "React Bootstrap-icons",
      "Self built sign-up / login-in",
      "React Router-dom",
    ],
    imageGroup: [],
    video: PRMVideo,
    link: 'https://prm.netlify.app/'
  },
  {
    title: 'The Movie Database',
    date: '06/2021',
    languages: "JS / HTML5 / CSS3",
    image: IMDBA,
    description: "The movie database web application is a task given to us by our trainers at Re:Coded to test our ability to read and integrate API without any outer help and using Postman, all while coming up with a design without pre-designing the application and with certain requirements. The aim of this website is the ability to visualize any type of movies along with its full information and trailer, along with a search bar, filter by category, sorting by preference, and browsing actors list",
    functionalities: [
      "Responsive design",
      "Grid-display Movies",
      "Grid-display Actors",
      "Filter movies by categories",
      "Sorting movies by preference",
      "Searching bar",
      "Display movie information",
      "Display actor information",
      "Include trailers"
      ],
    technologies: [
      "Bootstrap",
      "Github",
      "Asynchronous functions",
      "Controlled inputs",
      "DOM Manipulation",
      "Flexbox",
      "Grid layout",
      "Javascript focused",
      "CSS3 / HTML5"
    ],
    imageGroup: [],
    video: IMDBAVideo,
    link: 'https://imoviedba.netlify.app/'
  },
  // {
  //   title: 'MadLibs Game',
  //   date: '05/2021',
  //   languages: "JS / HTML5 / CSS3",
  //   image: ML,
  //   description: "Madlibs is a game aimed for children and a task provided by Re:coded trainers, the purpose of the game is to have two identical paragraphs both missing some adjectives, nouns, and verbs to be filled along with a story, in order to play you have to fill the missing the values and complete the story, once completed, you can reset your values and generate the same story but with different actions.",
  //   functionalities: [
  //     "Responsive design",
  //     "Real time changes",
  //     "Controlled inputs",
  //     "JSON reading and writing",
  //     "Document filtering",
  //     "Reset button",
  //     ],
  //   technologies: [
  //     "Bootstrap",
  //     "Github",
  //     "Controlled inputs",
  //     "DOM Manipulation",
  //     "Flexbox",
  //     "Grid layout",
  //     "Javascript focused",
  //     "CSS3 / HTML5"
  //   ],
  //   imageGroup: [],
  //   video: MLVideo,
  //   link: 'https://madlibsgame.netlify.app/'
  // },
  // {
  //   title: 'Bootstrap Mock-up',
  //   date: '04/2021',
  //   languages: "HTML5 / CSS3",
  //   image: BS,
  //   description: "After learning the basics of HTML5 and CSS3, our trainers at Re:Coded gave us a task of exploring bootstrap along with creating the mock-up image of what they have given us, the result was this simple layout following semantic rules with no integrations required. It was the beginning of a bigger and brighter journey to come.",
  //   functionalities: [
  //     "Responsive design",
  //     "Grid photo display",
  //     "Flexbox controlling",
  //     ],
  //   technologies: [
  //     "Bootstrap",
  //     "Github",
  //     "Flexbox",
  //     "Grid layout",
  //     "CSS3 / HTML5 focused",
  //     "Semantic rules"
  //   ],
  //   imageGroup: [],
  //   video: BSVideo,
  //   link: 'https://bootstrapcss.netlify.app/'
  // }
];

export default workList;