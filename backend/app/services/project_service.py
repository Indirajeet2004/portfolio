from typing import List
from app.models.project import ProjectModel

PROJECTS = [
    {
        "title": "Obsidian – Chatbot",
        "hook": "AI chat platform with atmospheric gothic UI",
        "description": "A React and TypeScript based AI chat platform with gothic UI using Three.js/R3F, Groq Llama text generation, NVIDIA FLUX image generation via Flask proxy, and Supabase for auth/DB/storage.",
        "tech_stack": ["React", "TypeScript", "Three.js", "Groq Llama", "Flask", "Supabase", "Tailwind CSS"],
        "role": "Full-Stack & Frontend Lead",
        "github": "https://github.com",
        "live": "https://obsidian.example.com",
    },
    {
        "title": "PlaceMap",
        "hook": "AI-Based Placement Recommendation System",
        "description": "AI-powered placement recommendation platform using LLaMA-based LLMs and RAG to provide personalised career guidance.",
        "tech_stack": ["Python", "LLaMA", "RAG", "Machine Learning"],
        "role": "AI Developer",
        "github": "https://github.com",
    },
    {
        "title": "Gesture Control",
        "hook": "Real-time hand tracking system",
        "description": "A real-time gesture control system built in Python for adjusting volume and screen brightness through hand tracking.",
        "tech_stack": ["Python", "OpenCV", "MediaPipe"],
        "role": "Computer Vision Developer",
        "github": "https://github.com",
    },
    {
        "title": "Lane Detection",
        "hook": "CNN-based real-time road lane tracking",
        "description": "A deep learning-based lane detection system using CNNs for real-time road lane tracking.",
        "tech_stack": ["Python", "CNN", "OpenCV", "Deep Learning"],
        "role": "Deep Learning Developer",
        "github": "https://github.com",
    },
    {
        "title": "Flash Card Quiz App",
        "hook": "Interactive learning via stacks and queues",
        "description": "A pure Python GUI application using stacks and queues for interactive learning and memory retention.",
        "tech_stack": ["Python", "GUI", "Data Structures"],
        "role": "Software Developer",
        "github": "https://github.com",
    },
]

def get_all_projects() -> List[ProjectModel]:
    return [ProjectModel(**p) for p in PROJECTS]

def get_project_by_title(title: str) -> ProjectModel | None:
    for p in PROJECTS:
        if str(p["title"]).lower() == str(title).lower():
            return ProjectModel(**p)
    return None
