export interface TeamSocialLink {
  label: string;
  href: string;
}

export interface TeamSkillGroup {
  category: string;
  items: string[];
}

export interface TeamMember {
  slug: string;
  name: string;
  initials: string;
  role: string;
  department: string;
  badge: string;
  isLeadership?: boolean;
  avatarImage?: string;
  headline: string;
  shortBio: string;
  fullBio: string[];
  experience: string;
  focusArea: string;
  availability: string;
  coreSkills: string[];
  skillGroups: TeamSkillGroup[];
  responsibilities: string[];
  deliverables: string[];
  socials?: TeamSocialLink[];
}
