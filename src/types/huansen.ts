export interface SkillStat {
  value: string;
  label: string;
}

export interface SkillDetail {
  name: string;
  level: string;
}

export interface SkillCard {
  code: string;
  title: string;
  subtitle: string;
  stats: SkillStat[];
  details: SkillDetail[];
}

export interface ProjectCase {
  title: string;
  tags: string[];
  description: string;
  year: string;
  coreTech: string | string[];
}
