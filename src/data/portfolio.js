import {
  Code2,
  Database,
  GitBranch,
  Layers,
  MailCheck,
  MonitorSmartphone,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  Utensils,
  Video,
  Workflow,
  Zap,
} from 'lucide-react'

export const profile = {
  name: 'Sabab Hussain',
  title: 'React Developer | MERN Stack Developer',
  email: 'sababhussain107@gmail.com',
  github: 'https://github.com/sabab9161',
  linkedin: 'https://www.linkedin.com/in/sabab-hussain-559181253',
  training: '45 Days MERN Stack Developer Training from GrasTech',
}

export const skills = [
  { name: 'React', icon: Code2, group: 'Frontend' },
  { name: 'JavaScript', icon: Zap, group: 'Frontend' },
  { name: 'Tailwind CSS', icon: Sparkles, group: 'Frontend' },
  { name: 'Responsive UI', icon: MonitorSmartphone, group: 'Frontend' },
  { name: 'Node.js', icon: Server, group: 'Backend' },
  { name: 'Express.js', icon: Workflow, group: 'Backend' },
  { name: 'MongoDB', icon: Database, group: 'Database' },
  { name: 'REST APIs', icon: Layers, group: 'Backend' },
  { name: 'Authentication', icon: ShieldCheck, group: 'Security' },
  { name: 'Email OTP', icon: MailCheck, group: 'Security' },
  { name: 'Git/GitHub', icon: GitBranch, group: 'Tools' },
  { name: 'UI Thinking', icon: PenTool, group: 'Design' },
]

export const projects = [
  {
    title: 'Food-Express',
    subtitle: 'MERN Food Delivery App',
    category: 'Full Stack',
    icon: Utensils,
    summary:
      'A full-stack MERN Food Delivery Application with secure authentication, OTP verification, cart management, checkout functionality, admin controls, and a responsive customer experience.',
    features: [
      'User Authentication',
      'OTP Email Verification',
      'Cart System',
      'Checkout Functionality',
      'Admin Dashboard',
      'Responsive UI',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://food-express-tawny.vercel.app',
    githubUrl: profile.github,
    accent: 'from-teal-500 to-emerald-500',
  },
  {
    title: 'MERN Meet',
    subtitle: 'Video Call App',
    category: 'Realtime',
    icon: Video,
    summary:
      'A realtime meeting app focused on authenticated video sessions and smooth communication workflows.',
    features: ['Video calling', 'Authentication', 'Real-time communication'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'WebRTC'],
    liveUrl: '',
    githubUrl: profile.github,
    accent: 'from-sky-500 to-indigo-500',
  },
]

export const projectFilters = ['All', 'Full Stack', 'Realtime']

export const stats = [
  { value: 'MERN', label: 'Stack focus' },
  { value: '2', label: 'Featured projects' },
  { value: '45 Days', label: 'GrasTech training' },
]

export const socialLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
]
