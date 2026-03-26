import profileImage from '../assets/images/profile.jpg';

export const portfolioData = {
  profile: {
    name: "Indirajeet Narayan B",
    title: "AI & Data Science Student / Developer",
    github: import.meta.env.VITE_GITHUB_URL || "https://github.com/Indirajeet2004",
    linkedin: import.meta.env.VITE_LINKEDIN_URL || "https://www.linkedin.com/in/indirajeet-narayan-345175252/",
    resume: import.meta.env.VITE_RESUME_URL || "https://drive.google.com/file/d/1QfkqpvOhziEixirLdL_oDJCnr7Qs4GEI/view?usp=sharing",
    image: import.meta.env.VITE_PROFILE_IMAGE_URL || "/images/profile.png",
    location: "Thoothukudi, Tamil Nadu, India",
    education: {
      degree: "B.Tech in Artificial Intelligence and Data Science",
      institution: "National Engineering College, Kovilpatti",
      period: "2022 - 2026",
      cgpa: "6.78",
      hsc: {
        degree: "HSC (Higher Secondary)",
        institution: "Ice King of Kings Matric Hr. Sec. School",
        period: "2021 - 2022",
        score: "62%"
      },
      sslc: {
        degree: "SSLC (Secondary School Leaving Certificate)",
        institution: "Ice King of Kings Matric Hr. Sec. School",
        period: "2019 - 2020",
        score: "69.5%"
      }
    }
  },
  experience: [
    {
      role: "AI & ML Intern",
      company: "National Engineering College",
      duration: "June 2023 - July 2023",
      learnings: "Developed a computer vision system for real-time object detection and classification using YOLOv8.",
      applications: ["Python", "PyTorch", "OpenCV", "YOLOv8"]
    },
    {
      role: "Frontend Developer Trainee",
      company: "Self-Initiated Projects",
      duration: "Jan 2023 - Present",
      learnings: "Architecting immersive React applications with complex state management and atmospheric CSS/animations.",
      applications: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"]
    }
  ],
  skills: [
    {
      category: "Intelligence Systems",
      items: ["Python", "Machine Learning", "Deep Learning", "NLP"]
    },
    {
      category: "Architectural Crafts",
      items: ["React", "TypeScript", "Tailwind CSS", "FastAPI"]
    },
    {
      category: "Visual Logic",
      items: ["Computer Vision", "OpenCV", "Matplotlib", "Seaborn"]
    },
    {
      category: "Archive Tools",
      items: ["Git", "GitHub", "SQL", "VS Code"]
    }
  ],
  projects: [
    {
      title: "Obsidian",
      type: "Featured",
      summary: "An immersive AI chat platform with a dark gothic visual direction.",
      live: import.meta.env.VITE_PROJECT_OBSIDIAN_URL || "https://obsidian-frontend-crug.onrender.com",
      doc: import.meta.env.VITE_PROJECT_OBSIDIAN_URL,
    },
    {
      title: "PlaceMap",
      type: "AI Project",
      summary: "A placement-oriented guidance platform for students.",
      doc: import.meta.env.VITE_PROJECT_PLACEMAP_DOC || "https://docs.google.com/presentation/d/1lyfnWVZUhn6WOSs3mqbrrb5rMz6Ih2TL/edit?usp=sharing&ouid=107168979077994414329&rtpof=true&sd=true",
    },
    {
      title: "Flash Card Quiz App",
      type: "Python App",
      summary: "A learning-focused quiz application.",
      doc: import.meta.env.VITE_PROJECT_FLASHCARD_DOC || "https://drive.google.com/file/d/1yrBOWBwRpkEsVzI5aCu7VVPGwqz64vhj/view?usp=sharing",
    },
    {
      title: "Gesture Control",
      type: "Computer Vision",
      summary: "Hand-based system control using vision tracking.",
      doc: import.meta.env.VITE_PROJECT_GESTURE_DOC || "https://drive.google.com/file/d/10YA8KIvbaG7z1CyWx3Fp4rbkoVrCvqfS/view?usp=sharing",
    },
    {
      title: "Lane Detection",
      type: "Deep Learning",
      summary: "Lane tracking and road-analysis based project.",
      doc: import.meta.env.VITE_PROJECT_LANE_DOC || "https://drive.google.com/file/d/1QcPCwiIHLz9gBlExyBxUhJICwikAFORt/view?usp=sharing",
    },
  ],
  certifications: [
    {
      title: "Data Science for Engineers",
      url: import.meta.env.VITE_CERT_DATA_SCIENCE_FOR_ENGINEERS,
    },
    {
      title: "E-Business",
      url: import.meta.env.VITE_CERT_E_BUSINESS,
    },
    {
      title: "Introduction to Internet of Things",
      url: import.meta.env.VITE_CERT_IOT,
    },
    {
      title: "Cloud Computing",
      url: import.meta.env.VITE_CERT_CLOUD_COMPUTING,
    },
    {
      title: "Technical English for Engineers",
      url: import.meta.env.VITE_CERT_TECHNICAL_ENGLISH,
    },
  ],
};
