export const profile = {
  name: 'Siddharth Fuloria',
  role: 'Software Developer | Backend Engineer',
  location: 'India',
  education: 'B.Tech in Computer Science Engineering',
  certification: 'AI Engineer Core Track: LLM Engineering, RAG, QLoRA & Agents — Udemy',
  email: 'siddharthfuloria06@gmail.com',
  github: 'https://github.com/sidtric',
  linkedin: 'https://www.linkedin.com/in/siddharth-fuloria-644344348/',
}

export const skills = [
  { category: 'Programming Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { category: 'Backend Development', items: ['Node.js', 'Express.js', 'FastAPI'] },
  { category: 'Frontend Development', items: ['React.js', 'HTML', 'CSS'] },
  { category: 'Databases', items: ['MongoDB', 'PostgreSQL'] },
  { category: 'AI and LLM Technologies', items: ['LLMs', 'RAG Pipelines', 'Prompt Engineering', 'Vector Databases', 'AI Agents', 'Groq API'] },
  { category: 'Developer Tools', items: ['Git', 'GitHub', 'REST APIs', 'Postman'] },
]

export const projects = [
  {
    number: '01',
    title: 'AI-Powered Support Ticket Classifier',
    summary: 'An AI-assisted support workflow that classifies tickets by category, priority, and sentiment, then generates a concise summary and suggested response.',
    details: 'Critical and sensitive cases are flagged for human review. Ticket records use JSON persistence.',
    technologies: ['React', 'Node.js', 'Express', 'Groq API', 'JavaScript', 'JSON'],
    github: 'https://github.com/sidtric/ai-powered-support-ticket-classifier',
  },
  {
    number: '02',
    title: 'RAG-Based AI Chatbot',
    summary: 'A retrieval-augmented chatbot that searches a document collection and uses retrieved context to generate relevant answers.',
    details: 'The application combines vector search with LLM-powered response generation.',
    technologies: ['Python', 'ChromaDB', 'Groq API', 'MongoDB'],
    github: 'https://github.com/sidtric/superprofile-rag',
  },
]
