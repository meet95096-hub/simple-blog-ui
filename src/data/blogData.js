export const initialBlogs = [
  {
    id: "1",
    title: "The Art of Glassmorphism: Modern UI Design Trends",
    excerpt: "Explore how translucent elements, vibrant gradient backdrops, and subtle borders create the perfect modern aesthetic for web applications.",
    category: "Design",
    tags: ["UI/UX", "Glassmorphism", "CSS"],
    publishDate: "May 25, 2026",
    readTime: "5 min read",
    likes: 42,
    author: {
      name: "Aria Sterling",
      role: "Lead UI Designer",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=aria"
    },
    content: [
      "Glassmorphism has taken the design world by storm, introducing a modern and futuristic aesthetic that blends elements of transparency, blur, and lighting. By mimicking the properties of frosted glass, this design style offers a sense of depth and layering that elevates the user interface to feel premium and lightweight.",
      "The key to mastering glassmorphism lies in the combination of a semi-transparent background color, a subtle blur effect (using the CSS backdrop-filter property), and a fine, light border that simulates the edge of a glass pane. When placed over colorful, flowing gradients, the glass elements come to life, refracting the colors behind them and creating a dynamic sense of space.",
      "However, like any powerful design trend, glassmorphism must be used with restraint and care. Accessibility should always remain a top priority. Contrast ratios must be verified to ensure text is legible, and interactive boundaries must be clear. In this article, we cover the exact CSS tricks to achieve accessible, stunning glass elements, from backdrop-filter configurations to layered shadow techniques that add realistic depth."
    ],
    comments: [
      {
        id: "c1",
        author: "Devon Lane",
        text: "This is a great breakdown! I struggled with contrast issues on dark backgrounds, but the tip on using a fine border really helped.",
        date: "May 26, 2026"
      },
      {
        id: "c2",
        author: "Sarah Connor",
        text: "Beautiful layout. The CSS backdrop-filter is indeed a game changer for modern web design.",
        date: "May 27, 2026"
      }
    ]
  },
  {
    id: "2",
    title: "Mastering React State: Beyond the Basics of useState",
    excerpt: "Learn how to optimize React state transitions, manage complex component hierarchies, and design clean, predictable application states.",
    category: "Development",
    tags: ["React", "JavaScript", "State Management"],
    publishDate: "May 28, 2026",
    readTime: "8 min read",
    likes: 89,
    author: {
      name: "Marcus Chen",
      role: "Senior Frontend Engineer",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=marcus"
    },
    content: [
      "In the React ecosystem, state is the single source of truth that drives the entire user interface. While 'useState' is the most commonly used hook, building scalable applications requires a deeper understanding of how React batches state updates, schedules renders, and propagates changes across component trees.",
      "One common pitfall developers face is state synchronization. When multiple components depend on the same piece of information, or when child components need to modify parent state, lifting state up becomes necessary. However, if not managed correctly, this can lead to 'prop drilling' and unnecessary re-renders of unrelated components. Understanding context providers and state reducer hooks like 'useReducer' is key to managing complex state interactions.",
      "In this guide, we dive deep into how React schedules updates under the hood. We'll explore functional state updates, lazy state initialization, and strategies for avoiding performance bottlenecks in state-heavy dashboards. By the end of this read, you'll be able to structure your React application state with clean, predictable, and performant patterns."
    ],
    comments: [
      {
        id: "c3",
        author: "Elena Rostova",
        text: "Using functional state updates solved a race condition in my counter code. Highly recommend reading this!",
        date: "May 28, 2026"
      }
    ]
  },
  {
    id: "3",
    title: "Building Micro-Animations with CSS and Framer Motion",
    excerpt: "Add delightful micro-interactions to your UI that captivate users. Discover how minor hover effects improve overall user engagement.",
    category: "Technology",
    tags: ["Animation", "CSS", "UX"],
    publishDate: "May 24, 2026",
    readTime: "6 min read",
    likes: 56,
    author: {
      name: "Sophia Martinez",
      role: "Creative Developer",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=sophia"
    },
    content: [
      "Micro-animations are small, subtle animations that provide feedback, guide users, or simply add a touch of delight to the interface. Think of a subtle bounce when hovering over a button, a smooth transition when switching tabs, or a heartbeat effect on a heart icon when clicked. These minor details might seem trivial, but they play a massive role in user satisfaction.",
      "From a UX perspective, micro-animations give direct physical confirmation of a user's action. It bridges the gap between digital interface elements and real-world physical reactions. When user actions trigger responsive, organic-feeling motions, the application feels alive and premium rather than rigid and static.",
      "Creating these effects is surprisingly simple. With CSS transitions, transforms, and keyframes, we can build custom animations that load instantly without performance cost. For more complex, physics-based animations, React libraries like Framer Motion offer powerful, declarative tools. We will go through examples of both, showing how to create smooth hover states, loading skeletons, and interactive card expansions."
    ],
    comments: []
  },
  {
    id: "4",
    title: "A Complete Guide to Semantic HTML5 and SEO Best Practices",
    excerpt: "Boost search engine visibility and accessibility by structuring your documents correctly. Why tags like article and section matter.",
    category: "Development",
    tags: ["HTML", "SEO", "Accessibility"],
    publishDate: "May 22, 2026",
    readTime: "7 min read",
    likes: 34,
    author: {
      name: "Julio Perez",
      role: "SEO Strategist",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=julio"
    },
    content: [
      "Modern SEO is no longer just about keyword stuffing or backlinks. Search engines like Google have evolved to measure user experience, readability, page performance, and structural integrity. At the foundation of a readable page is Semantic HTML5 — using tags that describe their content, rather than generic div containers.",
      "When search engines crawl your web app, semantic tags like <header>, <nav>, <main>, <article>, and <section> act as landmarks. They clearly outline the hierarchy of information, telling the crawler what is important and how content blocks are related. This direct readability is also essential for screen readers, making your application accessible to users with visual impairments.",
      "We will explore best practices for title tags, description meta elements, heading hierarchies (never use more than one h1!), and interactive element attributes. Structuring your blog posts with semantic markup not only improves your search ranking but also future-proofs your code for upcoming web standards and AI scrapers."
    ],
    comments: [
      {
        id: "c4",
        author: "Amina Al-Mansoor",
        text: "Very timely article! Screen reader support is often neglected. Semantic HTML is an absolute must.",
        date: "May 23, 2026"
      }
    ]
  }
];
