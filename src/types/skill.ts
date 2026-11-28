export type SkillCategoryId =
  | "backend"
  | "frontend"
  | "architecture"
  | "database"
  | "ai"
  | "devops";

export type SkillItem = {
  id: string;
  name: string;
  description: string;
  categoryId: SkillCategoryId;
  featured?: boolean;
};

export type SkillCategory = {
  id: SkillCategoryId;
  label: string;
  description: string;
};
