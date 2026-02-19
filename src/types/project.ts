export interface Project {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    githubUrl?: string;
    demoUrl?: string;
    // Job details for modal
    company?: string;
    position?: string;
    startDate?: string;
    endDate?: string;
    responsibilities?: string[];
  }
  