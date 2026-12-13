export const siteConfig = {
  name: "Muhammad Muneeb Arshad",
  shortName: "Muneeb",
  role: "Forward Deployed AI Engineer",
  headline: "I build software that runs in production, and I use my own agents for the routine parts.",
  description:
    "I build AI agents and computer vision systems, and I work with customers to get them into production.",
  location: "Pakistan / Remote",
  social: {
    email: "muneebsaddal@outlook.com",
    linkedin: "https://linkedin.com/in/muneebsaddal",
    github: "https://github.com/muneebsaddal",
    website: "https://saddal.dev",
  },
  stats: [
    { value: "Agents", label: "Claude, OpenAI, LangGraph, MCP, n8n" },
    { value: "Computer vision", label: "PyTorch, YOLO, nnU-Net, OpenCV" },
    { value: "Software", label: "Python, TypeScript, C#, React, ASP.NET Core, PostgreSQL, Docker" },
  ],
  buildLanes: [
    {
      title: "Agent Systems",
      description:
        "My agents take routine engineering work from the first request to a deployed change. When a change needs a person's approval, the agent asks for it before merging.",
      proofPoints: [
        "Requests are routed to the agent that owns the project",
        "The agent reviews, fixes, merges and deploys the change",
        "Tools are connected through MCP servers and APIs",
      ],
      stack: ["Claude", "OpenAI", "LangGraph", "MCP", "n8n"],
    },
    {
      title: "Computer Vision",
      description:
        "I build inspection models for production lines, from data collection and labelling through to running on the line. Synthetic data covers the defects that rarely show up in real images.",
      proofPoints: [
        "Defect detection and barcode reading on the camera",
        "Annotation guidelines, training, testing and evaluation",
        "Synthetic defect data for rare cases",
      ],
      stack: ["PyTorch", "YOLO", "nnU-Net", "OpenCV"],
    },
    {
      title: "Customer Delivery",
      description:
        "I work directly with customers from the first requirements to rollout, and I keep improving the system after their team starts relying on it.",
      proofPoints: [
        "Requirements, setup and approval with the customer",
        "Deployment and testing on the production line",
        "Reports and follow-up after rollout",
      ],
      stack: [],
    },
  ],
  featuredProjects: [
    {
      name: "Production Line Vision",
      category: "Client",
      description: "Defect detection and barcode reading that run on the camera.",
      outcome: "Covers data collection, labelling, training, testing and deployment on the line.",
      skills: ["PyTorch", "YOLO", "OpenCV"],
      proofLabel: "Computer vision",
      featured: true,
    },
    {
      name: "Spine X-ray Segmentation",
      category: "Client",
      description: "Segments vertebrae in 2D X-rays.",
      outcome: "Trained on synthetic X-rays generated from CT scans.",
      link: "https://github.com/muneebsaddal/X-ray-Spine-Segmentation",
      skills: ["nnU-Net", "PyTorch", "Medical Imaging"],
      proofLabel: "Medical imaging",
      featured: true,
    },
    {
      name: "Floor Plan Audit",
      category: "Client",
      description: "Checks architectural floor plans against green building standards.",
      outcome: "Uses vision models to read the drawings and an LLM to score them against the rules.",
      link: "https://github.com/muneebsaddal/AI-Architecture-Plan-Auditor",
      skills: ["Vision models", "LLM", "Python", "Streamlit"],
      proofLabel: "Computer vision",
      featured: true,
    },
    {
      name: "Agent Operations Platform",
      category: "Open source",
      description: "Turns a plain-English business task into steps and runs them with tools.",
      outcome: "Shows progress live as each step runs.",
      link: "https://github.com/muneebsaddal/AI-Business-Automation-Platform",
      skills: ["LangGraph", "FastAPI", "React", "Redis", "Docker"],
      proofLabel: "Agents",
      featured: true,
    },
    {
      name: "Procurement ERP",
      category: "Product",
      description: "Takes purchase requests through approval, documents and renewals.",
      outcome: "Every step is kept in an audit trail.",
      skills: ["C#", "ASP.NET Core", "React", "PostgreSQL"],
      proofLabel: "Business software",
      featured: true,
    },
    {
      name: "Dental Practice Software",
      category: "Product",
      description: "Appointment booking with SMS reminders, tooth charts, treatment plans and billing.",
      outcome: "Built with a dental clinic partner.",
      skills: ["C#", "ASP.NET Core", "React", "PostgreSQL"],
      proofLabel: "Business software",
      featured: true,
    },
  ],
  projectArchive: [
    {
      name: "Padel Analytics System",
      category: "Computer Vision",
      description:
        "Sports analytics pipeline covering player detection, pose estimation, ball tracking, and court keypoint detection.",
      link: "https://github.com/muneebsaddal/Padel-Analytics-System",
      skills: ["YOLO", "Pose Estimation", "CVAT", "Python"],
    },
    {
      name: "Adaptive AI Office Space Planner",
      category: "Decision Support",
      description:
        "Office planning tool for importing floor plans, editing layouts, scoring scenarios, and comparing workspace decisions.",
      link: "https://github.com/muneebsaddal/Adaptive-AI-Office-Space-Planner",
      skills: ["TypeScript", "React", "SVG", "FastAPI"],
    },
    {
      name: "AI Voice Notes to Content",
      category: "AI Product",
      description:
        "Voice-note-to-content workflow for turning captured ideas into structured drafts and reusable content assets.",
      link: "https://github.com/muneebsaddal/AI-Voice-Notes-to-Content",
      skills: ["AI Workflow", "Content Automation"],
    },
    {
      name: "n8n Workflow Showcase",
      category: "Automation",
      description:
        "n8n workflow demos for AI lead triage, sales follow-up, and AI-powered social clip planning.",
      link: "https://github.com/muneebsaddal/n8n-workflows",
      skills: ["n8n", "Workflow Design", "Human Review"],
    },
    {
      name: "Deterministic AI Processor",
      category: "LLM Systems",
      description:
        "Local-first structured extraction system using schema validation, bounded retries, and hard-stop LLM behavior.",
      link: "https://github.com/muneebsaddal/Deterministic-AI-Processor",
      skills: ["Ollama", "Pydantic", "Python", "Schemas"],
    },
    {
      name: "RAG Document QA System",
      category: "NLP",
      description:
        "Context-grounded document question answering with retrieval, chunking, Flask API, and responsive chat UI.",
      link: "https://github.com/muneebsaddal/RAG-Document-QA-System",
      skills: ["RAG", "Flask", "TF-IDF", "NLP"],
    },
    {
      name: "Retail Sales Data Analytics",
      category: "Analytics",
      description:
        "Retail sales and profitability analytics dashboard covering pricing, discounts, returns, and product performance.",
      link: "https://github.com/muneebsaddal/retail-sales-data-analytics",
      skills: ["Power BI", "DAX", "Power Query", "BI"],
    },
    {
      name: "Financial Performance Dashboard",
      category: "Business Intelligence",
      description:
        "Power BI financial dashboard for revenue, profitability, regional performance, and discount impact analysis.",
      link: "https://github.com/muneebsaddal/financial-performace-dashboard",
      skills: ["Power BI", "DAX", "KPI Design"],
    },
    {
      name: "OpenSky Flight Data Analysis",
      category: "Data Engineering",
      description:
        "Python pipeline for real-time aircraft telemetry, geospatial EDA, Folium maps, and aviation trend analysis.",
      link: "https://github.com/muneebsaddal/opensky-flight-data-analysis",
      skills: ["Python", "Pandas", "Folium", "API"],
    },
  ],
  experience: [
    {
      company: "Elunic GmbH, Germany (remote)",
      title: "Data Scientist",
      dateRange: "Dec 2025 - Present",
      focus: "Industrial computer vision",
      bullets: [
        "Computer vision systems for industrial quality control.",
        "AI agents for routine engineering work.",
      ],
    },
    {
      company: "Upwork",
      title: "Freelance AI Engineer",
      dateRange: "2025 - Present",
      focus: "100% Job Success",
      bullets: [
        "Built computer vision systems for medical imaging and architectural plan review.",
        "Built agent and workflow automation systems for business operations.",
      ],
    },
    {
      company: "Floreat Enterprises",
      title: "Managing Partner",
      dateRange: "2020 - 2025",
      focus: "Business operations",
      bullets: [
        "Ran operations, sales, inventory and export delivery for a surgical instruments business.",
        "Set up sales tracking, inventory analytics and cost analysis.",
      ],
    },
    {
      company: "Emumba (Pvt) Ltd",
      title: "Software Engineer",
      dateRange: "Mar 2022 - Nov 2022",
      focus: "React and TypeScript",
      bullets: [
        "Built production features and responsive React and TypeScript interfaces.",
        "Set up CI/CD pipelines with GitHub Actions.",
      ],
    },
    {
      company: "TUKL-NUST R&D Centre",
      title: "Machine Learning Research Assistant",
      dateRange: "May 2019 - Jul 2019",
      focus: "Computer vision research",
      bullets: [
        "Built a prototype for skin cancer classification using CNNs and public dermatology datasets.",
      ],
    },
  ],
  education: [
    {
      school: "National University of Sciences and Technology (NUST)",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2016 - 2020",
      achievements: [
        "Final Year Project: Skin Disease Identification using Convolutional Neural Networks",
      ],
    },
  ],
  certifications: [
    "Machine Learning Specialization",
    "MERN Stack Full Ecommerce Site - React, Redux, Node.js",
    "Front-End Web UI Frameworks and Tools: Bootstrap 4",
    "Microsoft Office Specialist Master Certification",
  ],
};
