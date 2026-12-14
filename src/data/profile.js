// EDIT THIS FILE to change your text, photos and links.
// Photos live in public/images/. Put your photo there, then change the file name here.
const img = (file) => `${import.meta.env.BASE_URL}images/${file}`

export const profile = {
  name: 'Mary Jessie S. Brito',
  role: 'IT student at Asia Pacific College',
  tagline: 'I build simple, friendly web apps and enjoy databases.',
  intro: 'I am a 2nd year college student at Asia Pacific Collegewho likes turning class ideas into working projects.',
  bio: 'I am a student based in the Philippines. My coursework covers web and mobile programming, database design, statistics, and cybersecurity.',
  email: 'msbrito@student.apc.edu.ph', // change this
  githubUsername: 'emj441', // this is to see your repos on the home page. Change this to your GitHub username.
  photo: img('profile.jpg'),
  links: [
    { label: 'GitHub', url: 'https://github.com/emj441' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mary-jessie-brito-43abb0377/' },
  ],
}

export const skills = ['React', 'Vite', 'HTML CSS', 'JavaScript', 'Java', 'SQL', 'MySQL Workbench']

export const projects = [
  { id: 1, title: 'MobProg Midterms', category: 'Web', image: img('project1.png'), tags: ['React'],
    summary: 'My Midterms project. Is designed to be a simple web app that displays my profile and projects.',
    details: 'i M', link: 'https://mobprog-midterms-pdiv.vercel.app/#/home' },
  { id: 3, title: 'Green Cart', category: 'Java', image: img('project3.png'), tags: ['Java', 'SDG 12'],
    summary: 'A console shopping app themed around responsible consumption.',
    details: 'A Java console application built around Sustainable Development Goal 12, presented in class with a live demo.', link: 'file:///C:/Users/stevan/Documents/FOLDER%20NI%20EMJAY/green_cart.html' },
  ]

export const facts = [
  { label: 'Full name', value: 'Mary Jessie S. Brito' },
  { label: 'Location', value: 'Philippines' },
  { label: 'Email', value: 'msbrito@student.apc.edu.ph' },
  { label: 'Looking for', value: 'Internship opportunities' },
]

export const skillGroups = [
  { title: 'Web', items: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'] },
  { title: 'Data and systems', items: ['SQL', 'ERD design', 'SAP S/4HANA basics'] },
  { title: 'Other', items: ['Java', 'Cybersecurity basics', 'Documentation'] },
]

export const background = [
  { heading: 'Education', entries: [
    { title: 'BSIT 2nd year', detail: 'Asia Pacific College' },
  ] },
  { heading: 'Experience', entries: [
    { title: 'Business documents and materials for TechCare Solutions', detail: 'Worked on policies, forms, presentations and a React slide reviewer. Add your role and dates. Also experienced assisting at ITRO during our Student Assistance .' },
  ] },
]
