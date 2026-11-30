export interface SkillItem {
  name: string;
  translations?: { pt?: string; en?: string };
  icon_url?: string;
  simple_icon?: string;
  icon?: string;
}

export interface SkillsData {
  languages: SkillItem[];
  backend: SkillItem[];
  frontend: SkillItem[];
  mobile: SkillItem[];
  ai_automations: SkillItem[];
  quality_methods: SkillItem[];
  data: SkillItem[];
  cloud_devops: SkillItem[];
}

export const skills: SkillsData = {
  languages: [
    {
      name: 'Python',
      icon_url:
        'https://s3.dualstack.us-east-2.amazonaws.com/pythondotorg-assets/media/files/python-logo-only.svg',
    },
    { name: 'TypeScript', simple_icon: 'typescript' },
    { name: 'JavaScript', simple_icon: 'javascript' },
    {
      name: 'Java',
      icon_url: 'https://upload.wikimedia.org/wikipedia/pt/3/30/Java_programming_language_logo.svg',
    },
    { name: 'Dart' },
    { name: 'SQL', icon_url: 'https://img.icons8.com/fluency/48/sql.png' },
    { name: 'HTML', simple_icon: 'html5' },
    { name: 'CSS', simple_icon: 'css' },
    { name: 'Solidity', simple_icon: 'solidity' },
  ],
  backend: [
    { name: 'Node.js' },
    { name: 'FastAPI', simple_icon: 'fastapi' },
    { name: 'SQLAlchemy', simple_icon: 'sqlalchemy' },
    { name: 'Prisma' },
    { name: 'REST APIs', translations: { pt: 'APIs REST' } },
    { name: 'GraphQL APIs', translations: { pt: 'APIs GraphQL' } },
    { name: 'PostgreSQL', simple_icon: 'postgresql' },
    { name: 'pgvector', simple_icon: 'postgresql' },
    { name: 'MySQL', simple_icon: 'mysql' },
    { name: 'Supabase', simple_icon: 'supabase' },
    { name: 'Redis', simple_icon: 'redis' },
  ],
  frontend: [
    { name: 'React', simple_icon: 'react' },
    { name: 'Next.js', simple_icon: 'nextdotjs' },
    { name: 'Tailwind CSS', simple_icon: 'tailwindcss' },
    { name: 'Vite', simple_icon: 'vite' },
  ],
  mobile: [{ name: 'Flutter' }],
  ai_automations: [
    { name: 'LangChain', simple_icon: 'langchain' },
    { name: 'RAG' },
    {
      name: 'OpenAI',
      icon_url: 'https://www.svgrepo.com/show/306500/openai.svg',
    },
    { name: 'OpenAI Agents SDK', simple_icon: 'openai' },
    { name: 'MCP' },
    { name: 'n8n' },
    { name: 'HuggingFace', simple_icon: 'huggingface' },
    { name: 'BeautifulSoup' },
    { name: 'Pinecone' },
  ],
  quality_methods: [
    { name: 'Automated Testing', translations: { pt: 'Testes automatizados' } },
    {
      name: 'Unit & Integration Testing',
      translations: { pt: 'Testes unitários e de integração' },
    },
    { name: 'TDD' },
    { name: 'Playwright', simple_icon: 'playwright' },
    { name: 'Agile Methods', translations: { pt: 'Metodologias ágeis' } },
  ],
  data: [
    { name: 'Scikit-learn', simple_icon: 'scikitlearn' },
    { name: 'Pandas', simple_icon: 'pandas' },
    { name: 'NumPy', simple_icon: 'numpy' },
    {
      name: 'Matplotlib',
      icon_url: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg',
    },
  ],
  cloud_devops: [
    { name: 'AWS', icon_url: '/assets/icons/aws.svg' },
    { name: 'Cloudflare', simple_icon: 'cloudflare' },
    { name: 'Vercel', simple_icon: 'vercel' },
    { name: 'Docker', simple_icon: 'docker' },
    { name: 'Git', simple_icon: 'git' },
    { name: 'Linux', simple_icon: 'linux' },
  ],
};
