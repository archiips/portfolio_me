export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

// Featured projects in display order for the room and desktop views.
export const projects: Project[] = [
  {
    id: "roadlens",
    title: "RoadLens",
    description:
      "An interactive 3D exhibit about what a self-driving car can and cannot see. Ride through a simulated city where a 360-ray sensor model, object tracking and motion forecasts run live in the browser, then decide whether to brake when a truck blocks the view. A C++ NanoDet detector is scored against simulation ground truth, and a realistic three.js renderer runs at 60 fps.",
    technologies: ["JavaScript", "WebGL2", "three.js", "C++", "Python", "Playwright", "Blender"],
    githubUrl: "https://github.com/archiips/roadlens",
    liveUrl: "https://archiips.dev/roadlens/",
  },
  {
    id: "fleet-release-console",
    title: "Fleet Release Console",
    description:
      "A release validation console that compares baseline and candidate settings, pauses device rollouts when readings miss a 10 ms deadline, and verifies recovery after rollback. It includes a Kafka crash-recovery walkthrough and measured NVIDIA T4 experiments, where a custom CUDA RMSNorm kernel had 29–53% lower median execution time than PyTorch across six standalone cases.",
    technologies: ["C++", "Python", "CUDA", "React", "FastAPI", "SQLite", "vLLM", "Kafka"],
    githubUrl: "https://github.com/archiips/fleet-release-console",
    liveUrl: "https://archiips.dev/fleet-release-console/",
  },
  {
    id: "offline-rescue-network",
    title: "Offline Rescue Network",
    description:
      "A prototype for exchanging help requests and replies between an iPhone and a responder’s iPad. A shared C++ engine persists messages across restarts and distinguishes relay custody, device receipt, and human acknowledgment. The demo uses synthetic data and a local network with Apple simulators and a Mac relay.",
    technologies: ["C++", "Swift", "SwiftUI", "SQLite", "Network.framework", "CryptoKit"],
    githubUrl: "https://github.com/archiips/offline-rescue-network",
  },
  {
    id: "teamtrack",
    title: "TeamTrack",
    description:
      "A classroom teamwork app where students assign tasks, record contributions, raise blockers, and agree on team expectations. Instructors can track progress across teams, and visitors can try either role in a sample workspace.",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    githubUrl: "https://github.com/archiips/teamtrack",
    liveUrl: "https://teamtrack.archiips.dev/",
  },
  {
    id: "chippy",
    title: "Chippy",
    description:
      "An iOS app that turns confusing medical documents into a clear health history. Scan a prescription, lab result or doctor's note and a 10-step pipeline extracts medications, diagnoses and lab values into a timeline, with a RAG chat that answers only from your own records. On-device OCR runs before anything is uploaded.",
    technologies: ["Swift", "SwiftUI", "FastAPI", "Gemini 2.5 Flash", "LlamaIndex", "Qdrant", "Supabase"],
    githubUrl: "https://github.com/archiips/Chippy-Health-records-AI-App",
  },
  {
    id: "recommendation-engine",
    title: "Clothing Recommendation Engine",
    description:
      "A recommendation system trained on 23K+ real e-commerce reviews, comparing a popularity baseline, PyTorch matrix factorization and neural collaborative filtering. Served by a FastAPI API (9 endpoints, <200ms) with Redis + LRU caching at an 80%+ hit rate, deployed to Cloud Run with GitHub Actions CI/CD.",
    technologies: ["PyTorch", "FastAPI", "Redis", "Docker", "GCP Cloud Run", "GitHub Actions"],
    githubUrl: "https://github.com/archiips/Deep-Learning-Clothing-Recommendation-System",
  },
  {
    id: "vitaquest",
    title: "VitaQuest",
    description:
      "Built at UWBHacks ’26, VitaQuest turns daily habits into a pixel-art adventure. A panda companion tracks progress through quests, XP, and streaks. The app reads steps and sleep through HealthKit and uses MobileCLIP embeddings to verify activity photos.",
    technologies: ["React Native", "Expo", "SwiftUI", "HealthKit", "FastAPI", "MobileCLIP", "Supabase"],
    githubUrl: "https://github.com/archiips/uwbhacks-26",
  },
  {
    id: "neuroverse",
    title: "NeuroVerse",
    description:
      "A web app for exploring participant demographics across OpenNeuro datasets. Interactive Plotly charts help visitors compare age, sex, and diagnosis without downloading raw neuroscience data.",
    technologies: ["React", "FastAPI", "Plotly.js"],
    githubUrl: "https://github.com/archiips/NeuroVerse",
    liveUrl: "https://archiips.dev/neuroverse/",
  },
  {
    id: "bedrock-rag",
    title: "Bedrock RAG System",
    description:
      "A document question-answering system built with Amazon Bedrock Knowledge Bases. Terraform provisions S3, Aurora Serverless PostgreSQL with pgvector, and the network and IAM resources needed to ingest documents and retrieve supporting passages.",
    technologies: ["Amazon Bedrock", "Aurora Serverless", "pgvector", "Terraform", "AWS S3"],
    githubUrl: "https://github.com/archiips/aws-bedrock-rag-system",
  },
];

