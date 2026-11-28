export type GitHubRepository = {
  id: string;
  name: string;
  description: string;
  url: string;
  technologies: string[];
  featured: boolean;
  relatedProjectSlug?: string;
};
