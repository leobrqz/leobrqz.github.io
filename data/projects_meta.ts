export type ProjectLabel = { type: 'new' } | { type: 'update'; changelogUrl?: string };

export interface ProjectMetaItem {
  libraries: string[];
  tools: string[];
  displayName?: string;
  language?: string;
  labels?: ProjectLabel[];
  description?: { en: string; pt: string };
  preferLocalizedDescription?: boolean;
}

export type ProjectsMeta = Record<string, ProjectMetaItem>;

const SHSCRIPTHUB_RELEASE_V3_5 = 'https://github.com/leobrqz/ShScriptHub/releases/tag/v3.5.0';

export const projects_meta: ProjectsMeta = {
  Windfull: {
    displayName: 'WindFull',
    language: 'Dart',
    libraries: ['Flutter'],
    tools: [],
    labels: [{ type: 'new' }],
    preferLocalizedDescription: true,
    description: {
      en: 'An Android app for controlling Samsung WindFree air conditioners through a Windows host on the local network.',
      pt: 'Aplicativo para controlar ar-condicionados Samsung WindFree pelo Android, usando um host Windows na rede local.',
    },
  },
  LyricsExtension: {
    displayName: 'Lyrics, Please',
    language: 'JavaScript',
    libraries: ['@browsermt/bergamot-translator', 'franc-min'],
    tools: ['Node.js 22', 'esbuild', 'web-ext'],
    labels: [{ type: 'new' }],
    preferLocalizedDescription: true,
    description: {
      en: 'A Firefox extension that finds lyrics from selected text or search, shows Portuguese translations, and saves favorites.',
      pt: 'Extensão para Firefox que busca letras a partir de um texto selecionado ou pesquisa, mostra traduções em português e salva favoritas.',
    },
  },
  OpenRemoteControl: {
    language: 'Dart',
    libraries: ['Flutter', 'flutter_secure_storage', 'mobile_scanner', 'cryptography'],
    tools: ['Node.js'],
    labels: [{ type: 'new' }],
    description: {
      en: 'An Android phone app that controls a Windows PC as a mouse, keyboard, and media remote over the local network, with QR code and device discovery pairing.',
      pt: 'Aplicativo Android que controla um PC Windows como mouse, teclado e controle de mídia pela rede local, com pareamento por QR code e descoberta de dispositivos.',
    },
  },
  OurHome: {
    displayName: 'OurHome',
    language: 'TypeScript',
    libraries: ['React', 'Fastify', 'SQLite', 'Capacitor'],
    tools: [],
    preferLocalizedDescription: true,
    description: {
      en: 'A shared household management web and Android app in development for tracking inventory, shopping, tasks and expenses.',
      pt: 'Aplicativo web e Android em desenvolvimento para organizar estoque, compras, tarefas e despesas de uma casa compartilhada.',
    },
  },
  'TrackLyrics-ytdlp': {
    libraries: ['beautifulsoup4', 'yt-dlp', 'curl_cffi', 'PySide6'],
    tools: [],
    labels: [{ type: 'new' }],
  },
  JobAppliesTracker: {
    libraries: [
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'Alembic',
      'Next.js',
      'React',
      'Tailwind',
      'shadcn',
      'TanStack',
      'Recharts',
      'schedule-x',
    ],
    tools: ['Docker', 'Turborepo'],
    labels: [{ type: 'update' }],
  },
  ShScriptHub: {
    libraries: ['PySide6', 'Psutil'],
    tools: [],
    labels: [{ type: 'update', changelogUrl: SHSCRIPTHUB_RELEASE_V3_5 }],
  },
  'AutoPot-DR': {
    libraries: ['PyQt5', 'Pymem', 'Ctypes', 'Threading'],
    tools: ['Cheat Engine'],
  },
  'SmokeShopERP-DataAnalytics': {
    libraries: ['PyQt6', 'Pymem', 'Matplotlib', 'Numpy', 'Psycopg2'],
    tools: ['PostgreSQL'],
  },
  MiniSchool: {
    libraries: ['Tkinter', 'Psycopg2'],
    tools: ['PostgreSQL'],
  },
  'Cheatsheet-LabAI': {
    libraries: ['Gradio', 'LangChain', 'OpenAI', 'Chromadb', 'Threading'],
    tools: ['Docker', 'Chroma Database'],
  },
  'myContracts-SpeedrunEthereum': {
    libraries: ['Hardhat', 'Next.js'],
    tools: ['Sepolia Testnet'],
  },
};
