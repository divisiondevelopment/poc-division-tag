export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  company: string;
  companyLogo?: string;
  bio?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  website?: string;
  location?: string;
  socialLinks: SocialLink[];
  eventMode?: {
    active: boolean;
    context?: string;
  };
}
