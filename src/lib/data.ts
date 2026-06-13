import type { Service, Job, Testimonial } from './types';
import { 
  Cloud, 
  Brain, 
  Shield, 
  BarChart, 
  Link2, 
  Zap, 
  Globe, 
  Smartphone 
} from 'lucide-react';

// Map string names to actual Lucide components
export const iconMap = {
  Cloud: Cloud,
  Brain: Brain,
  Shield: Shield,
  BarChart: BarChart,
  Link2: Link2,
  Zap: Zap,
  Globe: Globe,
  Smartphone: Smartphone,
};

export const services: Service[] = [
  {
    id: 'cloud-infra',
    icon: 'Cloud',
    title: 'Cloud Infrastructure',
    description: 'Scalable cloud architecture tailored to your load patterns. We design for high availability and cost efficiency.',
    features: ['AWS/Azure/GCP', 'Kubernetes', 'Terraform', 'Cost optimization'],
  },
  {
    id: 'ai-ml',
    icon: 'Brain',
    title: 'AI/ML Pipelines',
    description: 'Embed intelligence into existing pipelines and workflows with custom models and MLOps.',
    features: ['TensorFlow/PyTorch', 'Model serving', 'Feature stores', 'LLM integration'],
  },
  {
    id: 'security',
    icon: 'Shield',
    title: 'Zero-Trust Security',
    description: 'Security built in from day one — zero-trust design, continuous monitoring, and compliance automation.',
    features: ['IAM', 'VPC design', 'Security groups', 'Compliance (ISO 27001, SOC2)'],
  },
  {
    id: 'analytics',
    icon: 'BarChart',
    title: 'Data Analytics',
    description: 'Turn raw telemetry into decisions your team can act on with real-time dashboards and insights.',
    features: ['Data lakes', 'Snowflake', 'Looker', 'Real-time streaming'],
  },
  {
    id: 'integration',
    icon: 'Link2',
    title: 'System Integration',
    description: 'Seamlessly connect legacy systems with modern APIs and event-driven architectures.',
    features: ['REST/GraphQL', 'Event buses', 'ETL', 'Microservices'],
  },
  {
    id: 'edge',
    icon: 'Zap',
    title: 'Edge Computing',
    description: 'Deploy compute resources closer to users for low-latency, high-performance applications.',
    features: ['CDN', 'IoT', 'Cloudflare Workers', 'Lambda@Edge'],
  },
  {
    id: 'web-dev',
    icon: 'Globe',
    title: 'Web Development',
    description: 'Full-stack web applications built with modern frameworks, optimized for performance and user experience.',
    features: ['React/Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
  },
  {
    id: 'app-dev',
    icon: 'Smartphone',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications designed for iOS and Android with seamless user experiences.',
    features: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
  },
];

export const jobs: Job[] = [
  { id: 1, title: 'Senior Cloud Architect', department: 'Engineering', type: 'Full-time', location: 'Remote', remote: true, posted: '2025-01-15' },
  { id: 2, title: 'AI/ML Engineer', department: 'Data', type: 'Full-time', location: 'Bangalore', remote: false, posted: '2025-01-20' },
  { id: 3, title: 'Security Analyst', department: 'Security', type: 'Contract', location: 'Remote', remote: true, posted: '2025-01-10' },
  { id: 4, title: 'DevOps Lead', department: 'Engineering', type: 'Full-time', location: 'Hybrid', remote: false, posted: '2025-01-25' },
  { id: 5, title: 'Frontend Engineer', department: 'Engineering', type: 'Full-time', location: 'Remote', remote: true, posted: '2025-01-28' },
  { id: 6, title: 'Product Manager', department: 'Product', type: 'Internship', location: 'Bangalore', remote: false, posted: '2025-02-01' },
];

export const testimonials: Testimonial[] = [
  { id: 1, name: 'Priya Sharma', role: 'CTO', company: 'FinScale', quote: 'Coginsyst transformed our infrastructure with zero downtime. Their security-first approach is unmatched.' },
  { id: 2, name: 'Mark Johnson', role: 'VP Engineering', company: 'LogiTech', quote: 'We reduced our deployment time by 70% after migrating to their cloud architecture. A game changer.' },
  { id: 3, name: 'Aisha Patel', role: 'Head of Data', company: 'HealthAI', quote: 'Their AI pipeline design helped us achieve 95% model accuracy. Brilliant engineers.' },
];