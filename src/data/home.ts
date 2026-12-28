// Homepage hero copy. Edit the words here; the layout lives in src/pages/index.astro.

export const hero = {
  // Each item is one line of the headline (they wrap on small screens)
  headline: ['I’m Matthew Beebe.', 'I help teams figure out what to build, then make it\u00a0real.'],
  sub: '25 years of product design and research—defining new ways for people to interact with technology.',
  // What people see in search results and when the link is shared
  description: 'I help teams figure out what to build, then make it real. 25 years of product design and research.',
  pillars: [
    {
      title: 'Find the right problem',
      body: 'I combine real-world observation and behavioral data to uncover what people need and where the product opportunity lies.',
    },
    {
      title: 'Invent the interaction',
      body: 'I work from first principles, especially when the technology is new and the patterns don’t exist yet. Right now that’s AI: designing how autonomous systems work with and for people.',
    },
    {
      title: 'Make it real',
      body: 'I work shoulder to shoulder with engineers, using prototypes, code, and AI to bring ideas into the world.',
    },
  ],
};

// The rotating line between the hero and the case studies. The first phrase is what shows without motion.
export const rotatingLine = {
  lead: 'Hiring a Staff Designer?',
  before: 'I can help you',
  words: [
    'figure out what to build',
    'find the right problem',
    'make complex things simple',
    'invent new interaction patterns',
    'design for emerging technologies',
    'turn ideas into working products',
  ],
  hold: 2400, // milliseconds each phrase stays up; longer phrases need longer
};

// SAVED FOR LATER, not on the site now: the original version, for a page aimed at consulting clients.
// To use it: <RotatingQuote {...consultingLine} />
export const consultingLine = {
  before: 'You know you have problems with',
  words: ['product', 'usability', 'design', 'engagement', 'retention', 'brand'],
  after: 'You’re not sure what to do about them.',
};

// The hiring note after the case studies
export const hiring = {
  lead: 'Hiring a Staff Designer?',
  body: 'I’ve spent 25 years shaping human-centered systems across product, interaction, brand, and content. I’m looking to join the right team full‑time. If you’re building something challenging and want research, interaction design, and strategy in one senior designer, let’s talk.',
  button: 'Get in touch',
  email: 'mailto:matt@bepragmattic.com?subject=Let%E2%80%99s%20build%20something%20challenging',
};

// The condensed resume at the bottom of the homepage.
// To offer the full resume, put the PDF at public/Matthew-Beebe-Resume.pdf; the download button appears when that file exists.
export const experience = {
  title: 'Experience',
  resumeFile: 'Matthew-Beebe-Resume.pdf',
  resumeLabel: 'Download full resume',
  roles: [
    {
      years: '2016–present',
      org: 'Pragmattic Design Consulting',
      role: 'Founder and Principal',
      body: 'Strategic design partner to startup and SMB founders across brand strategy, product design, and copywriting. Clients include Numenor, Cohart, Compa, and Counterpace.',
    },
    {
      years: 'From 2027',
      org: 'San José State University',
      role: 'Lecturer, MDes Experience Design',
      body: 'Leading DSGN 210, the graduate Experience Design studio.',
    },
    {
      years: '2021–2026',
      org: 'California College of the Arts',
      role: 'Adjunct Faculty, MDes Interaction Design',
      body: 'Built the Foundations studio around my Observations to Insights method, and an AI tool that walks students through it.',
    },
    {
      years: '2014–2016',
      org: 'hiku',
      role: 'Head of Product and Design',
      body: 'Led product and design for the first connected kitchen device to market, a scan-and-speak grocery list.',
    },
    {
      years: '2012–2014',
      org: 'Tylr Mobile',
      role: 'Head of Design and User Experience',
      body: 'Founding team member, designing mobile productivity apps.',
    },
    {
      years: '2011–2012',
      org: 'Reputation.com',
      role: 'Director of User Experience',
      body: 'Built and led a multidisciplinary design team.',
    },
    {
      years: '2009–2011',
      org: 'RockMelt',
      role: 'Principal Designer',
      body: 'Tenth employee at a social web browser; led a team of interaction and visual designers.',
    },
    {
      years: '2008–2009',
      org: 'Palm',
      role: 'Senior Interaction Designer',
      body: 'Led Calendar and other core apps on the original webOS team through the 1.0 launch.',
    },
    {
      years: '2001–2008',
      org: 'IDEO',
      role: 'Design Research, Strategy, and Interaction Design',
      body: 'Clients included Microsoft, Kaiser Permanente, AT&T, and Fresh Express.',
    },
  ],
  educationTitle: 'Education',
  education: [
    { years: '2001', org: 'Institute of Design, Illinois Institute of Technology', role: 'Master of Design' },
    { years: '1997', org: 'University of Cincinnati', role: 'BS, Graphic Design' },
  ],
};
