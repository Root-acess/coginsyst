export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';
export type BadgeType = 'enterprise' | 'active' | 'beta' | 'internal' | 'new';

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features?: string[];
  link?: string;
}

export interface Job {
  id: number;
  title: string;
  department: string;
  type: 'Full-time' | 'Contract' | 'Internship';
  location: string;
  remote: boolean;
  posted: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}