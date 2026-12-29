/** Everything that is not a project, archive entry or video is edited here. */
export const site = {
  name: 'Mochamad Fatih Romadlon',
  shortName: 'Fatih Romadlon',
  role: 'Development Studies Graduate and Project Coordinator',
  description:
    'Portfolio of Fatih Romadlon, ITS graduate. Field projects, data work and coordination across Indonesia. Open to management trainee programs.',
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
  { name: 'Getting things done', detail: 'Site selection, fuel cost comparison, building work, testing and handover on one four-month project' },
  { name: 'Working with people', detail: 'Liaison between government offices, village enterprises, farmer groups and project teams' },
  { name: 'Making sense of data', detail: 'Excel cleaning and validation, Pivot Tables, lookups, SWOT and multi-criteria decision analysis' },
  { name: 'Keeping things accountable', detail: 'Weekly, monthly and final reports, team financial reports, expense document reconciliation' },
];

/** Real quotes only. The section stays hidden while this list is empty. */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];
