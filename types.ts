
export type RoleCategory = 'ML_DATA_SCIENCE' | 'RESEARCH_ENGINEER' | 'AI_SYSTEM_ENGINEER' | 'MACHINE_LEARNING';

export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    tags: string[];
    link: string;
    category: RoleCategory;
}

export interface Skill {
    category: string;
    items: string[];
}

export interface Personality {
    id: RoleCategory;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    icon: string;
}

export interface BlogPost {
    id: number;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    image: string;
    category: string;
    link: string;
}
