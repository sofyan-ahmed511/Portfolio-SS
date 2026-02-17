import { Project, Testimonial } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'Neon Nexus',
    category: 'Web3',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2664&auto=format&fit=crop',
    description: 'A decentralized exchange interface with 3D visualization and real-time trading charts.',
    year: '2024',
    color: '#10b981',
    tags: ['React', 'Three.js', 'Solidity', 'Tailwind'],
    client: 'Nexus DAO'
  },
  {
    id: 2,
    title: 'Aero Dynamics',
    category: 'Automotive',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2670&auto=format&fit=crop',
    description: 'Next-gen configuration tool for electric hypercars featuring ray-traced previews.',
    year: '2023',
    color: '#f43f5e',
    tags: ['Next.js', 'WebGL', 'GSAP', 'Framer Motion'],
    client: 'Tesla Concept'
  },
  {
    id: 3,
    title: 'Void Space',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2670&auto=format&fit=crop',
    description: 'Minimalist portfolio for an architectural firm focusing on negative space and typography.',
    year: '2024',
    color: '#8b5cf6',
    tags: ['Vue', 'Nuxt', 'Typography', 'Minimalism'],
    client: 'ArchDaily'
  },
  {
    id: 4,
    title: 'Cyber Pulse',
    category: 'Fintech',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop',
    description: 'Real-time data visualization dashboard for high-frequency stock markets.',
    year: '2025',
    color: '#3b82f6',
    tags: ['React', 'D3.js', 'WebSockets', 'Node.js'],
    client: 'FinTech Corp'
  },
  {
    id: 5,
    title: 'Ethereal Lens',
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop',
    description: 'An immersive gallery experience for high-fashion photography portfolios.',
    year: '2023',
    color: '#f59e0b',
    tags: ['React', 'Framer Motion', 'Cloudinary'],
    client: 'Vogue Freelance'
  },
  {
    id: 6,
    title: 'Orbit UI',
    category: 'Design System',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e0c766?q=80&w=2574&auto=format&fit=crop',
    description: 'A comprehensive React component library designed for enterprise-scale applications.',
    year: '2024',
    color: '#ec4899',
    tags: ['Storybook', 'TypeScript', 'Rollup'],
    client: 'Internal Tool'
  },
    {
    id: 7,
    title: 'Zenith Health',
    category: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop',
    description: 'Patient management portal with secure data handling and telemedicine features.',
    year: '2024',
    color: '#06b6d4',
    tags: ['Next.js', 'PostgreSQL', 'WebRTC'],
    client: 'Zenith Care'
  },
  {
    id: 8,
    title: 'Terra Form',
    category: 'Web3',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop',
    description: 'NFT marketplace focused on sustainable digital art and carbon offsetting.',
    year: '2023',
    color: '#84cc16',
    tags: ['Solidity', 'React', 'Ethers.js'],
    client: 'EcoDAO'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Jenks',
    role: 'Product Lead',
    company: 'Nexus DAO',
    text: "Vian's ability to translate complex Web3 concepts into seamless user interfaces is unmatched. The platform launched bug-free and user engagement increased by 200% in the first month.",
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 2,
    name: 'Michael Ross',
    role: 'CTO',
    company: 'FinTech Corp',
    text: "We needed high-performance data visualization that could handle thousands of events per second. Vian delivered a solution that was not only performant but visually stunning.",
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 3,
    name: 'Elena Silva',
    role: 'Creative Director',
    company: 'Vogue Freelance',
    text: "An absolute master of motion and aesthetics. The portfolio site captures the essence of our brand perfectly. The attention to micro-interactions is what sets his work apart.",
    image: 'https://randomuser.me/api/portraits/women/65.jpg'
  }
];

export const processSteps = [
    {
        number: '01',
        title: 'Discovery & Strategy',
        description: 'We begin by deconstructing the core challenge. I define user personas, technical requirements, and scalability goals to ensure the architecture is robust from day one.',
        tags: ['Requirements', 'User Journey', 'Tech Stack']
    },
    {
        number: '02',
        title: 'Design & Prototyping',
        description: 'Translating concepts into high-fidelity visuals. I focus on component modularity and interaction design, creating a seamless bridge between aesthetics and code.',
        tags: ['Figma', 'System Design', 'Motion Prototypes']
    },
    {
        number: '03',
        title: 'Development & Testing',
        description: 'Writing clean, self-documenting code. I implement rigorous testing cycles and performance profiling to guarantee 95+ Lighthouse scores and fluid animations.',
        tags: ['Clean Code', 'CI/CD', 'Performance']
    },
    {
        number: '04',
        title: 'Launch & Optimization',
        description: 'Deployment via automated pipelines. Post-launch, I monitor real-user metrics (RUM) and iterate based on data to maximize conversion and retention.',
        tags: ['Vercel', 'Analytics', 'Scaling']
    }
];