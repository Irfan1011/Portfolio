export type SkillProps = {
  [key: string]: string[];
};

export type ExperienceProps = {
  project: string;
  date: string;
  tech: string[];
  desc: string[];
}[];

export type ProjectProps = {
  title: string;
  link?: string;
  imgPath: string;
  desc: string;
}[];

type PORTFOLIO_LISTSPROPS = [
  { title: "About"; data: string },
  { title: "Skill"; data: SkillProps },
  { title: "Experience"; data: ExperienceProps },
  { title: "Project"; data: ProjectProps },
];

const PORTFOLIO_LISTS: PORTFOLIO_LISTSPROPS = [
  {
    title: "About",
    data: "Graduate as Informatic Bachelor Degree. Enjoy building responsive user interface and user friendly web application. Focused on writing clean, maintainable source code, and integrating with REST API. Enthusiastic while continuously improving technical skills through self-study and practical projects. Ready to contribute and collaborate with team as web developer.",
  },
  {
    title: "Skill",
    data: {
      programming: ["HTML", "CSS", "Javascript", "Typescript"],
      library: ["Reactjs", "Redux Toolkit"],
      framework: [
        "Nextjs",
        "React Router V7",
        "Expressjs",
        "Tailwind",
        "Bootstrap",
      ],
      database: ["Mysql", "Sqllite", "MongoDB"],
      other: ["Git", "ORM", "ODM", "Figma"],
    },
  },
  {
    title: "Experience",
    data: [
      {
        project: "Social Media - Fullstack Developer",
        date: "July 2026 - October 2026",
        tech: ["NextJs", "TypeScript", "Prisma", "MongoDB", "Cloudinary", "Socket.io", "Zod", "Better Auth", "Resend", "Redux Toolkit", "ShadCN", "Tailwind"],
        desc: [
          "Built fully responsive social media web app use NextJs and Typescript",
          "Implemented parallel route and intercepting route to handle load multiple component",
          "Integrated with Cloudinary as cloud storage - Content Delivery Network (CDN) to handle image and video upload",
          "Implemented infinite scroll with interception observer",
          "Implemented real time chat feature with web socket (Socket.io)",
          "Integrated with MongoDB and Prisma ORM as database",
          "Implemented validation with Zod and Regular Expression (RegEx) to handle user validation",
          "Integrated with Better Auth and Resend to handle user authentication and email"
        ],
      },
      {
        project: "Chatbot AI - Frontend Developer",
        date: "April 2026",
        tech: ["ReactJs", "Typescript", "Openrouter"],
        desc: [
          "Built fully responsive Chatbot AI with ReactJs and Typescript",
          "Integrated with Openrouter API to generate AI Responses",
          "Implemented custom Markdown Rendering with JavaScript built-in functions to format generated responses",
          "Implemented Streaming Response with React Suspense fallback to display animated typing responses",
          "Implemented auto-scroll to the latest chat",
          `Implemented light or dark theme based on user's system preferences`,
        ],
      },
      {
        project: "Event Management - Fullstack Developer",
        date: "March 2026 - April 2026",
        tech: [
          "ReactJs",
          "React Router V7",
          "Typescript",
          "ExpressJs",
          "JWT",
          "bcrypt",
          "UUID",
        ],
        desc: [
          "Built fully responsive Event Management web app with ReactJs and Typescript",
          "Implemented user login and register with JWT and refresh token stored in http only cookies",
          "Integreated REST API built with ExpressJs as Backend for authentication and event management",
          "Configured CORS and credentials to enable cross site between frontend and backend",
          "Implemented protected routes to prevent modifying other user's events",
        ],
      },
      {
        project: "VR Engineer, 3D Generalist - PT Arutala Digital Inovasi",
        date: "July 2022 - January 2023",
        tech: ["Unity", "Oculus Quest 2", "Notion", "Blender3D"],
        desc: [
          "Developed Virtual Reality Gamelan Gemung Application for Oculus Quest 2 with Unity",
          "Create, update, and monitor the Product Requirement Document (PRD) for the project development process",
          "Completed the creation of textbooks to obtain copyright",
          "Completed up to 90% of work on assets used Blender3D",
          `Created and published research journal entitled "Analisis Cybersickness Pada Permainan Metaverse Gamelan Demung Virtual Reality"`,
        ],
      },
    ],
  },
  {
    title: "Project",
    data: [
      {
        title: "Foodie",
        link: "https://foodie-taupe-eight-29.vercel.app/",
        imgPath: "\\Portfolio\\images\\Foodie.png",
        desc: "Sharing recipe web application built with NextJs, Typescript, and Prisma ORM. Featurers recipe creation, image upload, and responsive layout.",
      },
      {
        title: "Chatbot AI",
        link: "https://sparkling-otter-c24a94.netlify.app/",
        imgPath: "\\Portfolio\\\images\\Chatbot AI.png",
        desc: "Chatbot AI web application built with ReactJs and Typescript. Features streaming response, markdown rendering, auto scroll, and integrated with Openrouter API.",
      },
      {
        title: "Event Management",
        link: "https://elegant-pavlova-1b1bfa.netlify.app/",
        imgPath: "\\Portfolio\\\images\\Event Management.png",
        desc: "Event Management fullstack application features event CRUD, JWT authentication, authorization, protected routes, and CORS handling.",
      },
      {
        title: "Netflix Clone",
        link: "https://dazzling-shortbread-693507.netlify.app/",
        imgPath: "\\Portfolio\\\images\\Netflix Clone.png",
        desc: "Netflix Clone web application built with ReactJs and Scss. Features Authentication and integrated with TMDB API.",
      },
      {
        title: "E-Commerce",
        link: "https://e-commerce-practice-0hvv.onrender.com/",
        imgPath: "\\Portfolio\\\images\\E-Commerce.png",
        desc: "E-Commerce fullstack web application built with ExpressJs and Mongoose ODM. Features authentication, email verification, reset password, csrf, payment method, and print PDF.",
      },
      {
        title: "CSS Course",
        link: "https://irfan1011.github.io/CSS-Responsive-Design/",
        imgPath: "\\Portfolio\\\images\\CSS Course.png",
        desc: "CSS web development learning course. Learning about responsive web application, web animation, and Sass.",
      },
      {
        title: "Metaverse Gamelan Demung Virtual Reality",
        imgPath: "\\Portfolio\\\images\\Gamelan Demung VR.png",
        desc: "6 Month Internship built VR project with Unity and Blender3D for Oculus Quest 2.",
      },
    ],
  },
];

export default PORTFOLIO_LISTS;
