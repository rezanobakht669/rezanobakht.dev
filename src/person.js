// Who the site is about. Shared by home (ProfilePage) and posts (author) JSON-LD.
export const person = {
  '@type': 'Person',
  '@id': 'https://rezanobakht.dev/#person',
  name: 'Reza Nobakht',
  alternateName: 'رضا نوبخت',
  url: 'https://rezanobakht.dev/',
  image: 'https://rezanobakht.dev/reza.jpg',
  jobTitle: 'Software & AI Engineer',
  description: 'Software & AI engineer and CTO at AvalPardakht: payments backend, infrastructure, and LLM features in production.',
  knowsAbout: ['Software engineering', 'Laravel', 'PHP', 'NestJS', 'FastAPI', 'Django', 'Next.js', 'React', 'Payments', 'Backend engineering', 'Infrastructure', 'Cloudflare', 'LLM agents', 'RAG', 'AI in production'],
  address: { '@type': 'PostalAddress', addressLocality: 'Shiraz', addressCountry: 'IR' },
  sameAs: ['https://www.linkedin.com/in/reza-nobakht', 'https://github.com/rezanobakht669', 'https://x.com/rezanobakhtdev', 'https://www.youtube.com/@rezanobakhtdev', 'https://www.instagram.com/rezanobakht.dev', 'https://t.me/rezanobakhtdev'],
};
