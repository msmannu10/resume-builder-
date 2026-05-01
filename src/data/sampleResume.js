export const defaultResume = {
  personal: {
    fullName: 'Manasvi Srivastava',
    role: 'Full Stack Developer',
    email: 'msmannu10@gmail.com',
    phone: '+91 777777777',
    location: 'India',
    website: 'resumely.com',
    linkedin: 'linkedin.com/in/Manasvi Sr',
    summary:
      'Full Stack Developer with 3+ years of experience building fast, scalable web applications with React, Node.js, and MongoDB. Passionate about clean code, product thinking, and elegant user experiences.',
  },
  experience: [
    {
      id: 'exp-1',
      company: 'Tech Solutions Inc.',
      role: 'Full Stack Developer',
      location: 'Bengaluru',
      start: '2025',
      end: 'Present',
      description:
        'Developed scalable applications using React, Node.js, and MongoDB.\nCollaborated with product and design teams to ship high-quality features.\nImproved dashboard performance by 38% through bundle and query optimization.',
    },
    {
      id: 'exp-2',
      company: 'Web Innovators',
      role: 'Frontend Developer',
      location: 'Remote',
      start: '2025',
      end: '2026',
      description:
        'Built responsive interfaces using React and Tailwind CSS.\nCreated reusable component libraries for internal SaaS products.\nOptimized accessibility, loading performance, and onboarding flows.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      school: 'kr manglam university',
      degree: 'Bachelor of Technology in Computer Science',
      location: 'India',
      start: '2025',
      end: '2029',
      details: 'Graduated with distinction. Coursework included data structures, databases, networks, and software engineering.',
    },
  ],
  skills: [
    { id: 'skill-1', name: 'JavaScript', level: 'Advanced' },
    { id: 'skill-2', name: 'React', level: 'Advanced' },
    { id: 'skill-3', name: 'Node.js', level: 'Intermediate' },
    { id: 'skill-4', name: 'Express.js', level: 'Intermediate' },
    { id: 'skill-5', name: 'MongoDB', level: 'Intermediate' },
    { id: 'skill-6', name: 'Tailwind CSS', level: 'Advanced' },
  ],
  projects: [
    {
      id: 'project-1',
      name: 'Resume Builder SaaS',
      link: 'github.com/manasvi srivastava/resume-builder',
      description: 'Built a live resume editor with PDF export, template switching, autosave, and drag-and-drop section ordering.',
      tech: 'React, Redux Toolkit, Tailwind CSS',
    },
  ],
};

export const defaultSections = ['personal', 'experience', 'education', 'skills', 'projects'];
