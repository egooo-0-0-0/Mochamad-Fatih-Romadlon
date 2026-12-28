/** Everything that is not a project, archive entry or video is edited here. */
export const site = {
  name: 'Mochamad Fatih Romadlon',
  shortName: 'Fatih Romadlon',
  role: 'Research Analyst & Field Coordinator',
  description:
    'Fatih Romadlon runs field research and rural development programs in Indonesia, from the first interview to the final handover.',
  email: 'mochamadfatihrom@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fatih-romadlon',
  /** Example: '/fatih-romadlon-cv.pdf', with the file in public/. The CV links appear once this is set. */
  cv: '/fatih-romadlon-cv.pdf' as string | null,
};

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'Creative', href: '/creative' },
  { label: 'Archive', href: '/archive' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
];

export const coreSkills = [
  { name: 'Field research', detail: 'Structured and in-depth interviews, surveys, FGDs, participatory rural appraisal' },
  { name: 'Analysis', detail: 'SWOT, multi-criteria decision analysis, value chain mapping, thematic analysis' },
  { name: 'Coordination', detail: 'Liaison between government offices, village enterprises, farmer groups and project teams' },
  { name: 'Reporting', detail: 'Weekly, monthly and final program reports, team financial reports, SPJ reconciliation' },
];

export const supportingSkills = ['Excel data cleaning and validation', 'Video production and drone footage', 'Logical framework approach'];

/** The moving line under "Things I can also do". */
export const alsoSkills = [
  'Python basics',
  'HTML, CSS and JavaScript',
  'Claude Code',
  'Basic web UI design',
  'Live broadcasting (student events)',
  'OBS Studio (event visuals and audio)',
  'After Effects',
  'Canva',
  'Photography',
  'Hands-on building work',
  'English to Indonesian subtitling',
  'Basic Japanese',
];

/** Real quotes only. The section stays hidden while this list is empty. */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];
