// Homepage hero copy. Edit the words here; the layout lives in src/pages/index.astro.

export const hero = {
  // Each item is one line of the headline (they wrap on small screens)
  headline: ['I’m Matthew Beebe.', 'Product designer, educator, and writer for 25\u00a0years.'],
  sub: 'I turn real-world observation into strategy, then make it real.',
  pillars: [
    {
      title: 'Research + Interaction',
      body: 'I work across disciplines, but I go deep on design research and interaction design. I write clearly, and I do my best work alongside engineers and PMs.',
    },
    {
      title: 'New-to-the-World',
      body: 'I’ve created patterns for things that didn’t exist yet. I start from first principles of the experience and make the future concrete.',
    },
    {
      title: 'AI as a Material',
      body: 'I use AI in all of my work and ship the prototypes, tools, and sites I build with it. What interests me most is AI as a material—designing how autonomous systems work with and for people.',
    },
  ],
};

// The rotating quote under the hero. The first word is what shows without motion.
export const quote = {
  before: 'You know you have problems with',
  words: ['product', 'usability', 'design', 'engagement', 'retention', 'brand'],
  after: 'You’re not sure what to do about them.',
  button: 'What problem are you trying to solve?',
};

// The hiring note after the case studies
export const hiring = {
  lead: 'Hiring a Staff Designer?',
  body: 'I’ve spent 25 years shaping human-centered systems across product, interaction, brand, and content. I’m seeking to join the right team full‑time. If you’re building something challenging and want research, interaction design, and strategy in one senior designer, let’s talk.',
  button: 'Get in touch',
  email: 'mailto:matt@bepragmattic.com?subject=We%20need%20design%20help!',
};
