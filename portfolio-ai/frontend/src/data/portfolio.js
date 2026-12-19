// Edit this file to update the site. Leave a link as '' to hide its button.
export const profile = {
  name: 'Ganga Gupta',
  headline: 'AI/ML Engineer | Full-Stack Developer | Cloud & Tech Enthusiast',
  intro: 'B.Tech student in Artificial Intelligence and Machine Learning at PSIT Kanpur. I build ML models and the web apps around them.',
  about: 'I am a B.Tech Artificial Intelligence and Machine Learning student at PSIT Kanpur. I am interested in artificial intelligence, machine learning, full-stack development, generative AI, and solving problems end to end.',
  interests: ['Artificial Intelligence', 'Machine Learning', 'Full-Stack Development', 'Generative AI', 'Problem Solving'],
  image: '',          // e.g. '/profile.jpg' (put the file in frontend/public)
  resume: '',         // e.g. '/resume.pdf'
  email: '', github: '', linkedin: '',
  welcome: "Hi! I'm Ganga's AI Portfolio Assistant. I'm here to help you explore her skills, projects, education, and achievements. Feel free to ask me anything!",
  suggestions: [
    'Tell me about Ganga.', 'What are her technical skills?', 'Explain her AI/ML projects.',
    'Tell me about the Drought Prediction project.', 'What technologies has she worked with?',
    'What makes her a suitable candidate for an AI/ML role?'
  ]
}
export const skills = {
  Programming: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'SQL'],
  Frontend: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'REST APIs', 'FastAPI'],
  'AI/ML': ['Machine Learning', 'Deep Learning', 'NLP', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'Generative AI', 'LLMs'],
  Databases: ['MySQL', 'MongoDB', 'Oracle', 'Pinecone'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook']
}
// Descriptions are placeholders: replace with your real details.
export const projects = [
  'Next-Month Drought Prediction System', 'YumTum: AI-Powered Multilingual Recipe Generator',
  'Sign Language Translator', 'Campus Compass', 'Legal Compass', 'JugaadMart'
].map((title) => ({ title, description: 'Add a short description of this project.', tech: [], image: '', github: '', demo: '' }))
export const education = [
  { degree: 'B.Tech, Artificial Intelligence and Machine Learning', school: 'PSIT Kanpur', period: '' }
]
export const achievements = [] // e.g. [{ title: '...', detail: '...' }]
