// src/data.js

export const profile = {
  name: 'Umair Haider',
  initials: 'UH',
  role: 'IT Officer',
  bio: 'Hi! I am a passionate IT professional who loves his job. I have experience of 10 years.',
  stats: [
    { num: '12', label: 'Projects' },
    { num: '10', label: 'Years Exp' },
    { num: '100', label: 'Clients' },
  ],
};

export const projects = [
  {
    id: '1',
    title: 'Portfolio App',
    desc: 'A personal portfolio built with React Native and Expo.',
    tech: ['React Native', 'Expo'],
    category: 'Mobile',
  },
  {
    id: '2',
    title: 'Weather App',
    desc: 'Real-time weather forecasts using the OpenWeather API.',
    tech: ['React Native', 'API'],
    category: 'Mobile',
  },
  {
    id: '3',
    title: 'Personal Blog',
    desc: 'A blog website built with HTML, CSS and JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web',
  },
  {
    id: '4',
    title: 'Todo App',
    desc: 'A clean task manager with local storage support.',
    tech: ['React Native', 'AsyncStorage'],
    category: 'Mobile',
  },
];

export const skills = [
  {
    category: 'Frontend',
    items: ['React Native', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Tools',
    items: ['Git', 'VS Code', 'Expo', 'Figma'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Firebase', 'REST APIs'],
  },
  {
    category: 'Cybersecurity',
    items: ['wireshark', 'SOC Anayst', 'Security'],
  },
];

export const contacts = [
  { label: 'Email', value: 'umair.haider.uhu@gmail.com', url: 'umair.haider.uhu@gmail.com' },
  { label: 'GitHub', value: 'github.com/Myprojectaa', url: 'https://github.com/Myprojectaa' },
  { label: 'LinkedIn', value: 'linkedin.com/in/umair-haider-se', url: 'https://linkedin.com/in/umair-haider-se' },
];
