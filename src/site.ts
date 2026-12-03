// Single source of truth for personal details used across the site.
export const site = {
  name: 'Deborah Miracle Ajayi',
  shortName: 'Deborah',
  role: 'QA Engineer',
  tagline: 'Web, mobile & API testing for products where the details matter: payments, legal, HR.',
  location: 'Lagos, Nigeria (GMT+1)',
  email: 'deborahmiracleajayi@gmail.com',
  linkedin: 'https://linkedin.com/in/deborah-miracle-ajayi',
  github: 'https://github.com/ajayideborah',
  cv: '/Ajayi_Deborah_Miracle_QA_Engineer_CV.pdf',
  // Drop a photo at public/images/deborah.jpg and set this to '/images/deborah.jpg'.
  photo: '/images/deborah.jpg' as string | null,
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/mentoring', label: 'Mentoring' },
  { href: '/cv', label: 'CV' },
];