export const aboutMe = {
  name: "Archit Jaiswal",
  title: "Computer Science & Software Engineering Student",
  university: "University of Washington",
  gpa: "3.88",
  location: "Seattle, WA",
  email: "archit4@uw.edu",
  phone: "(425) 543-2143",
  website: "https://archiips.dev/",
  education: [
    "University of Washington, Bothell — Dean's List",
    "BS in Computer Science & Software Engineering (GPA: 3.88/4.0)",
    "Sept 2024 – Expected June 2028",
    "Coursework: Data Structures & Algorithms (C++), Databases, Network Design & Programming, Parallel & Distributed Computing, Software Engineering (Agile)",
  ],
  experience: [
    {
      title: "Software Engineer Intern",
      company: "Quadrant Technologies",
      period: "Jul 2026 – Aug 2026",
      description:
        "Built the AI layer of an internal HR portal: RAG with Azure OpenAI and Azure AI Search over 31 policy documents, with cited answers and retrieval filtered by Entra ID role. Cut grounded answer latency from 124s to 7s, wrote the full Terraform estate and two CI/CD pipelines, 128 tests and a 70-question retrieval benchmark, and cut the monthly cloud run rate 80%.",
    },
    {
      title: "Machine Learning Researcher",
      company: "DAIS Research Group, University of Washington",
      period: "April 2026 – Present",
      description:
        "Prototyping speech emotion recognition for CareBot, an LLM-powered mental-health chatbot in the NSF-supported iCare platform, using Meta's wav2vec2 (fine-tuned on IEMOCAP) and OpenAI's Whisper, and designing parallel audio inference so emotion signals augment the system prompt.",
    },
    {
      title: "Software Developer (Contract)",
      company: "Catalog",
      period: "March 2026 – July 2026",
      description:
        "Built a full-stack social platform for cat owners with React, FastAPI and PostgreSQL: pet profiles, paginated feeds, multi-image posts via Cloudinary, likes, comments and follows, all secured with Google OAuth 2.0 and JWT.",
    },
    {
      title: "User Insight R&D Intern",
      company: "Apexiel, Inc.",
      period: "Oct 2025 – Mar 2026",
      description:
        "Fine-tuned Phi-3 via QLoRA and Unsloth as an interactive story interviewer. Accelerated story creation by 40% across 5 motorsport categories with a photo-first Flask/React/PostgreSQL platform, and cut content complexity by 60% with a JSONB content system.",
    },
    {
      title: "Software Engineer Intern",
      company: "Genmark AI",
      period: "June 2025 – Aug 2025",
      description:
        "Expanded platform feature coverage by 50% (6 → 9 workflows) by redesigning the UI in TypeScript and configuring Python backend services for GCP, cutting manual marketing work by 40% with n8n automation pipelines.",
    },
  ],
  leadership: {
    title: "President",
    org: "Helping Handz, University of Washington",
    period: "2025 – Present",
    description:
      "Lead a student volunteer organization: a donation drive for Seattle Children's Hospital, hygiene kits for unhoused residents across Seattle, building tiny homes for transitional housing and restoring native habitat with Whale Scout.",
  },
  skills: {
    languages: ["Python", "C++", "Java", "JavaScript", "TypeScript", "SQL", "Swift"],
    frontendBackend: ["React", "FastAPI", "Flask", "Spring Boot", "PyTorch", "NumPy", "Pandas", "SwiftUI"],
    aiData: ["QLoRA", "RAG", "Vector Search", "Amazon Bedrock", "Azure OpenAI", "Azure AI Search", "Azure AI Foundry", "wav2vec2", "Whisper"],
    cloudDevops: ["PostgreSQL", "Azure SQL", "Redis", "Docker", "Terraform", "Azure App Service", "Azure DevOps", "GCP", "S3", "GitHub Actions"],
  },
  github: "https://github.com/archiips",
  linkedin: "https://www.linkedin.com/in/archit-jaiswal4/",
};
