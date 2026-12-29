/** English translations (from Jekyll _data/i18n/en.yml) */
export const en = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    resume: 'Resume',
    contact: 'Contact',
    open_menu: 'Open menu',
  },
  pages: {
    home: 'Home',
    projects: 'Projects',
    resume: 'Resume',
    contact: 'Contact',
  },
  sections: {
    about_me: 'About me',
    skills: 'Skills',
    projects: 'Projects',
    contents: 'Contents',
  },
  resume: {
    summary: 'Summary',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    languages_spoken: 'Languages',
    academic_formation: 'Academic Formation',
    download_pdf: 'Download PDF curriculum',
  },
  resume_labels: {
    languages: 'Languages',
    backend: 'Backend',
    frontend: 'Frontend',
    ai_automations: 'AI & Automations',
    data: 'Data',
    cloud_devops: 'DevOps, Cloud and Tools',
    others: 'Others',
    technologies: 'Technologies',
  },
  contact: {
    get_in_touch: 'Get In Touch',
    connect_with_me: 'Connect With Me',
    send_email: 'Send me an email',
  },
  projects: {
    last_updated: 'Last Updated',
    languages: 'Languages',
    libraries: 'Libraries',
    tools: 'Tools',
    label_new: 'New',
    label_update: 'Update',
    label_changelog_tooltip: 'Open changelog',
    show_readme: 'Show README',
    hide_readme: 'Hide README',
    no_readme: 'No README available',
    unable_to_load: 'Unable to load README. Please try again later.',
    no_projects:
      'No projects configured. Add repository names to the REPOSITORIES array in config/site.ts.',
    error_loading: 'Error loading projects. Please check the console for details.',
    error_rate_limit: 'GitHub rate limit reached. Please try again in a few minutes.',
    no_repos:
      'No repositories found. Please check the repository names in the REPOSITORIES array in config/site.ts.',
  },
  skills: {
    languages: 'Languages',
    backend: 'Backend',
    frontend: 'Frontend',
    ai_automations: 'AI & Automations',
    data: 'Data',
    cloud_devops: 'DevOps, Cloud and Tools',
    others: 'Others',
  },
  meta: {
    location: 'Location',
    date_range: 'Date Range',
    description_home:
      'Leonardo Briquezi is a full stack developer in Florianópolis focused on backend, APIs, automations and AI integrations. Explore projects, experience, education and stack.',
    description_projects:
      'Projects and repositories by Leonardo Briquezi: Mallard, WindFull, Homie, Argos, Lyrics Please and other open-source tools.',
    description_resume:
      'Résumé of Leonardo Briquezi: full stack development, backend, automation and AI experience, education, skills and certifications.',
    description_contact:
      'Get in touch with Leonardo Briquezi by email, GitHub or LinkedIn for projects, opportunities and software development collaborations.',
  },
  sidebar: {
    role: 'Fullstack Developer',
    education: 'Computer Science',
  },
  home: {
    recent_projects: 'Recent Projects',
    see_all_projects: 'See all projects',
    intro_kicker: 'Fullstack development',
    view_projects: 'View projects',
    view_resume: 'Read resume',
    about_kicker: 'Profile',
    stack_kicker: 'Working stack',
    work_kicker: 'Selected work',
    selected_note: 'Published projects and tools I use day to day.',
  },
} as const;
