export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export interface Stat {
  id: string;
  label: string;
  value: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
}