export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  slug: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProjectData {
  title: string;
  description: string;
  image: string;
  slug: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export type UpdateProjectData = Partial<CreateProjectData>;