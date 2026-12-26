// Pictures live in public/images. After adding one, run `npm run images`.
const shot = (name) => `/images/projects/${name}.webp`;

// category: "Product" | "Client work" | "GitHub"
// backendId: the same project in the old dashboard API, so it is not listed twice.
export const projects = [
  {
    slug: "axivy-restaurant-os",
    title: "Axivy Restaurant OS",
    category: "Product",
    summary:
      "Online ordering and QR menus for restaurants and cafes in Qatar, with 0% commission on direct orders.",
    image: "/images/restaurant-os.webp",
    gallery: [{ src: "/images/restaurant-os-menu.webp", alt: "Demo cafe menu on a phone, with prices in QAR" }],
    live: "https://axivy-restaurant-os.vercel.app",
    skills: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    problem:
      "Delivery apps take a percentage of every order, even from regular customers, and the restaurant does not get to build its own customer list.",
    work: [
      "Each restaurant gets its own online menu and order link in English and Arabic.",
      "Dine-in orders from a table QR code, pickup, curbside and own delivery all arrive on one live board.",
      "A customer book, coupon codes and automatic offers help bring guests back.",
      "One system serves many restaurants, with each restaurant's data kept separate by database row-level security.",
    ],
    result:
      "Live, with a free plan and a public demo. A restaurant can import its menu and set itself up without a technician.",
  },
  {
    slug: "deen-first",
    title: "Deen First",
    category: "Product",
    summary:
      "A free, open-source Android app that puts your Quran and Amal goals for the day before the apps that distract you.",
    image: "/images/deen-first.webp",
    gallery: [
      { src: "/images/deen-first-today.webp", alt: "Today screen with the next prayer and daily goals, in Bangla" },
      { src: "/images/deen-first-gate.webp", alt: "The door shown before a distracting app opens" },
      { src: "/images/deen-first-quran.webp", alt: "Quran screen with the reading place kept" },
    ],
    live: "https://deen-first.vercel.app",
    github: "https://github.com/Mahbub-Hasan2/deen-first",
    skills: ["Android", "Kotlin", "Next.js", "Open source"],
    problem:
      "Many Muslims mean to read, pray on time and remember, but then pick up the phone. The aim is to change the order, not to give up the phone.",
    work: [
      "Choose the apps that take your time. A door stands in front of them until you finish what you set for today.",
      "Prayer times, Quran reading, Amal counters, a Hijri calendar and a Qibla compass, all working offline.",
      "English, Bangla and Arabic, including right-to-left layout.",
      "No ads, no account and no tracking. All code is public under the GPL.",
    ],
    result: "In early development, in the open. It is not in the app stores yet.",
  },
  {
    slug: "axivy",
    title: "Axivy website",
    category: "Product",
    summary: "The website of my agency, with packages, a free audit request and WhatsApp enquiries.",
    image: "/images/axivy.webp",
    live: "https://axivy.vercel.app",
    github: "https://github.com/Mahbub-Hasan2/axivy",
    skills: ["Next.js", "React", "Tailwind CSS"],
    problem: "Small businesses in Qatar get enquiries on many channels, and some are never answered.",
    work: [
      "A clear site that explains the service with starting prices.",
      "Quote and audit request forms, plus WhatsApp links with a ready-written message.",
      "Guides and search metadata for the questions business owners ask.",
    ],
    result: "Live, and open for free audit requests.",
  },
  {
    slug: "gari-qatar",
    title: "Gari Qatar",
    category: "Product",
    summary: "My own car accessories store. Customers browse products and order on WhatsApp.",
    image: shot("gari-qatar"),
    live: "https://qiftlyauto.vercel.app",
    github: "https://github.com/Mahbub-Hasan2/car-accessories",
    skills: ["Next.js", "React", "Tailwind CSS", "Google Sheets"],
    problem: "A small store needs an online catalogue that is easy to update, without a heavy shop system.",
    work: [
      "Products are managed in a Google Sheet and appear on the site by themselves.",
      "Product pages, search and categories.",
      "Orders go straight to WhatsApp, with cash on delivery.",
    ],
    result: "Live. It is also where I test order and follow-up systems before using them for clients.",
  },
  {
    slug: "zawiyah",
    title: "Zawiyah Foundation",
    category: "Client work",
    backendId: "65004d12c918a69804670bc7",
    summary: "A wellness platform with daily tasks, learning resources and an admin dashboard.",
    image: shot("zawiyah"),
    gallery: [
      { src: shot("zawiyah-wellness"), alt: "Wellness Club landing page" },
      { src: shot("zawiyah-resources"), alt: "Resources page with PDF guides and videos" },
      { src: shot("zawiyah-urdu"), alt: "Home page in Urdu" },
    ],
    live: "https://zawiyah-frontend.vercel.app",
    skills: ["React", "Node.js", "Express", "MongoDB", "Firebase"],
    problem:
      "The client wanted a wellness website that helps people improve their daily life, with different levels of users.",
    work: [
      "Two landing pages, for the Zawiyah Foundation and the Wellness Club.",
      "A user dashboard where people pick a date, see their tasks and tick off what they finished.",
      "Video and PDF resources managed by the admin.",
      "An admin dashboard to filter users, follow their progress and approve level changes.",
    ],
    result: "Built from scratch and delivered to the client's requirements.",
  },
  {
    slug: "deerparfum",
    title: "Deerparfum",
    category: "Client work",
    backendId: "65084aae07c6bd74b6c02849",
    summary: "An online store for a Dubai-based client, made for customers in Bangladesh.",
    image: shot("deerparfum"),
    gallery: [
      { src: shot("deerparfum-products"), alt: "Dashboard: list of products" },
      { src: shot("deerparfum-orders"), alt: "Dashboard: list of orders, with customer details blurred" },
    ],
    note: "The business has since closed, so the website is no longer online.",
    skills: ["React", "Redux", "Node.js", "Express", "MongoDB", "JWT"],
    problem:
      "A client in Dubai wanted to sell to customers in Bangladesh, in their own language and with local payment methods.",
    work: [
      "Built the store, the server and the admin dashboard as the only developer.",
      "Added Bangla and Bangladeshi payment gateways.",
      "Customers can save favourite products, and the admin runs the shop from a dashboard.",
    ],
    result: "Delivered as a complete store, from the storefront to the admin dashboard.",
  },
  {
    slug: "sahara",
    title: "Sahara",
    category: "GitHub",
    summary: "A responsive website for a platform that helps small shops in Indonesia reach more customers.",
    image: shot("sahara"),
    gallery: [
      { src: shot("sahara-features"), alt: "Section that explains the app features" },
      { src: shot("sahara-about"), alt: "Mission and vision on the About page" },
    ],
    live: "https://sahara-frontend.vercel.app",
    github: "https://github.com/Mahbub-Hasan2/sahara-frontend",
    skills: ["Next.js", "React", "CSS"],
    problem: "Local shops (warung) need a simple way to understand the platform and join it.",
    work: [
      "Home, About, Join Us, Blog and Careers pages built from reusable components.",
      "Layouts for desktop, tablet and mobile.",
      "Blog list and article pages, with optimized images.",
    ],
    result: "Live on Vercel, with the code on GitHub.",
  },
  {
    slug: "qiftly",
    title: "Qiftly",
    category: "GitHub",
    summary: "The storefront of an online gift shop in Qatar, with Shopify behind it.",
    image: shot("qiftly"),
    github: "https://github.com/Mahbub-Hasan2/qiftly",
    skills: ["Next.js", "Shopify", "Tailwind CSS", "Framer Motion"],
    problem: "A gift shop needs its own look and checkout steps while keeping products and orders in Shopify.",
    work: [
      "Collections, cart and checkout on top of Shopify.",
      "Sign-up and login with a one-time code.",
      "An account area with orders, saved addresses and special occasions.",
    ],
    result: "The code is on GitHub. There is no public demo at the moment.",
  },
  {
    slug: "tasty-food",
    title: "Tasty Food",
    category: "GitHub",
    backendId: "65085d5c80b289c1406351ca",
    summary: "A recipe website with chef profiles, login and favourites.",
    image: shot("tasty-food"),
    gallery: [
      { src: shot("tasty-food-chefs"), alt: "List of chefs with their recipes" },
      { src: shot("tasty-food-about"), alt: "About page" },
    ],
    live: "https://cozy-hamster-e2b2fd.netlify.app",
    github: "https://github.com/Mahbub-Hasan2/tasty-food-client",
    skills: ["React", "Node.js", "Express", "MongoDB", "Firebase", "Tailwind CSS"],
    problem: "A learning project: one cuisine, its chefs and their recipes, as a full MERN application.",
    work: [
      "Login with email, Google and GitHub.",
      "Chef pages with recipes and a favourite button.",
      "Lazy-loaded images and a PDF download.",
    ],
    result: "Live on Netlify, with the code on GitHub.",
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
