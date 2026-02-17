export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
  link?: string;
  color: string;
  tags: string[];
  client?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  image: string;
}