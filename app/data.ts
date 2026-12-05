export const profile = {
  name: "Waqar Ahmed",
  title: "Full Stack Developer (MERN)",
  email: "waqarahmed.online426@gmail.com",
  phone: "0349-3032515",
  whatsappNumber: "923493032515",
  github: "https://github.com/waqar-ahmedonline",
    linkedin: "https://www.linkedin.com/in/waqar-ahmed-450817435/",
  cv: "/Waqar_Ahmed_MERN_Developer.pdf",
  summary:
    "Full Stack Developer with 1 year of professional experience building and deploying responsive web applications using Next.js, React, Node.js, Express.js and MongoDB. Built and launched live e-commerce stores and a Point of Sale system. Comfortable working across the stack, from clean user interfaces to REST APIs and database design. Quick learner with a strong problem-solving mindset.",
};

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  name: string;
  kind: string;
  url: string;
  host: string;
  stack: string[];
  points: string[];
  /** Optional screenshot, e.g. "/projects/mparoma.png" (put the file in /public/projects). */
  image?: string;
  /** Optional repository link for this project. */
  github?: string;
  /** Tailwind gradient classes for the preview when there is no screenshot. */
  art: string;
};

export const projects: Project[] = [
  {
    name: "MP Aroma",
    kind: "Perfume e-commerce store",
    url: "https://mparoma.com",
    image: "/projects/mparoma.png",
    host: "mparoma.com",
    stack: ["Next.js", "React", "MongoDB", "Cloudinary"],
    points: [
      "Built and launched a live store for a luxury fragrance brand with collections, best-sellers, men/women/unisex categories and individual product pages.",
      "Cart and checkout flow with Cash on Delivery, plus an order-tracking page for customers.",
      "Discovery Set / tester ordering, customer reviews, WhatsApp chat and newsletter signup.",
      "Product and review images managed with Cloudinary; responsive, mobile-friendly UI.",
    ],
    art: "from-ink via-cobalt-deep to-cobalt",
  },
  {
    name: "Abrar Store",
    kind: "Electronics and accessories store",
    url: "https://my-shop-96ku.vercel.app",
    
    image: "/projects/abrar.png",
    host: "my-shop-96ku.vercel.app",
    stack: ["Next.js", "React", "MongoDB", "Cloudinary"],
    points: [
      "Live online store for ceiling fans, DC to AC converters, battery chargers, solar controllers and electronics parts.",
      "Category and product detail pages, a deals section with discount pricing, hero banners and a shopping cart.",
      "WhatsApp chat for customer enquiries and Cloudinary for optimized product images; responsive on all devices.",
    ],
    art: "from-cobalt-deep via-cobalt to-lens",
  },
  {
    name: "POS System",
    kind: "Point of sale for billing and sales records",
    url: "https://sipzo-stall.vercel.app",
    image: "/projects/pos.png",
    host: "sipzo-stall.vercel.app",
    stack: ["Next.js", "TypeScript", "MongoDB"],
    points: [
      "Built with Next.js and TypeScript for a type-safe, scalable frontend and backend.",
      "MongoDB stores products, inventory and sales/transaction data.",
      "Core POS features: billing, cart and order handling, and transaction records.",
    ],
    art: "from-slate via-ink to-ink",
  },
];

export const experience = {
  role: "MERN Stack Developer",
  company: "Media Production Art (Software House)",
  length: "1 year",
  points: [
    "Built full-stack web applications using MongoDB, Express.js, React/Next.js and Node.js.",
    "Developed REST APIs with Express.js and managed application data in MongoDB.",
    "Developed an e-commerce website covering product browsing, cart and order flow.",
    "Developed a Point of Sale (POS) system for billing and transaction management.",
  ],
};

export const skills = [
  {
    group: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "React Router",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Database", items: ["MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "Cloudinary", "Vercel"] },
];

export const education = {
  degree: "Intermediate (Pre-Engineering)",
  school: "Hidayatullah College",
  board: "Board of Intermediate Education",
};
